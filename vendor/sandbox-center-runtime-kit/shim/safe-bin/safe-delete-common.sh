#!/bin/bash
# Shared safe-delete implementation for rm / unlink / rmdir wrappers.

set -o pipefail

REAL_RM="${SAFE_DELETE_REAL_RM:-/bin/rm}"
[ -x "$REAL_RM" ] || REAL_RM="/usr/bin/rm"
REAL_UNLINK="${SAFE_DELETE_REAL_UNLINK:-/usr/bin/unlink}"
[ -x "$REAL_UNLINK" ] || REAL_UNLINK="/bin/unlink"
REAL_RMDIR="${SAFE_DELETE_REAL_RMDIR:-/bin/rmdir}"
[ -x "$REAL_RMDIR" ] || REAL_RMDIR="/usr/bin/rmdir"

# 优先使用 Bash 内置变量推导平台与架构，避免每次调用 fork uname/tr/date/dirname。
case "${OSTYPE:-}" in
    darwin*)
        OS="Darwin"
        GT_PLATFORM="darwin"
        ;;
    linux*)
        OS="Linux"
        GT_PLATFORM="linux"
        ;;
    msys*|cygwin*)
        OS="MINGW64_NT"
        GT_PLATFORM="win32"
        ;;
    *)
        OS="$(uname -s)"
        case "$OS" in
            MINGW*|MSYS*|CYGWIN*) GT_PLATFORM="win32" ;;
            Darwin)               GT_PLATFORM="darwin" ;;
            Linux)                GT_PLATFORM="linux" ;;
            *)                    GT_PLATFORM="$(printf '%s' "$OS" | tr 'A-Z' 'a-z')" ;;
        esac
        ;;
esac

if [ -n "${SELF_DIR:-}" ] && [ -d "$SELF_DIR" ]; then
    SAFE_DELETE_BIN_DIR="$SELF_DIR"
else
    _sd_src="${BASH_SOURCE[0]}"
    case "$_sd_src" in
        /*/*) SAFE_DELETE_BIN_DIR="${_sd_src%/*}" ;;
        /*)   SAFE_DELETE_BIN_DIR="/" ;;
        */*)  SAFE_DELETE_BIN_DIR="$(CDPATH= cd -- "${_sd_src%/*}" && pwd)" ;;
        *)    SAFE_DELETE_BIN_DIR="$PWD" ;;
    esac
    unset _sd_src
fi

# shellcheck source=/dev/null
. "${SAFE_DELETE_BIN_DIR}/safe-delete-bulk-guard-check.sh"

_safe_delete_one_line() {
    printf '%s' "$1" | tr '\n\r' '  '
}

_safe_delete_diag() {
    echo "[safe-delete][diag] $*" >&2
}


safe_delete_json_string() {
    safe_delete_json_string_var "$1"
    printf '%s' "$SAFE_DELETE_JSON"
}

# 结果写入 SAFE_DELETE_JSON。
# 纯 bash JSON 字符串转义：避免 python（Windows Store stub 每次调用 1-4 秒且 stdout 可能空，
# 写出非法 JSON 导致 readSafeDeleteReport 静默丢弃"已移入回收站"提示）和 sed（fork 开销）。
# 只转义 JSON 必需字符：\ 和 "。路径里控制字符极罕见，不处理（与原 sed fallback 一致）。
safe_delete_json_string_var() {
    local escaped="${1//\\/\\\\}"
    escaped="${escaped//\"/\\\"}"
    SAFE_DELETE_JSON="\"$escaped\""
}

_safe_delete_record_report() {
    local operation="$1" p="$2"
    [ -n "${CODEBUDDY_SAFE_DELETE_REPORT_PATH:-}" ] || return 0
    local timestamp="${EPOCHSECONDS:-}"
    safe_delete_json_string_var "$p"
    [ -n "$timestamp" ] || timestamp="$(date +%s 2>/dev/null || printf '0')"
    printf '{"operation":"%s","runtime":"bash","path":%s,"timestamp":%s}\n' \
        "$operation" "$SAFE_DELETE_JSON" "$timestamp" >> "$CODEBUDDY_SAFE_DELETE_REPORT_PATH" 2>/dev/null || true
}

safe_delete_record_trash() {
    _safe_delete_record_report trash "$1"
}


# 每条命令只启动一次 Node。重跑目录随本次执行清理，独占标记让多个 safe-bin 进程只消费一次。
safe_delete_mark_replay_targets() {
    SAFE_DELETE_REPLAY_FLAGS=()
    local replay_file="${CODEBUDDY_SAFE_DELETE_BULK_REPLAY_FILE:-}"
    local node_bin="${CODEBUDDY_NODE_BIN:-}"
    [ -n "$replay_file" ] && [ -f "$replay_file" ] && [ -n "$node_bin" ] || return 0
    local items=("$@") i
    set --
    for i in "${!items[@]}"; do
        safe_delete_abs_path_var "${items[$i]}"
        items[$i]="$SAFE_DELETE_ABS"
        if [ "$GT_PLATFORM" = win32 ]; then
            safe_delete_to_windows_path_var "$SAFE_DELETE_ABS" && items[$i]="$SAFE_DELETE_WINDOWS_PATH"
        fi
    done
    while IFS= read -r i; do
        case "$i" in
            ''|*[!0-9]*) ;;
            *) SAFE_DELETE_REPLAY_FLAGS[$i]=true ;;
        esac
    done < <(printf '%s\0' "${items[@]}" | _safe_delete_run_node "$node_bin" -e '
        const fs = require("fs");
        const path = require("path");
        const normalize = value => {
            // 报告中也可能包含 MSYS 路径 /c/...。
            if (process.platform === "win32") {
                value = value.replace(/^\/([A-Za-z])(?=\/|$)/, "$1:");
            }
            let resolved = path.resolve(value);
            try {
                resolved = fs.realpathSync.native
                    ? fs.realpathSync.native(resolved)
                    : fs.realpathSync(resolved);
            } catch (_) {
                try {
                    const realParent = fs.realpathSync.native
                        ? fs.realpathSync.native(path.dirname(resolved))
                        : fs.realpathSync(path.dirname(resolved));
                    resolved = path.join(realParent, path.basename(resolved));
                } catch (_) {}
            }
            return process.platform === "win32" ? resolved.toLowerCase() : resolved;
        };
        try {
            const file = process.argv[1];
            const paths = JSON.parse(fs.readFileSync(file, "utf8"));
            const replay = new Map();
            paths.forEach((p, i) => { if (typeof p === "string") replay.set(normalize(p), i); });
            fs.readFileSync(0, "utf8").split("\0").forEach((target, i) => {
                if (!target) return;
                const entry = replay.get(normalize(target));
                if (entry === undefined) return;
                if (process.env.CODEBUDDY_WINDOWS_NATIVE_DELETE === "1") {
                    try { fs.writeFileSync(file + "." + entry, "", { flag: "wx" }); }
                    catch (_) { return; }
                }
                console.log(i);
            });
        } catch (_) {}
    ' "$replay_file" 2>/dev/null)
}

is_dir_empty() {
    local p="$1"
    [ -z "$(ls -A "$p" 2>/dev/null)" ]
}

safe_delete_validate_targets() {
    case "$OS" in
        MINGW*|MSYS*|CYGWIN*) ;;
        *) return 0 ;;
    esac
    local p
    for p in "$@"; do
        p="${p//\\//}"
        case "$p" in
            '//?/'[A-Za-z]:/*) p="${p:4}" ;;
        esac
        # 内嵌盘符可能在 native-trash 重组路径时替换父目录。
        case "$p" in
            */[A-Za-z]:*)
                echo "[safe-delete][SAFE_DELETE_INVALID_PATH] embedded drive prefix is not allowed" >&2
                return 64
                ;;
        esac
    done
    return 0
}



# 结果写入 SAFE_DELETE_EXCLUDED_FLAGS，下标与入参一一对应，命中为 true。
# 全部目标经 stdin（NUL 分隔）交给一个 Node 进程匹配；名单为空时零次 Node 启动。
safe_delete_mark_user_excluded_targets() {
    SAFE_DELETE_EXCLUDED_FLAGS=()
    [ "$#" -gt 0 ] || return 0
    [ -n "${CODEBUDDY_SAFE_DELETE_EXCLUDED_PATHS:-}" ] || return 0
    [ "$CODEBUDDY_SAFE_DELETE_EXCLUDED_PATHS" != '[]' ] || return 0
    local node_bin="${CODEBUDDY_NODE_BIN:-}"
    local matcher="${SAFE_DELETE_BIN_DIR%/safe-bin}/safe-delete-excluded-paths.cjs"
    [ -n "$node_bin" ] || return 0
    local items=("$@")
    set --
    if [ "$GT_PLATFORM" = "win32" ]; then
        safe_delete_to_windows_path_var "$matcher" || return 0
        matcher="$SAFE_DELETE_WINDOWS_PATH"
        local i target
        for i in "${!items[@]}"; do
            target="${items[$i]}"
            case "$target" in
                /*|[A-Za-z]:/*|[A-Za-z]:\\*) ;;
                *) target="${PWD%/}/$target" ;;
            esac
            # 转换失败的目标留空，Node 侧视为未命中。
            if safe_delete_to_windows_path_var "$target"; then
                items[$i]="$SAFE_DELETE_WINDOWS_PATH"
            else
                items[$i]=""
            fi
        done
    fi
    local index
    while IFS= read -r index; do
        case "$index" in
            ''|*[!0-9]*) ;;
            *) SAFE_DELETE_EXCLUDED_FLAGS[$index]=true ;;
        esac
    done < <(printf '%s\0' "${items[@]}" | _safe_delete_run_node "$node_bin" -e '
        try {
            const roots = JSON.parse(process.env.CODEBUDDY_SAFE_DELETE_EXCLUDED_PATHS);
            const { isUserExcludedPath } = require(process.argv[1]);
            const targets = require("fs").readFileSync(0, "utf8").split("\0").slice(0, -1);
            targets.forEach((target, index) => {
                if (target && isUserExcludedPath(require("path").resolve(target), target, roots)) {
                    // 原生删除带尾斜杠的目录链接会作用到真实目录，真实目录也须命中排除规则。
                    if (process.platform === "darwin" && target.endsWith("/")) {
                        const fs = require("fs");
                        const leaf = target.replace(/\/+$/, "");
                        if (leaf && fs.lstatSync(leaf, { throwIfNoEntry: false })?.isSymbolicLink()) {
                            const resolved = fs.realpathSync.native(target);
                            if (!isUserExcludedPath(resolved, resolved, roots)) return;
                        }
                    }
                    process.stdout.write(index + "\n");
                }
            });
        } catch (_) {}
    ' "$matcher" 2>/dev/null)
}

# ---- platform-specific trash helpers -----------------------------------------

trash_darwin() {
    local p="$1"

    # macOS fallback: use CoreServices API via python ctypes.
    # This avoids AppleScript/Finder automation permissions in sandbox.
    local py_out
    py_out="$(python3 - "$p" 2>&1 <<'PY'
import os
import sys
from ctypes import Structure, byref, c_char, c_char_p, cdll
from ctypes.util import find_library

path = sys.argv[1]
foundation_path = find_library("Foundation")
coreservices_path = find_library("CoreServices")
if not foundation_path or not coreservices_path:
    print("Foundation/CoreServices unavailable", file=sys.stderr)
    sys.exit(1)

Foundation = cdll.LoadLibrary(foundation_path)
CoreServices = cdll.LoadLibrary(coreservices_path)
GetMacOSStatusCommentString = Foundation.GetMacOSStatusCommentString
GetMacOSStatusCommentString.restype = c_char_p
FSPathMakeRefWithOptions = CoreServices.FSPathMakeRefWithOptions
FSMoveObjectToTrashSync = CoreServices.FSMoveObjectToTrashSync

class FSRef(Structure):
    _fields_ = [("hidden", c_char * 80)]

def status_to_message(code: int) -> str:
    raw = GetMacOSStatusCommentString(code)
    if not raw:
        return f"OSStatus {code}"
    return raw.decode("utf-8", errors="replace")

path_b = os.fsencode(path)
fp = FSRef()
rc = FSPathMakeRefWithOptions(path_b, 0x01, byref(fp), None)
if rc:
    print(status_to_message(rc), file=sys.stderr)
    sys.exit(1)

rc = FSMoveObjectToTrashSync(byref(fp), None, 0)
if rc:
    print(status_to_message(rc), file=sys.stderr)
    sys.exit(1)
PY
)"
    local py_rc=$?
    if [ $py_rc -ne 0 ]; then
        _safe_delete_diag "python ctypes fallback failed: exit=$py_rc path=$p stderr=$(_safe_delete_one_line "$py_out")"
        return 1
    fi

    # API 调用成功后追加存在性校验：路径仍在原处 = 失败，拒绝删除（fail-closed）
    if [ -e "$p" ] || [ -L "$p" ]; then
        _safe_delete_diag "python ctypes fallback reported success but file still exists: path=$p"
        return 1
    fi
    _safe_delete_diag "python ctypes fallback succeeded: path=$p"
    return 0
}

trash_linux() {
    local p="$1"
    local d="${XDG_DATA_HOME:-$HOME/.local/share}/Trash"
    mkdir -p "$d/files" "$d/info" 2>/dev/null || return 1

    local b="${p##*/}"
    local tf="$d/files/$b" ti="$d/info/$b.trashinfo"
    local n=1
    while [ -e "$tf" ] || [ -e "$ti" ]; do
        n=$((n + 1))
        [ $n -gt 1000 ] && return 1
        tf="$d/files/$b.$n"
        ti="$d/info/$b.$n.trashinfo"
    done

    # freedesktop spec 要求 Path 字段百分比编码非 ASCII 字符。
    # 已知限制：此处不编码，含中文/Unicode 文件名与 Node.js/Python 版本的
    # trashinfo 格式不一致。bash 下无法可靠实现 UTF-8 字节级编码，暂且接受。
    local now="${NOW:-$(date -u +%Y-%m-%dT%H:%M:%S)}"
    printf '[Trash Info]\nPath=%s\nDeletionDate=%s\n' "$p" "$now" > "$ti" || return 1
    chmod 600 "$ti" 2>/dev/null

    if mv "$p" "$tf" 2>/dev/null; then
        return 0
    fi

    # EXDEV: cross-device — fall back to copy + delete
    # 使用 $REAL_RM 而非裸 rm：PATH 中 safe-bin/ 已前置，裸 rm 会递归回自身
    if [ -d "$p" ] && [ ! -L "$p" ]; then
        cp -R "$p" "$tf" 2>/dev/null || { "$REAL_RM" -f "$ti" 2>/dev/null; return 1; }
        "$REAL_RM" -rf "$p" 2>/dev/null || { "$REAL_RM" -f "$ti" 2>/dev/null; "$REAL_RM" -rf "$tf" 2>/dev/null; return 1; }
    else
        cp "$p" "$tf" 2>/dev/null || { "$REAL_RM" -f "$ti" 2>/dev/null; return 1; }
        "$REAL_RM" -f "$p" 2>/dev/null || { "$REAL_RM" -f "$ti" 2>/dev/null; "$REAL_RM" -f "$tf" 2>/dev/null; return 1; }
    fi
}

# ---- 解析 genie-trash binary 路径 ----

case "${HOSTTYPE:-}" in
    arm64|aarch64) GT_ARCH="arm64" ;;
    x86_64|amd64)  GT_ARCH="x64" ;;
    *)
        _sd_arch="$(uname -m)"
        case "$_sd_arch" in
            arm64|aarch64) GT_ARCH="arm64" ;;
            x86_64|amd64)  GT_ARCH="x64" ;;
            *)             GT_ARCH="$_sd_arch" ;;
        esac
        unset _sd_arch
        ;;
esac
GT_EXT=""
[ "$GT_PLATFORM" = "win32" ] && GT_EXT=".exe"

    # 将路径转换为 Windows 风格绝对路径，供 genie-trash binary 使用。
# 不依赖 cygpath（沙箱 PATH 可能不含 PortableGit/usr/bin）。
# 失败时返回非 0，由调用方 fail-closed。
safe_delete_to_windows_path() {
    safe_delete_to_windows_path_var "$1" || return 1
    printf '%s' "$SAFE_DELETE_WINDOWS_PATH"
}

# 结果写入 SAFE_DELETE_WINDOWS_PATH。
safe_delete_to_windows_path_var() {
    local p="$1"
    local out=""
    SAFE_DELETE_WINDOWS_PATH=""

    case "$p" in
        /[A-Za-z]/*)
            local drive="${p:1:1}"
            local rest="${p:3}"
            printf -v out '%s:\\%s' "$drive" "${rest//\//\\}"
            ;;
        [A-Za-z]:/*)
            out="${p//\//\\}"
            ;;
        //*)
            local rest="${p:2}"
            printf -v out '\\\\%s' "${rest//\//\\}"
            ;;
        *)
            if command -v cygpath >/dev/null 2>&1; then
                out="$(cygpath -w "$p" 2>/dev/null)"
            fi
            ;;
    esac

    # 契约：返回非 0 表示转换失败。校验输出是合法 Windows 绝对路径（盘符或 UNC），
    # 避免 cygpath fallback 对相对路径静默通过导致 genie-trash exit 2 才暴露问题。
    case "$out" in
        [A-Za-z]:[\\]*|\\\\*) SAFE_DELETE_WINDOWS_PATH="$out"; return 0 ;;
        *) return 1 ;;
    esac
}

if [ -n "${GENIE_TRASH_DIR:-}" ]; then
    TRASH_BIN="${GENIE_TRASH_DIR}/${GT_PLATFORM}-${GT_ARCH}${GT_EXT}"
else
    TRASH_BIN="${SAFE_DELETE_BIN_DIR}/../../genie-trash/${GT_PLATFORM}-${GT_ARCH}${GT_EXT}"
fi

trash_windows() {
    local p="$1"
    # 转为 Windows 风格路径（powershell 不接受 / 分隔的路径）
    local wp
    wp="$(safe_delete_to_windows_path "$p")" || {
        _safe_delete_diag "cannot convert path to Windows absolute path: path=$p"
        return 1
    }
    # 转义路径中的单引号：' → ''（PowerShell 单引号字符串内的转义方式）
    local wp_escaped="${wp//\'/\'\'}"

    # 用 powershell COM API 移入回收站，与 Node.js shim 的 trashOnWindows 一致
    local ps_out
    ps_out="$(powershell -NoProfile -NonInteractive -Command "
        try {
            \$targetPath = '${wp_escaped}'
            if (Test-Path -LiteralPath \$targetPath -PathType Container) {
                Add-Type -AssemblyName Microsoft.VisualBasic
                [Microsoft.VisualBasic.FileIO.FileSystem]::DeleteDirectory(\$targetPath,
                    [Microsoft.VisualBasic.FileIO.UIOption]::OnlyErrorDialogs,
                    [Microsoft.VisualBasic.FileIO.RecycleOption]::SendToRecycleBin)
            } else {
                Add-Type -AssemblyName Microsoft.VisualBasic
                [Microsoft.VisualBasic.FileIO.FileSystem]::DeleteFile(\$targetPath,
                    [Microsoft.VisualBasic.FileIO.UIOption]::OnlyErrorDialogs,
                    [Microsoft.VisualBasic.FileIO.RecycleOption]::SendToRecycleBin)
            }
            Write-Output 'OK'
        } catch {
            Write-Error \$_.Exception.Message
        }
    " 2>&1)"
    local ps_rc=$?

    if [ $ps_rc -eq 0 ] && echo "$ps_out" | grep -q '^OK$'; then
        # API 调用成功后追加存在性校验（fail-closed）
        if [ -e "$p" ]; then
            _safe_delete_diag "powershell COM reported success but file still exists: path=$p"
            return 1
        fi
        _safe_delete_diag "powershell COM succeeded: path=$p"
        return 0
    fi
    _safe_delete_diag "powershell COM fallback failed: exit=$ps_rc path=$p stderr=$(_safe_delete_one_line "$ps_out")"
    return 1
}

# genie-trash 默认识别 --limit 10000。Windows CreateProcess 上限 32767 个 UTF-16。
# 计数只含路径长度，不含引号、尾反斜杠转义和可执行文件路径，预算收到 12000。
_SAFE_DELETE_TRASH_PATH_LIMIT=10000
_SAFE_DELETE_TRASH_CMDLINE_BUDGET=12000
_SAFE_DELETE_CHUNK_NATIVE=()
_SAFE_DELETE_CHUNK_ORIG=()
_SAFE_DELETE_CHUNK_EXISTED=()
_SAFE_DELETE_CHUNK_BYTES=0

_safe_delete_reset_trash_chunk() {
    _SAFE_DELETE_CHUNK_NATIVE=()
    _SAFE_DELETE_CHUNK_ORIG=()
    _SAFE_DELETE_CHUNK_EXISTED=()
    _SAFE_DELETE_CHUNK_BYTES=0
}

_safe_delete_emit_trash_fail_closed() {
    local p="$1"
    local target_json trash_bin_json genie_trash_dir_json
    target_json="$(safe_delete_json_string "$p")"
    trash_bin_json="$(safe_delete_json_string "${TRASH_BIN:-unset}")"
    genie_trash_dir_json="$(safe_delete_json_string "${GENIE_TRASH_DIR:-unset}")"
    echo "[safe-delete][SAFE_DELETE_FAIL_CLOSED] {\"target\":$target_json,\"reason\":\"trash-failed\",\"trashBin\":$trash_bin_json,\"genieTrashDir\":$genie_trash_dir_json}" >&2
}

# 一批 native 路径只拉起一次 genie-trash。成功或 Windows 误报失败但文件已消失的路径记入回收站报告。
# 返回 1 表示这一批里仍有路径没删掉。
_safe_delete_flush_trash_chunk() {
    [ ${#_SAFE_DELETE_CHUNK_NATIVE[@]} -gt 0 ] || return 0
    local native_out native_rc native_diag="" i p existed failed=0
    native_out="$("$TRASH_BIN" "${_SAFE_DELETE_CHUNK_NATIVE[@]}" 2>&1)"
    native_rc=$?
    if [ "$native_rc" -ne 0 ]; then
        native_diag="${native_out:0:1024}"
        native_diag="$(_safe_delete_one_line "$native_diag")"
        _safe_delete_diag "genie-trash batch failed: exit=$native_rc bin=$TRASH_BIN count=${#_SAFE_DELETE_CHUNK_NATIVE[@]} stderr=$native_diag"
    fi
    for i in "${!_SAFE_DELETE_CHUNK_ORIG[@]}"; do
        p="${_SAFE_DELETE_CHUNK_ORIG[$i]}"
        existed="${_SAFE_DELETE_CHUNK_EXISTED[$i]}"
        if [ "$native_rc" -eq 0 ]; then
            safe_delete_record_trash "$p"
            continue
        fi
        # 同一进程里前面的路径可能已经进回收站，后面的路径才失败；另有 IFileOperation 误报。
        # 调用前在、调用后没了 = 成功。仍在的路径与 trash_one 一致 fail-closed，不降级 powershell。
        if [ "$existed" -eq 1 ] && [ ! -e "$p" ] && [ ! -L "$p" ]; then
            safe_delete_record_trash "$p"
            continue
        fi
        _safe_delete_diag "genie-trash failed: exit=$native_rc bin=$TRASH_BIN path=$p"
        _safe_delete_emit_trash_fail_closed "$p"
        failed=1
    done
    _safe_delete_reset_trash_chunk
    return $failed
}

_safe_delete_queue_trash_path() {
    local native="$1"
    local orig="$2"
    local existed="$3"
    local add=$(( ${#native} + 1 ))
    local flush_rc=0
    if [ ${#_SAFE_DELETE_CHUNK_NATIVE[@]} -gt 0 ] \
        && { [ ${#_SAFE_DELETE_CHUNK_NATIVE[@]} -ge "$_SAFE_DELETE_TRASH_PATH_LIMIT" ] \
            || [ $((_SAFE_DELETE_CHUNK_BYTES + add)) -gt "$_SAFE_DELETE_TRASH_CMDLINE_BUDGET" ]; }; then
        _safe_delete_flush_trash_chunk || flush_rc=1
    fi
    _SAFE_DELETE_CHUNK_NATIVE+=("$native")
    _SAFE_DELETE_CHUNK_ORIG+=("$orig")
    _SAFE_DELETE_CHUNK_EXISTED+=("$existed")
    _SAFE_DELETE_CHUNK_BYTES=$((_SAFE_DELETE_CHUNK_BYTES + add))
    return $flush_rc
}

# 一次把多个已通过校验的路径交给 genie-trash。单路径语义与 trash_one 对齐。
trash_many() {
    local failed=0
    local p
    if [ "$#" -eq 0 ]; then
        return 0
    fi
    if [ ! -x "$TRASH_BIN" ]; then
        for p in "$@"; do
            if trash_one "$p"; then
                safe_delete_abs_path_var "$p"
                safe_delete_record_trash "$SAFE_DELETE_ABS"
            else
                _safe_delete_emit_trash_fail_closed "$p"
                failed=1
            fi
        done
        return $failed
    fi

    _safe_delete_reset_trash_chunk
    for p in "$@"; do
        safe_delete_abs_path_var "$p"
        p="$SAFE_DELETE_ABS"
        local native_path="$p"
        if [ "$GT_PLATFORM" = "win32" ]; then
            if ! safe_delete_to_windows_path_var "$p"; then
                _safe_delete_diag "cannot convert path to Windows absolute path: path=$p"
                _safe_delete_emit_trash_fail_closed "$p"
                failed=1
                continue
            fi
            native_path="$SAFE_DELETE_WINDOWS_PATH"
        fi
        if ! safe_delete_validate_targets "$native_path"; then
            failed=1
            continue
        fi
        local existed=1
        [ -e "$p" ] || [ -L "$p" ] || existed=0
        if ! _safe_delete_queue_trash_path "$native_path" "$p" "$existed"; then
            failed=1
        fi
    done
    if ! _safe_delete_flush_trash_chunk; then
        failed=1
    fi
    [ "$failed" -eq 0 ]
}

trash_one() {
    local p
    local native_failed=0
    # 转为绝对路径：genie-trash binary 拒绝相对路径。
    # 复用 safe_delete_abs_path_var（内含 // → / 规范化）而不是重复写一份绝对化逻辑，
    # 避免两处路径解析出现分叉、其中一处漏掉 UNC 卡死修复。
    safe_delete_abs_path_var "$1"
    p="$SAFE_DELETE_ABS"
    # 优先 native binary
    if [ -x "$TRASH_BIN" ]; then
        local native_path="$p"
        if [ "$GT_PLATFORM" = "win32" ]; then
            safe_delete_to_windows_path_var "$p" || {
                _safe_delete_diag "cannot convert path to Windows absolute path: path=$p"
                return 1
            }
            native_path="$SAFE_DELETE_WINDOWS_PATH"
        fi
        safe_delete_validate_targets "$native_path" || return $?
        local native_out existed=1
        [ -e "$p" ] || [ -L "$p" ] || existed=0
        native_out="$("$TRASH_BIN" "$native_path" 2>&1)"
        local native_rc=$?
        if [ $native_rc -eq 0 ]; then
            return 0
        fi
        # Windows 上 trash crate 的 IFileOperation::GetAnyOperationsAborted 会误报 true，
        # 但 PerformOperations 实际已删除文件。以文件系统事实为准：调用前在、调用后没了 = 删除成功。
        # 仅 Windows 启用：根因是 Win32 独有 API，非 Windows 上失败原因未知，不应静默吞掉。
        # 参考 https://github.com/maxkagamine/wsl-tools 的 recycle_bin.rs
        # 保持静默：与 node-safe-delete-shim.cjs / sitecustomize.py 一致，避免 stderr 里的
        # exit code / native ERROR 文本被上层 Bash 工具当作失败信号喂给模型。
        if [ "$GT_PLATFORM" = "win32" ] && [ $existed -eq 1 ] && [ ! -e "$p" ] && [ ! -L "$p" ]; then
            return 0
        fi
        _safe_delete_diag "genie-trash failed: exit=$native_rc bin=$TRASH_BIN path=$p stderr=$(_safe_delete_one_line "$native_out")"
        native_failed=1
    else
        _safe_delete_diag "genie-trash unavailable: bin-not-executable path=$TRASH_BIN"
    fi
    # Windows 下 native helper 已存在但失败时，必须 fail-closed。
    # 不能降级到 powershell COM 删除，否则会出现“回收站失败后仍被删除”的风险。
    if [ "$GT_PLATFORM" = "win32" ] && [ $native_failed -eq 1 ]; then
        return 1
    fi
    # ---- 降级：当前平台实现 ----
    case "$OS" in
        Darwin)               trash_darwin "$p" ;;
        MINGW*|MSYS*|CYGWIN*) trash_windows "$p" ;;
        Linux)                trash_linux "$p" ;;
        *)                    return 1 ;;
    esac
}

safe_delete_check_program_policy() {
    local program="$1"
    [ "$GT_PLATFORM" = "darwin" ] || return 0
    [ -n "${CODEBUDDY_SANDBOX_PROGRAM_POLICY_COMMAND:-}" ] || return 0

    local shim_dir="${SAFE_DELETE_BIN_DIR%/safe-bin}"
    local broker_cli="${shim_dir}/native/universal/broker-cli"
    if [ -x "$broker_cli" ]; then
        if [ -z "${CODEBUDDY_SANDBOX_BROKER_IPC_ADDRESS:-}" ] \
            || [ -z "${CODEBUDDY_SANDBOX_BROKER_SESSION_ID:-}" ]; then
            printf '%s' 'Brokered program policy check unavailable' >&2
            return 13
        fi
        "$broker_cli" program-check "$program" safe-delete
        return $?
    fi

    local helper="${shim_dir}/broker-program-policy-check.cjs"
    local broker_client="${shim_dir}/broker-ipc-client.cjs"
    local node_bin="${CODEBUDDY_NODE_BIN:-node}"
    if [ -z "${CODEBUDDY_SANDBOX_BROKER_IPC_ADDRESS:-}" ] \
        || [ -z "${CODEBUDDY_SANDBOX_BROKER_SESSION_ID:-}" ] \
        || [ ! -f "$broker_client" ] \
        || [ ! -f "$helper" ]; then
        printf '%s' 'Brokered program policy check unavailable' >&2
        return 13
    fi

    _safe_delete_run_node "$node_bin" "$helper" "$program" safe-delete "$broker_client"
}

_safe_delete_resolve_broker_cli() {
    local helper="${CODEBUDDY_SAFE_DELETE_BROKER_DELETE:-}"
    [ -n "$helper" ] || return 1
    local shim_dir="${SAFE_DELETE_BIN_DIR%/safe-bin}"
    local broker_cli="${shim_dir}/native/universal/broker-cli"
    local default_helper="${shim_dir}/safe-delete-broker-delete.cjs"
    if [ -x "$broker_cli" ] && { [ "$helper" = "$default_helper" ] || [ "$helper" -ef "$default_helper" ]; }; then
        _SD_BROKER_CLI="$broker_cli"
        return 0
    fi
    _SD_BROKER_CLI=""
    return 1
}

try_broker_delete() {
    local abs="$1"
    local recursive="${2:-false}"
    local force="${3:-false}"
    [ "$GT_PLATFORM" = "darwin" ] || return 2
    [ -n "${CODEBUDDY_SANDBOX_BROKER_IPC_ADDRESS:-}" ] || return 2
    [ -n "${CODEBUDDY_SANDBOX_BROKER_SESSION_ID:-}" ] || return 2
    [ -n "${CODEBUDDY_SANDBOX_HOST_FILE_OPERATION_COMMAND:-}" ] || return 2

    local helper="${CODEBUDDY_SAFE_DELETE_BROKER_DELETE:-}"
    [ -n "$helper" ] || return 2

    local broker_out broker_rc
    local broker_args=()
    [ "$recursive" = "true" ] && broker_args+=("--recursive")
    [ "$force" = "true" ] && broker_args+=("--force")

    if _safe_delete_resolve_broker_cli; then
        broker_out="$(
            "$_SD_BROKER_CLI" safe-delete "${broker_args[@]}" -- "$abs" 2>&1 >/dev/null
        )"
        broker_rc=$?
    else
        local node_bin="${CODEBUDDY_NODE_BIN:-}"
        [ -f "$helper" ] && [ -n "$node_bin" ] || return 2
        broker_out="$(
            _safe_delete_run_node "$node_bin" "$helper" "${broker_args[@]}" -- "$abs" 2>&1 >/dev/null
        )"
        broker_rc=$?
    fi

    if [ $broker_rc -eq 0 ]; then
        return 0
    fi
    if [ $broker_rc -eq 2 ]; then
        _safe_delete_diag "broker unavailable, falling back to local trash: path=$abs"
        return 2
    fi
    case "$broker_out" in
        '[safe-delete][SAFE_DELETE_BULK_CONFIRM_REQUIRED] '*)
            printf '%s\n' "${broker_out%%$'\n'*}" >&2
            return 3 ;;
    esac
    _safe_delete_diag "broker denied delete: path=$abs stderr=$(_safe_delete_one_line "$broker_out")"
    return 1
}

_safe_delete_can_native_broker_batch() {
    [ "$GT_PLATFORM" = "darwin" ] \
        && [ -n "${CODEBUDDY_SANDBOX_BROKER_IPC_ADDRESS:-}" ] \
        && [ -n "${CODEBUDDY_SANDBOX_BROKER_SESSION_ID:-}" ] \
        && [ -n "${CODEBUDDY_SANDBOX_HOST_FILE_OPERATION_COMMAND:-}" ] \
        && _safe_delete_resolve_broker_cli
}

# 复用同目录前缀缓存（与 bulk-guard 同构），避免同目录下成片目标逐个 cd -P 解析父目录。
# 调用方通过 local 声明 _sd_last_key/_sd_have_last/_sd_last_dir/_sd_last_tmp/_sd_cls_abs/_sd_cls_native。
_safe_delete_classify_cached() {
    local p="$1"
    local base="${p##*/}"
    local key="${p%"$base"}"
    _sd_cls_native=0
    case "$base" in
        ""|.|..) _sd_have_last="" ;;
        *)
            if [ -n "$_sd_have_last" ] && [ "$key" = "$_sd_last_key" ]; then
                _sd_cls_abs="$_sd_last_dir/$base"
                if [ "$_sd_last_tmp" = 1 ] || safe_delete_abs_under_node_modules "$_sd_cls_abs"; then
                    _sd_cls_native=1
                fi
                return 0
            fi
            _sd_have_last=""
            ;;
    esac
    safe_delete_abs_path_var "$p"
    _sd_cls_abs="$SAFE_DELETE_ABS"
    _sd_last_tmp=0
    if safe_delete_abs_under_os_tmp_dir "$_sd_cls_abs"; then
        _sd_last_tmp=1
        _sd_cls_native=1
    elif safe_delete_abs_under_node_modules "$_sd_cls_abs"; then
        _sd_cls_native=1
    fi
    case "$base" in
        ""|.|..) ;;
        *)
            case "$_sd_cls_abs" in
                */"$base") _sd_have_last=1; _sd_last_key="$key"; _sd_last_dir="${_sd_cls_abs%"/$base"}" ;;
                *) _sd_have_last="" ;;
            esac
            ;;
    esac
}

# Broker 可能按回收链接预留一项，失联后不能用这份预留递归删除目录。
_safe_delete_check_native_fallback() {
    if [ "$1" = true ] && [[ "$2" == */ ]] && [ "${CODEBUDDY_SAFE_DELETE_BULK_BROKER:-}" = 1 ] && [ -n "${CODEBUDDY_TOOL_CALL_ID:-}" ]; then
        echo "[safe-delete][SAFE_DELETE_BULK_GUARD_ERROR] cannot verify native directory fallback" >&2
        return 1
    fi
}

# 将一批非 native 目标的 broker 删除合并到单次原生 broker-cli 调用，复用同一 UDS 连接。
# 仅在 >= 2 个目标且原生 broker-cli 可用时由 safe_delete_rm / safe_delete_rmdir 调用。
_safe_delete_try_trash_broker_batch() {
    local recursive="$1" force="$2" count="$3"
    shift 3
    local targets=("${@:1:count}")
    shift "$count"
    local abs_paths=("${@:1:count}")
    shift "$count"
    local excluded_flags=("${@:1:count}")
    set --

    local broker_args=()
    [ "$recursive" = "true" ] && broker_args+=("--recursive")
    [ "$force" = "true" ] && broker_args+=("--force")

    local statuses=() line idx status
    while IFS= read -r line; do
        idx="${line%%$'\t'*}"
        status="${line#*$'\t'}"
        case "$idx" in
            ''|*[!0-9]*) ;;
            *) statuses[$idx]="$status" ;;
        esac
    done < <(
        printf '%s\0' "${abs_paths[@]}" | "$_SD_BROKER_CLI" safe-delete \
            "${broker_args[@]}" --batch-stdin0 2>/dev/null
    )

    local failed=0 i p abs excluded
    for i in "${!targets[@]}"; do
        p="${targets[$i]}"
        abs="${abs_paths[$i]}"
        excluded="${excluded_flags[$i]:-false}"
        status="${statuses[$i]:-unavailable}"
        if [ "$status" = "ok" ]; then
            continue
        fi
        if [ "$status" = "denied" ]; then
            _safe_delete_diag "broker denied delete: path=$abs"
            local target_json
            target_json="$(safe_delete_json_string "$p")"
            echo "[safe-delete][SAFE_DELETE_FAIL_CLOSED] {\"target\":$target_json,\"reason\":\"broker-denied\"}" >&2
            failed=1
            continue
        fi
        _safe_delete_diag "broker unavailable, falling back to local trash: path=$abs"
        if ! _safe_delete_check_native_fallback "$excluded" "$abs"; then
            failed=1
            continue
        fi
        if [ "$excluded" = "true" ]; then
            if [ "$recursive" = "true" ]; then
                local native_args=(-r)
                [ "$force" != "true" ] || native_args+=(-f)
                "$REAL_RM" "${native_args[@]}" -- "$p" || failed=1
            elif [ -d "$p" ] && [ ! -L "$p" ]; then
                "$REAL_RMDIR" -- "$p" || failed=1
            else
                local native_args=()
                [ "$force" != "true" ] || native_args+=(-f)
                "$REAL_RM" "${native_args[@]}" -- "$p" || failed=1
            fi
            continue
        fi
        if trash_one "$p"; then
            while [ "$abs" != / ] && [[ "$abs" == */ ]]; do abs="${abs%/}"; done
            safe_delete_record_trash "$abs"
        else
            local trash_rc=$?
            [ "$trash_rc" -eq 64 ] && return "$trash_rc"
            _safe_delete_emit_trash_fail_closed "$p"
            failed=1
        fi
    done
    return $failed
}

try_trash() {
    local p="$1"
    local recursive="${2:-false}"
    local force="${3:-false}"
    local excluded="${4:-false}"
    local preflight_before_fallback="${5:-false}"
    local abs
    safe_delete_abs_path_var "$p"
    abs="$SAFE_DELETE_ABS"

    safe_delete_validate_targets "$abs" || return $?
    try_broker_delete "${6:-$abs}" "$recursive" "$force"
    local broker_rc=$?
    if [ $broker_rc -eq 0 ]; then
        return 0
    fi
    # Broker 已输出批量审批标记，交给调用方发起重跑。
    if [ $broker_rc -eq 3 ]; then
        return 1
    fi
    if [ $broker_rc -eq 1 ]; then
        local target_json
        target_json="$(safe_delete_json_string "$p")"
        echo "[safe-delete][SAFE_DELETE_FAIL_CLOSED] {\"target\":$target_json,\"reason\":\"broker-denied\"}" >&2
        return 1
    fi

    _safe_delete_check_native_fallback "$excluded" "${6:-}" || return 1
    if [ "$preflight_before_fallback" = true ]; then
        safe_delete_bulk_guard_non_tmp_check "$abs" || return 1
    fi

    # 用户排除只跳过回收站；调用方的批量检查和上面的 broker 裁决仍生效。
    if [ "$excluded" = "true" ]; then
        if [ "$recursive" = "true" ]; then
            local native_args=(-r)
            [ "$force" != "true" ] || native_args+=(-f)
            "$REAL_RM" "${native_args[@]}" -- "$p"
        elif [ -d "$p" ] && [ ! -L "$p" ]; then
            "$REAL_RMDIR" -- "$p"
        else
            local native_args=()
            [ "$force" != "true" ] || native_args+=(-f)
            "$REAL_RM" "${native_args[@]}" -- "$p"
        fi
        return $?
    fi

    # Windows 原生 Hook 与 center 承接删除，目录保留逐项裁决；失败不换 helper 重试。
    if [ "$GT_PLATFORM" = "win32" ] \
        && [ "${CODEBUDDY_SAFE_DELETE_SANDBOX:-}" = "1" ]; then
        local native_args=()
        [ "$force" != "true" ] || native_args+=(-f)
        [ "$recursive" != "true" ] || native_args+=(-r)
        if [ -d "$p" ] && [ ! -L "$p" ] && [ "$recursive" != "true" ]; then
            "$REAL_RMDIR" -- "$p" || return $?
        else
            "$REAL_RM" "${native_args[@]}" -- "$p" || return $?
        fi
        _safe_delete_record_report native-delete "$abs"
        return 0
    fi

    if trash_one "$p"; then
        safe_delete_record_trash "$abs"
        return 0
    else
        local trash_rc=$?
        # 路径硬拒绝不能转成可审批重试的回收站失败。
        [ "$trash_rc" -eq 64 ] && return "$trash_rc"
    fi
    local target_json trash_bin_json genie_trash_dir_json
    target_json="$(safe_delete_json_string "$p")"
    trash_bin_json="$(safe_delete_json_string "${TRASH_BIN:-unset}")"
    genie_trash_dir_json="$(safe_delete_json_string "${GENIE_TRASH_DIR:-unset}")"
    echo "[safe-delete][SAFE_DELETE_FAIL_CLOSED] {\"target\":$target_json,\"reason\":\"trash-failed\",\"trashBin\":$trash_bin_json,\"genieTrashDir\":$genie_trash_dir_json}" >&2
    return 1
}

# ---- command mode dispatch ----------------------------------------------------

# 原生分流保留原操作数，本地回收使用链接；Broker 收到原始路径后自行分流。
safe_delete_directory_link_var() {
    local raw="$1" excluded="$2" leaf="$1"
    [ "$GT_PLATFORM" = darwin ] && [ -d "$raw" ] || return 1
    while [[ "$leaf" == */ ]]; do leaf="${leaf%/}"; done
    [ -L "$leaf" ] || return 1
    _safe_delete_classify_cached "$raw"
    [ "$_sd_cls_native" != 1 ] || return 1
    case "$raw" in
        /*) SAFE_DELETE_BROKER_OPERAND="$raw" ;;
        *)  SAFE_DELETE_BROKER_OPERAND="${PWD%/}/$raw" ;;
    esac
    SAFE_DELETE_LINK="$leaf"
    if [ "$excluded" = true ]; then SAFE_DELETE_LINK="$raw"; fi
}

safe_delete_rm() {
    local targets=()
    local force=false
    local recursive=false
    local allow_dir=false
    local interactive=false
    local after_double_dash=false
    local a

    for a in "$@"; do
        if $after_double_dash; then
            targets+=("$a")
            continue
        fi
        if [ "$a" = "--" ]; then
            after_double_dash=true
            continue
        fi
        case "$a" in
            -f|--force) force=true ;;
            -r|-R|--recursive) recursive=true ;;
            -d|--dir|--directory) allow_dir=true ;;
            -i|-I|--interactive|--interactive=*) interactive=true ;;
            -[!-]*)
                # 仅解析短选项组合（如 -rf/-fr/-di）；不把长选项
                # --preserve-root 误判为包含 -r。
                [[ "$a" == *f* ]] && force=true
                [[ "$a" == *r* || "$a" == *R* ]] && recursive=true
                [[ "$a" == *d* ]] && allow_dir=true
                [[ "$a" == *i* || "$a" == *I* ]] && interactive=true
                ;;
        esac
        case "$a" in
            -*) : ;;
            *)  targets+=("$a") ;;
        esac
    done

    # No targets (e.g. "rm --help") → let real rm handle
    if [ ${#targets[@]} -eq 0 ]; then
        exec "$REAL_RM" "$@"
    fi

    # rm -i / --interactive 有 prompt 语义；不能回退真删，只能 fail-closed。
    if $interactive; then
        echo "rm: interactive mode is not supported by safe-delete" >&2
        return 1
    fi

    # 目标已收进 targets 数组，清空位置参数：Bash 每次调用函数都会 O(N) 保存调用者的 "$@"，
    # 万级目标下逐目标调函数会退化成 O(N^2)。此后不得再引用 "$@"。
    set --
    safe_delete_validate_targets "${targets[@]}" || return $?
    safe_delete_mark_replay_targets "${targets[@]}"
    local _exit=0
    local trash_targets=() excluded_flags=() broker_operands=()
    local _sd_last_key="" _sd_have_last="" _sd_last_dir="" _sd_last_tmp=0 _sd_cls_abs="" _sd_cls_native=0
    local i p excluded
    safe_delete_mark_user_excluded_targets "${targets[@]}"
    for i in "${!targets[@]}"; do
        p="${targets[$i]}"
        excluded="${SAFE_DELETE_EXCLUDED_FLAGS[$i]:-false}"
        SAFE_DELETE_BROKER_OPERAND=""
        if [ -e "$p" ] || [ -L "$p" ]; then
            if [ -d "$p" ] && [ ! -L "$p" ]; then
                if ! $recursive && ! $allow_dir; then
                    echo "rm: $p: is a directory" >&2
                    _exit=1
                    continue
                fi
                if ! $recursive && $allow_dir && ! is_dir_empty "$p"; then
                    echo "rm: $p: Directory not empty" >&2
                    _exit=1
                    continue
                fi
                if [[ "$p" == */ ]] && safe_delete_directory_link_var "$p" "$excluded"; then
                    p="$SAFE_DELETE_LINK"
                fi
            fi
            broker_operands+=("$SAFE_DELETE_BROKER_OPERAND")
            excluded_flags+=("$excluded")
            trash_targets+=("$p")
        elif [ "${SAFE_DELETE_REPLAY_FLAGS[$i]:-}" = true ]; then
            :
        elif $force; then
            # -f: silently skip non-existent files (match real rm behavior)
            :
        else
            # No -f: report error for non-existent files (match real rm behavior)
            echo "rm: $p: No such file or directory" >&2
            _exit=1
        fi
    done
    local defer_preflight=false
    if [ "${CODEBUDDY_SAFE_DELETE_BULK_BROKER:-}" = 1 ] && [ "$GT_PLATFORM" = darwin ] \
        && $recursive && [ "${#trash_targets[@]}" -eq 1 ] && [ -z "${broker_operands[0]}" ] \
        && [ -d "${trash_targets[0]}" ] && [ ! -L "${trash_targets[0]}" ]; then
        # 单目录由实际 delete 原子预留。只有 Broker 不可用、转本地删除时才单独预检。
        defer_preflight=true
    elif ! safe_delete_bulk_guard_check_stream rm_targets "${trash_targets[@]}"; then
        return 1
    fi
    local batch=() native_batch=() native_report_abs=() broker_targets=() broker_abs=() broker_excluded=()
    local _can_broker_batch=0
    if [ "${#trash_targets[@]}" -ge 2 ] && _safe_delete_can_native_broker_batch; then
        _can_broker_batch=1
    fi
    for i in "${!trash_targets[@]}"; do
        p="${trash_targets[$i]}"
        excluded="${excluded_flags[$i]}"
        _safe_delete_classify_cached "$p"
        if [ -n "${broker_operands[$i]}" ]; then _sd_cls_native=0; fi
        if [ "$_sd_cls_native" = 1 ] || {
            [ "$GT_PLATFORM" = "win32" ] && [ "${CODEBUDDY_SAFE_DELETE_SANDBOX:-}" = "1" ];
        }; then
            native_batch+=("$p")
            if [ "$_sd_cls_native" != 1 ] && [ "$excluded" != "true" ]; then
                native_report_abs+=("$_sd_cls_abs")
            else
                native_report_abs+=("")
            fi
        elif [ "$_can_broker_batch" = 1 ]; then
            broker_targets+=("$p")
            broker_abs+=("${broker_operands[$i]:-$_sd_cls_abs}")
            broker_excluded+=("$excluded")
        elif [ "$excluded" = "true" ] || [ "$GT_PLATFORM" != "win32" ]; then
            if ! try_trash "$p" "$recursive" "$force" "$excluded" "$defer_preflight" "${broker_operands[$i]}"; then
                _exit=1
            fi
        else
            batch+=("$p")
        fi
    done
    if [ ${#native_batch[@]} -gt 0 ]; then
        local native_args=() offset=0
        $force && native_args+=("-f")
        $recursive && native_args+=("-r")
        $allow_dir && native_args+=("-d")
        while [ "$offset" -lt "${#native_batch[@]}" ]; do
            if ! "$REAL_RM" "${native_args[@]}" -- "${native_batch[@]:offset:500}"; then
                _exit=1
            fi
            for ((i=offset; i<offset+500 && i<${#native_batch[@]}; i++)); do
                p="${native_batch[$i]}"
                if [ -n "${native_report_abs[$i]}" ] && [ ! -e "$p" ] && [ ! -L "$p" ]; then
                    _safe_delete_record_report native-delete "${native_report_abs[$i]}"
                fi
            done
            offset=$((offset + 500))
        done
    fi
    if [ ${#broker_targets[@]} -eq 1 ]; then
        if ! try_trash "${broker_targets[0]}" "$recursive" "$force" "${broker_excluded[0]}" false "${broker_abs[0]}"; then
            _exit=1
        fi
    elif [ ${#broker_targets[@]} -ge 2 ]; then
        if ! _safe_delete_try_trash_broker_batch \
            "$recursive" "$force" "${#broker_targets[@]}" \
            "${broker_targets[@]}" "${broker_abs[@]}" "${broker_excluded[@]}"; then
            _exit=1
        fi
    fi
    if [ ${#batch[@]} -gt 0 ] && ! trash_many "${batch[@]}"; then
        _exit=1
    fi
    return $_exit
}

safe_delete_unlink() {
    local target=""

    if [ "$#" -eq 0 ]; then
        exec "$REAL_UNLINK" "$@"
    fi

    if [ "$1" = "--" ]; then
        if [ "$#" -ne 2 ]; then
            exec "$REAL_UNLINK" "$@"
        fi
        target="$2"
    else
        case "$1" in
            -*) exec "$REAL_UNLINK" "$@" ;;
        esac
        if [ "$#" -ne 1 ]; then
            exec "$REAL_UNLINK" "$@"
        fi
        target="$1"
    fi

    safe_delete_validate_targets "$target" || return $?
    safe_delete_mark_replay_targets "$target"
    if [ ! -e "$target" ] && [ ! -L "$target" ]; then
        if [ "${SAFE_DELETE_REPLAY_FLAGS[0]:-}" = true ]; then
            return 0
        fi
        echo "unlink: $target: No such file or directory" >&2
        return 1
    fi
    if [ -d "$target" ] && [ ! -L "$target" ]; then
        echo "unlink: $target: Is a directory" >&2
        return 1
    fi

    if ! safe_delete_bulk_guard_non_tmp_check "$target"; then
        return 1
    fi
    if safe_delete_is_native_delete_path "$target"; then
        "$REAL_UNLINK" -- "$target"
        return $?
    fi

    safe_delete_mark_user_excluded_targets "$target"
    try_trash "$target" false false "${SAFE_DELETE_EXCLUDED_FLAGS[0]:-false}"
    return $?
}

safe_delete_rmdir() {
    local targets=()
    local after_double_dash=false
    local has_option=false
    local a

    for a in "$@"; do
        if $after_double_dash; then
            targets+=("$a")
            continue
        fi
        if [ "$a" = "--" ]; then
            after_double_dash=true
            continue
        fi
        case "$a" in
            -*) has_option=true ;;
            *)  targets+=("$a") ;;
        esac
    done

    # No targets (e.g. "rmdir --help") → let real rmdir handle
    if [ ${#targets[@]} -eq 0 ]; then
        exec "$REAL_RMDIR" "$@"
    fi
    # rmdir 的选项（-p/--ignore-fail-on-non-empty 等）会改变删除语义；
    # 不能回退真删，只能 fail-closed。
    if $has_option; then
        echo "rmdir: options are not supported by safe-delete" >&2
        return 1
    fi

    # 同 safe_delete_rm：目标已在 targets 数组中，清空 "$@" 避免逐目标调函数时的 O(N^2) 参数保存。
    set --
    safe_delete_validate_targets "${targets[@]}" || return $?
    safe_delete_mark_replay_targets "${targets[@]}"
    local _exit=0
    local trash_targets=() excluded_flags=() broker_operands=()
    local _sd_last_key="" _sd_have_last="" _sd_last_dir="" _sd_last_tmp=0 _sd_cls_abs="" _sd_cls_native=0
    local i p excluded
    safe_delete_mark_user_excluded_targets "${targets[@]}"
    for i in "${!targets[@]}"; do
        p="${targets[$i]}"
        excluded="${SAFE_DELETE_EXCLUDED_FLAGS[$i]:-false}"
        SAFE_DELETE_BROKER_OPERAND=""
        if [[ "$p" == */ ]] && safe_delete_directory_link_var "$p" "$excluded"; then
            p="$SAFE_DELETE_LINK"
        fi
        if [ ! -e "$p" ] && [ ! -L "$p" ]; then
            if [ "${SAFE_DELETE_REPLAY_FLAGS[$i]:-}" = true ]; then
                continue
            fi
            echo "rmdir: $p: No such file or directory" >&2
            _exit=1
            continue
        fi
        if [ -L "$p" ] || [ ! -d "$p" ]; then
            echo "rmdir: $p: Not a directory" >&2
            _exit=1
            continue
        fi
        if ! is_dir_empty "$p"; then
            echo "rmdir: $p: Directory not empty" >&2
            _exit=1
            continue
        fi
        broker_operands+=("$SAFE_DELETE_BROKER_OPERAND")
        excluded_flags+=("$excluded")
        trash_targets+=("$p")
    done
    if ! safe_delete_bulk_guard_check_stream rm_targets "${trash_targets[@]}"; then
        return 1
    fi
    local batch=() native_batch=() native_report_abs=() broker_targets=() broker_abs=() broker_excluded=()
    local _can_broker_batch=0
    if [ "${#trash_targets[@]}" -ge 2 ] && _safe_delete_can_native_broker_batch; then
        _can_broker_batch=1
    fi
    for i in "${!trash_targets[@]}"; do
        p="${trash_targets[$i]}"
        excluded="${excluded_flags[$i]}"
        _safe_delete_classify_cached "$p"
        if [ -n "${broker_operands[$i]}" ]; then _sd_cls_native=0; fi
        if [ "$_sd_cls_native" = 1 ] || {
            [ "$GT_PLATFORM" = "win32" ] && [ "${CODEBUDDY_SAFE_DELETE_SANDBOX:-}" = "1" ];
        }; then
            native_batch+=("$p")
            if [ "$_sd_cls_native" != 1 ] && [ "$excluded" != "true" ]; then
                native_report_abs+=("$_sd_cls_abs")
            else
                native_report_abs+=("")
            fi
        elif [ "$_can_broker_batch" = 1 ]; then
            broker_targets+=("$p")
            broker_abs+=("${broker_operands[$i]:-$_sd_cls_abs}")
            broker_excluded+=("$excluded")
        elif [ "$excluded" = "true" ] || [ "$GT_PLATFORM" != "win32" ]; then
            if ! try_trash "$p" false false "$excluded" false "${broker_operands[$i]}"; then
                _exit=1
            fi
        else
            batch+=("$p")
        fi
    done
    if [ ${#native_batch[@]} -gt 0 ]; then
        local offset=0
        while [ "$offset" -lt "${#native_batch[@]}" ]; do
            if ! "$REAL_RMDIR" -- "${native_batch[@]:offset:500}"; then
                _exit=1
            fi
            for ((i=offset; i<offset+500 && i<${#native_batch[@]}; i++)); do
                p="${native_batch[$i]}"
                if [ -n "${native_report_abs[$i]}" ] && [ ! -e "$p" ] && [ ! -L "$p" ]; then
                    _safe_delete_record_report native-delete "${native_report_abs[$i]}"
                fi
            done
            offset=$((offset + 500))
        done
    fi
    if [ ${#broker_targets[@]} -eq 1 ]; then
        if ! try_trash "${broker_targets[0]}" false false "${broker_excluded[0]}" false "${broker_abs[0]}"; then
            _exit=1
        fi
    elif [ ${#broker_targets[@]} -ge 2 ]; then
        if ! _safe_delete_try_trash_broker_batch \
            false false "${#broker_targets[@]}" \
            "${broker_targets[@]}" "${broker_abs[@]}" "${broker_excluded[@]}"; then
            _exit=1
        fi
    fi
    if [ ${#batch[@]} -gt 0 ] && ! trash_many "${batch[@]}"; then
        _exit=1
    fi
    return $_exit
}

safe_delete_main() {
    local mode="$1"
    shift
    safe_delete_check_program_policy "$mode"
    local program_policy_rc=$?
    [ $program_policy_rc -eq 0 ] || return $program_policy_rc
    case "$mode" in
        rm)     safe_delete_rm "$@"; return $? ;;
        unlink) safe_delete_unlink "$@"; return $? ;;
        rmdir)  safe_delete_rmdir "$@"; return $? ;;
        *)
            echo "[safe-delete] unknown mode: $mode" >&2
            return 2
            ;;
    esac
}
