"""批准重跑时，向 Center 确认 rmtree 的根目录是否已经删完。"""

import os
import sys


def _load_user_sitecustomize():
    from importlib.machinery import PathFinder
    from importlib.util import module_from_spec

    here = os.path.realpath(os.path.dirname(__file__))
    other_paths = [p for p in sys.path if os.path.realpath(p) != here]
    spec = PathFinder.find_spec(__name__, other_paths)
    if spec and spec.loader:
        module = module_from_spec(spec)
        sys.modules[__name__] = module
        spec.loader.exec_module(module)


def _install_rmtree_replay():
    import fcntl
    import functools
    import inspect
    import itertools
    import json
    import shutil
    import socket
    import stat

    address = os.environ.get("CODEBUDDY_SANDBOX_BROKER_IPC_ADDRESS")
    capability = os.environ.get("CODEBUDDY_SANDBOX_BROKER_CAPABILITY")
    attempt = os.environ.get("CODEBUDDY_SANDBOX_BROKER_EXECUTION_ATTEMPT_ID")
    if not (address and capability and attempt):
        return
    sequence = itertools.count()
    original = shutil.rmtree
    signature = inspect.signature(original)
    if "path" not in signature.parameters:
        return

    def consume_directory(path):
        with socket.socket(socket.AF_UNIX, socket.SOCK_STREAM) as sock:
            sock.settimeout(5)
            sock.connect(address)
            with sock.makefile("rb") as reader:
                def request(command, data, **envelope):
                    message_id = "rmtree-%d-%d" % (os.getpid(), next(sequence))
                    if "operation" in data:
                        data["requestId"] = message_id
                    frame = dict(envelope, messageId=message_id, command=command,
                                 executionAttemptId=attempt, data=data)
                    sock.sendall(json.dumps(frame).encode() + b"\n")
                    reply = json.loads(reader.readline(1024 * 1024))
                    if (isinstance(reply, dict) and reply.get("messageId") == message_id
                            and reply.get("success") is True and isinstance(reply.get("data"), dict)):
                        return reply["data"]
                    return {}

                handshake = request("sandbox.broker.handshake", {
                    "protocolVersion": 1, "runtime": "python",
                    "capability": capability, "executionAttemptId": attempt,
                }, capability=capability)
                if handshake.get("accepted") is not True or handshake.get("protocolVersion") != 1:
                    return False
                for operation in ("delete_replay", "delete_replay_consume"):
                    reply = request("sandbox.broker.file_operation", {
                        "operation": operation, "path": path, "runtime": "python",
                    })
                    if not (reply.get("ok") is True and reply.get("replayed") is True
                            and stat.S_ISDIR(reply.get("mode", 0))):
                        return False
                return True

    def missing_root(path, fd):
        target = os.fsencode(path)
        if not target:
            return None
        try:
            os.lstat(target, dir_fd=fd)
        except FileNotFoundError:
            if not os.path.isabs(target):
                if fd is None or fd == -2:  # Darwin AT_FDCWD
                    parent = os.getcwdb()
                else:
                    parent = fcntl.fcntl(fd, fcntl.F_GETPATH, bytes(1024)).split(b"\0", 1)[0]
                target = os.path.join(parent, target)
            return target.decode("utf-8")
        return None

    @functools.wraps(original)
    def rmtree(*args, **kwargs):
        bound = signature.bind(*args, **kwargs)
        try:
            root = missing_root(bound.arguments["path"], bound.arguments.get("dir_fd"))
            if root and consume_directory(root):
                return
        except (OSError, ValueError, TypeError, OverflowError):
            pass  # 无法确认时由原 rmtree 处理，包括 onerror/onexc 与 ignore_errors。
        return original(*args, **kwargs)

    shutil.rmtree = rmtree


_load_user_sitecustomize()
if sys.platform == "darwin" and os.environ.get("CODEBUDDY_SAFE_DELETE_BULK_REPLAY_FILE"):
    _install_rmtree_replay()
