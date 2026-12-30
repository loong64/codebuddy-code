import type { BoxInfo } from '@genie/sandbox-cli/center-protocol';
import { type SandboxCenterClient, type SessionVfsLanding } from '@genie/sandbox-cli/sandbox-center-client';
import type { SandboxCliClient as SandboxCLIClient } from '@genie/sandbox-cli/sandbox-cli-client-contract';
import type { FileSandbox, ToolDirent, ToolFileSnapshot } from '../sandbox/fs';
import type { SandboxFileStat } from '../sandbox/sandbox';
import type { RgStreamExecutor } from '../utils/ripgrep-utils';
type FileWriteOptions = import('../sandbox/fs').FileWriteOptions;
type WorkerFields = Record<string, string | number | boolean | string[]>;
export interface WorkerExecutableResolution {
    executable: string;
    useElectronRunAsNode: boolean;
}
export declare const VFS_FILE_WORKER: string;
export declare function resolveWorkerExecutable(env?: NodeJS.ProcessEnv, exists?: (candidate: string) => boolean, fallbackExecPath?: string): WorkerExecutableResolution;
export declare function buildWorkerBaseEnv(useElectronRunAsNode: boolean): Record<string, string>;
export declare class VfsFileWorker implements FileSandbox {
    private readonly client;
    readonly sessionId: string;
    readonly cwd: string;
    private readonly box?;
    private readonly mac?;
    readonly statCoversAccess = true;
    private pending;
    constructor(client: SandboxCLIClient, sessionId: string, cwd: string, box?: Pick<BoxInfo, "root" | "spec"> | undefined, mac?: {
        center: SandboxCenterClient;
        turnId: string;
    } | undefined);
    resolvePath(value: string, base?: string): string;
    resolveVfsLanding(filePath: string): SessionVfsLanding;
    private enqueue;
    request<T>(op: string, filePath: string, fields?: WorkerFields): Promise<T>;
    /** Both file operations and search need the same injected VFS view as Shell. Broker grants are per process. */
    private runExecutable;
    private perform;
    readonly rgExecutor: RgStreamExecutor;
    readFileBuffer(filePath: string): Promise<Uint8Array>;
    readFileSnapshot(filePath: string, maxBytes: number, sampleBytes: number): Promise<ToolFileSnapshot>;
    readFileRange(filePath: string, offset: number, length: number): Promise<{
        data: Buffer;
        eof: boolean;
    }>;
    readHeaderBytes(filePath: string, maxBytes?: number): Promise<Buffer>;
    readFile(filePath: string): Promise<string>;
    private write;
    writeFile(filePath: string, content: string | Uint8Array): Promise<void>;
    writeFileAndGetMtime(filePath: string, content: string | Uint8Array, options?: FileWriteOptions): Promise<Date | undefined>;
    appendFile(filePath: string, content: string | Uint8Array): Promise<void>;
    stat(filePath: string): Promise<SandboxFileStat>;
    exists(filePath: string): Promise<boolean>;
    private enumerate;
    readdir(filePath: string): Promise<string[]>;
    readdirWithTypes(filePath: string): Promise<ToolDirent[]>;
    mkdir(filePath: string, options?: {
        recursive?: boolean;
    }): Promise<void>;
    rm(filePath: string, options?: {
        recursive?: boolean;
        force?: boolean;
    }): Promise<void>;
}
export {};
