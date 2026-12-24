import type { FsError, FsErrorKind } from '../../workspace/sandbox-cli/lib/node/center/sandbox-center-client.js';
export type NodeFsErrnoCode = 'ENOENT' | 'EACCES' | 'EISDIR' | 'ENOTDIR' | 'EEXIST' | 'ENOTEMPTY' | 'EBUSY' | 'ELOOP' | 'ENOSPC' | 'EROFS' | 'ENAMETOOLONG' | 'EINVAL' | 'ETIMEDOUT' | 'EIO';
/**
 * Compile-time exhaustive mapping from wire `FsErrorKind` to Node `ErrnoException.code`.
 * Adding a new variant to `FsErrorKind` in `center-protocol.generated.ts` will fail typecheck here.
 */
export declare const FS_ERROR_KIND_TO_ERRNO: {
    readonly not_found: "ENOENT";
    readonly permission_denied: "EACCES";
    readonly is_directory: "EISDIR";
    readonly not_directory: "ENOTDIR";
    readonly already_exists: "EEXIST";
    readonly directory_not_empty: "ENOTEMPTY";
    readonly busy: "EBUSY";
    readonly symlink_loop: "ELOOP";
    readonly no_space: "ENOSPC";
    readonly read_only_fs: "EROFS";
    readonly name_too_long: "ENAMETOOLONG";
    readonly invalid_input: "EINVAL";
    readonly timed_out: "ETIMEDOUT";
    readonly io: "EIO";
};
export type BoxFsSyscall = 'stat' | 'lstat' | 'open' | 'read' | 'write' | 'scandir' | 'mkdir' | 'realpath';
export interface BoxFsErrnoException extends NodeJS.ErrnoException {
    code: NodeFsErrnoCode;
    syscall: BoxFsSyscall;
    path: string;
    fsErrorKind?: FsErrorKind | string;
    osCode?: number;
}
export declare function mapFsErrorKindToErrno(kind: unknown): NodeFsErrnoCode;
export declare function toNodeErrnoError(fsError: FsError | undefined, syscall: BoxFsSyscall, targetPath: string): BoxFsErrnoException;
export declare function isBoxFsErrnoError(error: unknown): error is BoxFsErrnoException;
export declare function unwrapBoxFsResponse<T extends {
    ok: boolean;
    fsError?: FsError;
}>(response: T | null | undefined, syscall: BoxFsSyscall, targetPath: string): T;
/**
 * Convert wire `(mtimeSec, mtimeNsec)` into a JS `Date`.
 *
 * Returns `undefined` when either component is missing or non-finite. In particular,
 * `FsWriteResponse` omits `mtimeNsec` with `mtimeSec: 0` when the engine could not
 * read back the post-commit timestamp (`has_mtime == false`); returning `undefined`
 * lets callers (e.g. `ReadFileStateService.refreshFile`) fall back to `stat` instead
 * of poisoning freshness checks with epoch `0`.
 */
export declare function toDateFromMtime(mtimeSec?: number, mtimeNsec?: number): Date | undefined;
export declare function isWorkerPoolSaturatedError(error: unknown): boolean;
