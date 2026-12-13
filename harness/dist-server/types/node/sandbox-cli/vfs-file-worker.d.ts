import type { BoxInfo } from '../../workspace/sandbox-cli/lib/common/center-protocol.generated.js';
import { type SessionVfsLanding } from '../../workspace/sandbox-cli/lib/node/center/sandbox-center-client.js';
import type { SandboxCliClient as SandboxCLIClient } from '../../workspace/sandbox-cli/lib/common/sandbox-cli-client-contract.js';
import type { FileSandbox, ToolDirent } from '../sandbox/fs';
import type { SandboxFileStat } from '../sandbox/sandbox';
import type { RgStreamExecutor } from '../utils/ripgrep-utils';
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
    private pending;
    constructor(client: SandboxCLIClient, sessionId: string, cwd: string, box?: Pick<BoxInfo, "root" | "spec"> | undefined);
    resolvePath(value: string, base?: string): string;
    resolveVfsLanding(filePath: string): SessionVfsLanding;
    private enqueue;
    request<T>(op: string, filePath: string, fields?: WorkerFields): Promise<T>;
    private perform;
    readonly rgExecutor: RgStreamExecutor;
    readFileBuffer(filePath: string): Promise<Uint8Array>;
    readHeaderBytes(filePath: string, maxBytes?: number): Promise<Buffer>;
    readFile(filePath: string): Promise<string>;
    private write;
    writeFile(filePath: string, content: string | Uint8Array): Promise<void>;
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
