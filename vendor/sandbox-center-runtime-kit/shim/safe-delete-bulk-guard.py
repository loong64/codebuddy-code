# -*- coding: utf-8 -*-
"""批量删除计数的进程内检查。

文件名用连字符，和同目录的 safe-delete-bulk-guard.cjs 对齐。sitecustomize 按
本文件的绝对路径装载，不走 import 名。另一份实现是这个 cjs（check 子命令，以及
checkSafeDeleteBulkGuard / checkSafeDeleteBulkGuardTargets）。两边读写同一份
state.json、.lock 和 signal-<toolCallId>.json。改判定或状态格式时必须同时改
这两处，由 packages/agent-cli 的 safe-delete-python-shim.spec.ts 对拍兜住。
"""

import errno
import hashlib
import io
import json
import math
import os
import signal
import stat
import subprocess
import sys
import threading
import time

# 直接绑定底层 posix/nt 与 io 的原始系统调用（若已加载过则复用），
# 避免在 sitecustomize 替换 os.rmdir / open 之后才加载或重复加载本模块时，
# 释放锁走进包装过的 rmdir 再次触发检查导致死锁超时。
_prev_mod = sys.modules.get("_codebuddy_safe_delete_bulk_guard")
_raw_os = __import__("nt" if sys.platform == "win32" else "posix")
_mkdir = getattr(_prev_mod, "_mkdir", _raw_os.mkdir)
_rmdir = getattr(_prev_mod, "_rmdir", _raw_os.rmdir)
_unlink = getattr(_prev_mod, "_unlink", _raw_os.unlink)
_replace = getattr(_prev_mod, "_replace", _raw_os.replace)
_open = getattr(_prev_mod, "_open", io.open)
_lstat = getattr(_prev_mod, "_lstat", _raw_os.lstat)
_stat = getattr(_prev_mod, "_stat", _raw_os.stat)
_scandir = getattr(_prev_mod, "_scandir", _raw_os.scandir)
_utime = getattr(_prev_mod, "_utime", _raw_os.utime)

def _makedirs(name, exist_ok=False):
    if exist_ok:
        try:
            if stat.S_ISDIR(_stat(name).st_mode):
                return
        except OSError:
            pass
    head, tail = os.path.split(name)
    if not tail:
        head, tail = os.path.split(head)
    if head and tail and head != name:
        try:
            _stat(head)
        except OSError:
            _makedirs(head, exist_ok=True)
    try:
        _mkdir(name)
    except OSError as error:
        if not (exist_ok and error.errno == errno.EEXIST):
            raise

CONFIRM_MARKER = "[safe-delete][SAFE_DELETE_BULK_CONFIRM_REQUIRED]"
REJECTED_MARKER = "[safe-delete][SAFE_DELETE_BULK_REJECTED]"
ERROR_MARKER = "[safe-delete][SAFE_DELETE_BULK_GUARD_ERROR]"
DEFAULT_THRESHOLD = 50
LOCK_TIMEOUT_MS = 2000
STALE_LOCK_MS = 5 * 60 * 1000
TURN_STATE_TTL_MS = 7 * 24 * 60 * 60 * 1000
TARGET_SAMPLE_LIMIT = 5
DISPLAY_COUNT_LIMIT = 9999
# 对齐 sitecustomize 旧的 subprocess timeout=10。到点按 GUARD_ERROR 拒绝，并放开锁。
CHECK_TIMEOUT_SEC = 10
_POLL_MS = 25
_deadline_local = threading.local()

class GuardError(Exception):
    pass

class GuardTimeout(GuardError):
    pass

def _fail(message):
    raise GuardError(message)

def _check_deadline():
    deadline = getattr(_deadline_local, "value", None)
    if deadline is not None and time.time() >= deadline:
        _fail("bulk guard timed out")

def _call_with_timeout(fn, timeout_sec):
    # 主线程用 SIGALRM 打断卡住的 lstat/readdir。Python 的信号处理器只在主线程跑，
    # 装到工作线程上会打进无关的主线程帧。工作线程和 Windows 靠下面的截止时间，
    # 在每次目录项之间停下；单次系统调用本身卡住时，只有主线程的闹钟能返回。
    deadline = None
    if timeout_sec is not None and timeout_sec > 0:
        deadline = time.time() + timeout_sec
    previous_deadline = getattr(_deadline_local, "value", None)
    _deadline_local.value = deadline
    use_alarm = (
        deadline is not None
        and threading.current_thread() is threading.main_thread()
        and hasattr(signal, "setitimer")
        and hasattr(signal, "SIGALRM")
    )
    previous_handler = None
    previous_timer = (0.0, 0.0)
    started_at = 0.0
    if use_alarm:
        previous_handler = signal.getsignal(signal.SIGALRM)

        def _handle_timeout(signum, frame):
            signal.setitimer(signal.ITIMER_REAL, 0)
            raise GuardTimeout("bulk guard timed out")

        signal.signal(signal.SIGALRM, _handle_timeout)
        started_at = time.time()
        previous_timer = signal.setitimer(signal.ITIMER_REAL, timeout_sec)
    try:
        return fn()
    finally:
        if use_alarm:
            prev_delay, prev_interval = previous_timer
            if prev_delay > 0:
                remain = max(0.001, prev_delay - max(0.0, time.time() - started_at))
                signal.setitimer(signal.ITIMER_REAL, remain, prev_interval)
            else:
                signal.setitimer(signal.ITIMER_REAL, 0)
            signal.signal(signal.SIGALRM, previous_handler)
        if previous_deadline is None:
            try:
                del _deadline_local.value
            except AttributeError:
                pass
        else:
            _deadline_local.value = previous_deadline

def _finite(value):
    # JSON true 在 Python 里是 bool，bool 又是 int 的子类。Node 的 Number.isFinite 不认它。
    if isinstance(value, bool) or not isinstance(value, (int, float)):
        return False
    return math.isfinite(value)

def _whole(value, default):
    if not _finite(value):
        return default
    if isinstance(value, float) and value.is_integer():
        return int(value)
    return value

def _js_parse_int(raw):
    # Number.parseInt(text, 10)：前导空白、可选符号、连续数字，其余丢掉。
    text = str(raw).lstrip()
    if not text:
        return None
    sign = -1 if text[0] == "-" else 1
    index = 1 if text[0] in "+-" else 0
    number = 0
    digits = 0
    while index < len(text) and text[index].isdigit():
        number = number * 10 + (ord(text[index]) - 48)
        index += 1
        digits += 1
    if digits == 0:
        return None
    return sign * number

def _threshold(value):
    if value is None or value == "":
        return DEFAULT_THRESHOLD
    parsed = _js_parse_int(value)
    if parsed is None or parsed <= 0:
        _fail("invalid threshold: %s" % (value,))
    return parsed

def _dumps(value):
    # 与 Node JSON.stringify 对齐：非 ASCII 和 U+2028/U+2029 原样输出，分隔符无空格。
    # 计数和 updatedAt 保持 int，避免 1.0 被写成 1.0。
    return json.dumps(value, ensure_ascii=False, separators=(",", ":"))

def _require_env(name):
    value = os.environ.get(name)
    if not value:
        _fail("%s is not set" % name)
    return value

def _context():
    state_root = _require_env("CODEBUDDY_SAFE_DELETE_BULK_STATE_DIR")
    session_id = _require_env("CODEBUDDY_SESSION_ID")
    tool_call_id = _require_env("CODEBUDDY_TOOL_CALL_ID")
    session_hash = hashlib.sha256(session_id.encode("utf-8")).hexdigest()
    session_dir = os.path.join(state_root, session_hash)
    raw_threshold = os.environ.get("CODEBUDDY_SAFE_DELETE_BULK_THRESHOLD")
    threshold = _threshold(raw_threshold if raw_threshold else DEFAULT_THRESHOLD)
    return {
        "tool_call_id": tool_call_id,
        "threshold": threshold,
        "session_dir": session_dir,
        "state_path": os.path.join(session_dir, "state.json"),
    }

def _default_state():
    return {"requests": {}, "toolApprovals": {}, "requestRejections": {}}

def _as_table(value):
    # Node 对数组使用 Object.entries，键是 "0"、"1"。读出来按这个规则。
    # 写回时这里已经是 dict，state.json 里的表始终是对象。
    if isinstance(value, dict):
        return value
    if isinstance(value, list):
        return {str(index): item for index, item in enumerate(value)}
    return {}

def _read_state(path):
    try:
        with _open(path, "r", encoding="utf-8") as handle:
            parsed = json.loads(handle.read())
    except OSError as error:
        if error.errno == errno.ENOENT:
            return _default_state()
        _fail("failed to read state: %s" % (error,))
    except ValueError as error:
        _fail("failed to read state: %s" % (error,))
    if not isinstance(parsed, dict):
        return _default_state()
    return {
        "requests": _as_table(parsed.get("requests")),
        "toolApprovals": _as_table(parsed.get("toolApprovals")),
        "requestRejections": _as_table(parsed.get("requestRejections")),
    }

def _write_atomic(path, text, retry_windows_errors=False):
    # 同目录临时文件再 rename 覆盖。不 fsync。open 默认 0o666，再由 umask 收紧。
    temporary = "%s.%d.tmp" % (path, os.getpid())
    try:
        with _open(temporary, "w", encoding="utf-8", newline="\n") as handle:
            handle.write(text)
        for attempt in range(15):
            try:
                _replace(temporary, path)
                break
            except OSError as error:
                if not retry_windows_errors or sys.platform != "win32" \
                        or getattr(error, "winerror", None) not in (5, 32) or attempt >= 14:
                    raise
                _check_deadline()
                delay_ms = min(5 * 2 ** attempt, 100)
                deadline = getattr(_deadline_local, "value", None)
                if deadline is not None:
                    delay_ms = min(delay_ms, max(0, (deadline - time.time()) * 1000))
                _sleep_ms(delay_ms)
                _check_deadline()
    except BaseException:
        try:
            _unlink(temporary)
        except OSError:
            pass
        raise

def _write_state(path, state):
    _write_atomic(path, _dumps(state) + "\n", retry_windows_errors=True)

def _norm_request(request, now):
    if not isinstance(request, dict):
        return {"count": 0, "updatedAt": now}
    return {
        "count": _whole(request.get("count"), 0),
        "updatedAt": _whole(request.get("updatedAt"), now),
    }

def _norm_approval(approval, now):
    if not isinstance(approval, dict):
        return {"approved": False, "updatedAt": now}
    return {
        "approved": approval.get("approved") is True,
        "updatedAt": _whole(approval.get("updatedAt"), now),
    }

def _norm_rejection(rejection, now):
    if not isinstance(rejection, dict):
        return {"rejected": False, "updatedAt": now}
    raw_targets = rejection.get("targets")
    if isinstance(raw_targets, list):
        targets = [item for item in raw_targets if isinstance(item, str)][:TARGET_SAMPLE_LIMIT]
    else:
        targets = []
    if _finite(rejection.get("targetCount")):
        target_count = _whole(rejection.get("targetCount"), len(targets))
    else:
        target_count = len(targets)
    return {
        "rejected": rejection.get("rejected") is True,
        "updatedAt": _whole(rejection.get("updatedAt"), now),
        "count": _whole(rejection.get("count"), 0),
        "threshold": _whole(rejection.get("threshold"), DEFAULT_THRESHOLD),
        "targets": targets,
        "targetCount": target_count,
    }

def _entry_changed(raw, normalized, fields):
    if not isinstance(raw, dict):
        return True
    for field in fields:
        if raw.get(field) != normalized[field]:
            return True
    return False

def _prune_entries(entries, normalize, now, fields, keep_all):
    # 每张表自己的 changed。一张表过期不会改写另一张表。
    changed = False
    kept = {}
    for key, raw in entries.items():
        normalized = normalize(raw, now)
        if now - normalized["updatedAt"] > TURN_STATE_TTL_MS:
            changed = True
            continue
        if keep_all or normalized.get("rejected") is True:
            kept[key] = normalized
        if _entry_changed(raw, normalized, fields):
            changed = True
    return kept, changed

def _prune_table(state, name, normalize, fields, keep_all, now):
    kept, changed = _prune_entries(_as_table(state.get(name)), normalize, now, fields, keep_all)
    if changed:
        state[name] = kept
    return changed

def _prune(state, now):
    changed = _prune_table(state, "requests", _norm_request, ("count", "updatedAt"), True, now)
    changed = _prune_table(
        state, "toolApprovals", _norm_approval, ("approved", "updatedAt"), True, now,
    ) or changed
    rejection_fields = ("rejected", "updatedAt", "count", "threshold", "targetCount")
    changed = _prune_table(
        state, "requestRejections", _norm_rejection, rejection_fields, False, now,
    ) or changed
    return changed

def _sleep_ms(duration):
    time.sleep(duration / 1000.0)

def _age_ms(info):
    return (time.time() * 1000.0) - (info.st_mtime * 1000.0)

def _same_lock(lock_dir, inode):
    try:
        info = _stat(lock_dir)
    except OSError:
        return False
    return stat.S_ISDIR(info.st_mode) and info.st_ino == inode

def _touch_lock(lock_dir, inode):
    # 持锁期间刷新 mtime，避免一次检查超过 5 分钟后被当成死锁清掉。
    if not _same_lock(lock_dir, inode):
        _fail("state lock lost")
    try:
        _utime(lock_dir, None)
    except OSError:
        _fail("state lock lost")
    if not _same_lock(lock_dir, inode):
        _fail("state lock lost")

def _rm_rf(path):
    try:
        info = _lstat(path)
    except OSError:
        return
    if not stat.S_ISDIR(info.st_mode):
        try:
            _unlink(path)
        except OSError:
            pass
        return
    try:
        for entry in _scandir(path):
            _rm_rf(entry.path)
    except OSError:
        pass
    try:
        _rmdir(path)
    except OSError:
        pass

def _break_stale_lock(lock_dir):
    # 先把 .lock 改名到本进程独占的路径，再按 mtime 决定删除还是放回。
    # 两个等待者只有一个能改名成功，不会一起删掉对方刚建好的锁。
    try:
        info = _stat(lock_dir)
    except OSError:
        return False
    if not stat.S_ISDIR(info.st_mode) or _age_ms(info) <= STALE_LOCK_MS:
        return False
    suffix = int.from_bytes(os.urandom(4), "big")
    trash = "%s.stale.%d.%d" % (lock_dir, os.getpid(), suffix)
    try:
        _replace(lock_dir, trash)
    except OSError:
        return False
    try:
        moved = _stat(trash)
    except OSError:
        return True
    if _age_ms(moved) <= STALE_LOCK_MS:
        try:
            _replace(trash, lock_dir)
        except OSError:
            # 放不回去时删掉独占副本。留着会在会话目录下残留 .lock.stale.*。
            _rm_rf(trash)
            return False
        return False
    _rm_rf(trash)
    return True

def _acquire_lock(lock_dir, timeout_ms):
    started = time.time() * 1000.0
    retry_failure = None
    while True:
        if retry_failure is not None:
            _check_deadline()
            if (time.time() * 1000.0) - started >= timeout_ms:
                _fail(retry_failure)
        try:
            _mkdir(lock_dir)
        except OSError as error:
            if sys.platform == "win32" and getattr(error, "winerror", None) == 5:
                retry_failure = "failed to acquire lock: %s" % (error,)
            elif error.errno != errno.EEXIST:
                _fail("failed to acquire lock: %s" % (error,))
            else:
                if retry_failure is not None:
                    retry_failure = "state lock timeout"
                if _break_stale_lock(lock_dir):
                    continue
            # timeout_ms <= 0 只给测试：第一次冲突立刻失败，不轮询。
            _check_deadline()
            if timeout_ms <= 0 or (time.time() * 1000.0) - started > timeout_ms:
                if retry_failure is not None:
                    _fail(retry_failure)
                _fail("state lock timeout")
            delay_ms = _POLL_MS
            if retry_failure is not None:
                delay_ms = min(delay_ms, max(0, timeout_ms - ((time.time() * 1000.0) - started)))
                deadline = getattr(_deadline_local, "value", None)
                if deadline is not None:
                    delay_ms = min(delay_ms, max(0, (deadline - time.time()) * 1000.0))
            _sleep_ms(delay_ms)
            continue
        try:
            info = _stat(lock_dir)
        except OSError:
            continue
        return info.st_ino

def _release_lock(lock_dir, inode):
    if not _same_lock(lock_dir, inode):
        return
    try:
        _rmdir(lock_dir)
    except OSError:
        pass

def _with_lock(context, fn, timeout_ms):
    _makedirs(context["session_dir"], exist_ok=True)
    lock_dir = os.path.join(context["session_dir"], ".lock")
    inode = _acquire_lock(lock_dir, timeout_ms)
    try:
        return fn(context["state_path"], lock_dir, inode)
    finally:
        _release_lock(lock_dir, inode)

def _normalize_target(target):
    if sys.platform != "win32" or not isinstance(target, str):
        return target
    if len(target) >= 3 and target[0].isalpha() and target[1] == ":" and target[2] in "\\/":
        return target
    if len(target) < 2 or target[0] != "/" or not target[1].isalpha():
        return target
    if len(target) > 2 and target[2] != "/":
        return target
    rest = target[3:].replace("/", "\\")
    drive = target[1].upper()
    return ("%s:\\%s" % (drive, rest)) if rest else ("%s:\\" % drive)

def _count_target(target, remaining, touch):
    if remaining <= 0:
        return 0
    _check_deadline()
    target = _normalize_target(target)
    try:
        info = _lstat(target)
    except OSError as error:
        if error.errno == errno.ENOENT:
            return 0
        _fail("failed to stat target: %s" % (target,))
    # 目录自身不计。符号链接计 1，不跟着走进去。
    if not stat.S_ISDIR(info.st_mode) or stat.S_ISLNK(info.st_mode):
        return 1
    if touch is not None:
        touch()
    try:
        directory = _scandir(target)
    except OSError:
        _fail("failed to read directory: %s" % (target,))
    count = 0
    try:
        for entry in directory:
            _check_deadline()
            if count >= remaining:
                break
            is_dir = entry.is_dir(follow_symlinks=False) and not entry.is_symlink()
            if is_dir:
                count += _count_target(entry.path, remaining - count, touch)
            else:
                count += 1
    finally:
        directory.close()
    return count

def _count_targets(targets, limit, touch, count_target=None):
    if touch is not None:
        touch()
    if count_target is None and os.environ.get("CODEBUDDY_SAFE_DELETE_QUERY_ADDRESS") \
            and os.environ.get("CODEBUDDY_SAFE_DELETE_QUERY_CAPABILITY") \
            and os.environ.get("CODEBUDDY_NODE_BIN"):
        try:
            env = dict(os.environ)
            env.pop("NODE_OPTIONS", None)
            if env.get("CODEBUDDY_NODE_RUN_AS_NODE") == "1":
                env["ELECTRON_RUN_AS_NODE"] = "1"
            query_input = json.dumps({"targets": [os.path.abspath(_normalize_target(p)) for p in targets], "limit": limit})
            if len(query_input.encode("utf-8")) > 8 * 1024 * 1024:
                _fail("delete query input budget exceeded")
            result = subprocess.run(
                [env["CODEBUDDY_NODE_BIN"], os.path.join(os.path.dirname(__file__), "safe-delete-query.cjs")],
                input=query_input, capture_output=True, text=True, timeout=3, env=env,
            )
            count = json.loads(result.stdout).get("count") if result.returncode == 0 else None
            if type(count) is int and 0 <= count <= limit:
                return count
        except Exception:
            # 未知、超时与视图不一致均回到原计数。
            pass
    count = 0
    for target in targets:
        _check_deadline()
        if count >= limit:
            break
        remaining = limit - count
        if count_target is not None:
            try:
                external = count_target(target)
            except Exception:
                external = None
            if isinstance(external, int) and not isinstance(external, bool) and external >= 0:
                count += min(external, remaining)
                continue
        count += _count_target(target, remaining, touch)
    return count

def _payload(count, threshold, targets, target_count):
    return {
        "count": count,
        "threshold": threshold,
        "scope": "turn",
        "targets": list(targets)[:TARGET_SAMPLE_LIMIT],
        "targetCount": target_count,
    }

def _save(state_path, state, lock_dir, inode):
    _touch_lock(lock_dir, inode)
    _write_state(state_path, state)

def _apply_check(state_path, context, targets, lock_dir, inode, count_target=None):
    _check_deadline()
    now = int(time.time() * 1000)
    _touch_lock(lock_dir, inode)
    state = _read_state(state_path)
    pruned = _prune(state, now)
    tool_call_id = context["tool_call_id"]
    rejection = _norm_rejection(_as_table(state.get("requestRejections")).get(tool_call_id), now)
    if rejection["rejected"]:
        if pruned:
            _save(state_path, state, lock_dir, inode)
        return {
            "kind": "rejected",
            "payload": _payload(
                rejection["count"], rejection["threshold"],
                rejection["targets"], rejection["targetCount"],
            ),
        }

    request = _norm_request(_as_table(state.get("requests")).get(tool_call_id), now)
    approval = _norm_approval(_as_table(state.get("toolApprovals")).get(tool_call_id), now)
    delete_count = _count_targets(
        targets, DISPLAY_COUNT_LIMIT, lambda: _touch_lock(lock_dir, inode), count_target=count_target,
    )
    if delete_count == 0:
        if pruned:
            _save(state_path, state, lock_dir, inode)
        return {"kind": "allow"}

    total = _whole(request["count"] + delete_count, request["count"] + delete_count)
    if approval["approved"] or total < context["threshold"]:
        state["requests"][tool_call_id] = {"count": total, "updatedAt": now}
        _save(state_path, state, lock_dir, inode)
        return {"kind": "allow"}
    if pruned:
        _save(state_path, state, lock_dir, inode)
    return {
        "kind": "confirmRequired",
        "payload": _payload(total, context["threshold"], targets, len(targets)),
    }

def _write_signal(context, signal):
    try:
        _makedirs(context["session_dir"], exist_ok=True)
        path = os.path.join(context["session_dir"], "signal-%s.json" % context["tool_call_id"])
        _write_atomic(path, _dumps(signal) + "\n")
    except Exception:
        return

def check_targets(targets, lock_timeout_ms=LOCK_TIMEOUT_MS, timeout_sec=CHECK_TIMEOUT_SEC, count_target=None):
    if not targets:
        _fail("check requires at least one --target")
    context = _context()
    if os.environ.get("CODEBUDDY_SAFE_DELETE_BULK_APPROVAL_ENABLED") == "0":
        return {"kind": "allow", "exit_code": 0, "message": ""}

    def run(state_path, lock_dir, inode):
        return _apply_check(state_path, context, targets, lock_dir, inode, count_target=count_target)

    def invoke():
        return _with_lock(context, run, lock_timeout_ms)

    decision = _call_with_timeout(invoke, timeout_sec)
    kind = decision["kind"]
    if kind == "allow":
        return {"kind": "allow", "exit_code": 0, "message": ""}
    if kind == "confirmRequired":
        marker = CONFIRM_MARKER
        exit_code = 2
    else:
        marker = REJECTED_MARKER
        exit_code = 3
    _write_signal(context, {"type": kind, "payload": decision["payload"]})
    return {
        "kind": kind,
        "exit_code": exit_code,
        "message": "%s %s" % (marker, _dumps(decision["payload"])),
    }
