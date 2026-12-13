import * as fs from 'node:fs/promises';
/**
 * Empty string or zero-length view. Node's writeFile('') always issues
 * write(fd, NULL, 0). Standard kernels return 0; some hardened kernels
 * (Kylin V10 KYSEC) return EFAULT and fail the caller.
 */
export declare function isEmptyFilePayload(data: string | Uint8Array): boolean;
interface HostWriteOperations {
    writeFile: typeof fs.writeFile;
    open: typeof fs.open;
    lstat: typeof fs.lstat;
    copyFile: typeof fs.copyFile;
    rename: typeof fs.rename;
    rm: typeof fs.rm;
    sleep: (ms: number) => Promise<void>;
}
export interface WriteHostFileOptions {
    /**
     * Tests force the Windows contention path on any CI platform. Production
     * callers never pass it; the default is `process.platform`.
     */
    platform?: NodeJS.Platform;
    /** Tests stub individual operations to simulate lock contention. */
    operations?: Partial<HostWriteOperations>;
    /** Windows rename-retry delays; tests shrink them to keep runs fast. */
    retryDelaysMs?: readonly number[];
}
/**
 * Create, truncate, or overwrite a host file, tolerating Windows handle
 * contention on the target.
 *
 * The primary direct write keeps node:fs semantics and error codes for the
 * uncontended path. On win32, when the target is held by another process
 * (preview editor engine, AV scanners, indexers — notably on SMB/NAS shares
 * where share modes are enforced strictly), the write fails with
 * EPERM/EACCES/EBUSY; we then fall back to the staged-replace ladder used by
 * the workbuddy-server editor save path:
 *
 * 1. write the payload to a sibling staging file we own (no contention);
 * 2. rename it over the target, briefly retrying transient contention;
 * 3. if rename stays blocked (holder does not share DELETE), overwrite the
 *    target in place via copyFile (non-atomic, but succeeds when the holder
 *    shares write access).
 *
 * If every strategy fails, the ORIGINAL error is rethrown so the tool layer's
 * errno mapping (EACCES → permission, EBUSY → generic) stays stable.
 */
export declare function writeHostFile(filePath: string, data: string | Uint8Array, options?: WriteHostFileOptions): Promise<void>;
export {};
