import type { BoxInfo } from '../../workspace/sandbox-cli/lib/common/center-protocol.generated.js';
import { type SandboxCenterClient, type SessionVfsLanding } from '../../workspace/sandbox-cli/lib/node/center/sandbox-center-client.js';
import type { FileSandbox, FileWriteOptions, ToolDirent, ToolFileSnapshot } from '../sandbox/fs';
import type { SandboxFileStat } from '../sandbox/sandbox';
import type { RgStreamExecutor } from '../utils/ripgrep-utils';
import type { VfsFileWorker } from './vfs-file-worker';
export declare const BOX_FS_MAX_READ_BYTES: number;
export declare const BOX_FS_MAX_WRITE_BYTES: number;
/**
 * Explicit IPC timeouts exceeding sandbox-center's SMB stall watchdogs
 * (5s for metadata ops, 30s + 4s/MiB for read/write/mkdir) so the client
 * never times out while the server is still committing.
 */
export declare const BOX_FS_METADATA_TIMEOUT_MS = 15000;
export declare const BOX_FS_IO_TIMEOUT_MS = 60000;
type CenterRequestClient = Pick<SandboxCenterClient, 'request'>;
type FallbackFileWorker = Pick<VfsFileWorker, 'writeFile' | 'writeFileAndGetMtime' | 'appendFile' | 'rm' | 'rgExecutor'>;
/**
 * Session VFS filesystem backed by `sandbox-center` native data-plane IPC (`sandbox.box.fs.v1`).
 *
 * Runs without a session-wide client lock: `boxcore` provides multi-writer shm slots and
 * atomic staged commits, `sandbox-center` enforces per-session read concurrency limits,
 * and `fs.ts` (`withPathLock`) serializes same-path read-modify-write tool sequences.
 * Operations outside the v1 wire surface (`> 3 MiB` writes, `appendFile`, `rm`, `rgExecutor`)
 * delegate to the inner `VfsFileWorker`.
 */
export declare class CenterVfsFileSandbox implements FileSandbox {
    private readonly center;
    private readonly fallbackWorker;
    readonly sessionId: string;
    readonly boxId: string;
    readonly cwd: string;
    private readonly box?;
    readonly statCoversAccess = true;
    readonly rgExecutor: RgStreamExecutor;
    constructor(center: CenterRequestClient, fallbackWorker: FallbackFileWorker, sessionId: string, boxId: string, cwd: string, box?: Pick<BoxInfo, "root" | "spec"> | undefined);
    resolvePath(value: string, base?: string): string;
    resolveVfsLanding(filePath: string): SessionVfsLanding;
    private readTokenId;
    private writeTokenId;
    private requestRead;
    private requestWrite;
    private statRaw;
    private readChunk;
    stat(filePath: string): Promise<SandboxFileStat>;
    exists(filePath: string): Promise<boolean>;
    realpath(filePath: string): Promise<string>;
    readFileRange(filePath: string, offset: number, length: number): Promise<{
        data: Buffer;
        eof: boolean;
    }>;
    readHeaderBytes(filePath: string, maxBytes?: number): Promise<Buffer>;
    readFileBuffer(filePath: string): Promise<Uint8Array>;
    readFile(filePath: string): Promise<string>;
    readFileSnapshot(filePath: string, maxBytes: number, sampleBytes: number): Promise<ToolFileSnapshot>;
    private writeInline;
    writeFile(filePath: string, content: string | Uint8Array): Promise<void>;
    writeFileAndGetMtime(filePath: string, content: string | Uint8Array, options?: FileWriteOptions): Promise<Date | undefined>;
    appendFile(filePath: string, content: string | Uint8Array): Promise<void>;
    mkdir(filePath: string, options?: {
        recursive?: boolean;
    }): Promise<void>;
    rm(filePath: string, options?: {
        recursive?: boolean;
        force?: boolean;
    }): Promise<void>;
    private enumerateDir;
    readdir(filePath: string): Promise<string[]>;
    readdirWithTypes(filePath: string): Promise<ToolDirent[]>;
}
export {};
