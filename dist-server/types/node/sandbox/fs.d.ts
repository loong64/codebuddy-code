import type { Session } from '../../vendor/cbc-core/node/index.js';
import { type SandboxFileStat } from './sandbox';
export interface ToolFileStats {
    isFile(): boolean;
    isDirectory(): boolean;
    isSymbolicLink?(): boolean;
    size: number;
    mtime: Date;
}
export interface ToolDirent {
    name: string;
    isDirectory(): boolean;
}
export interface ToolFileSnapshot {
    stats: Pick<ToolFileStats, 'isFile' | 'size' | 'mtime'>;
    /** Full content when eof is true, otherwise a bounded prefix. */
    bytes: Buffer;
    eof: boolean;
}
/**
 * Session-scoped filesystem surface consumed by file tools.
 * Decoupled from `Sandbox.exec` / `SandboxCapabilities` so local VFS backends
 * do not need to masquerade as an execution sandbox with `pty: true`.
 */
export interface FileSandbox {
    /** 本地 VFS 复用同一 native session 执行文件枚举，避免搜索读到宿主视图。 */
    rgExecutor?: import('../utils/ripgrep-utils').RgStreamExecutor;
    readFile(path: string): Promise<string>;
    readFileBuffer(path: string): Promise<Uint8Array>;
    /** Read metadata and up to maxBytes, or a sample for a larger file. */
    readFileSnapshot?(path: string, maxBytes: number, sampleBytes: number): Promise<ToolFileSnapshot>;
    readHeaderBytes?(path: string, maxBytes?: number): Promise<Buffer>;
    /** Read a byte range; absent means callers must fall back to a full read. */
    readFileRange?(path: string, offset: number, length: number): Promise<{
        data: Buffer;
        eof: boolean;
    }>;
    writeFile(path: string, content: string | Uint8Array): Promise<void>;
    /** Write and collect the resulting mtime in one operation. With checkDirectory, reject a directory with EISDIR before writing. */
    writeFileAndGetMtime?(path: string, content: string | Uint8Array, options?: FileWriteOptions): Promise<Date | undefined>;
    appendFile(path: string, content: string | Uint8Array): Promise<void>;
    stat(path: string): Promise<SandboxFileStat>;
    readdir(path: string): Promise<string[]>;
    readdirWithTypes?(path: string): Promise<ToolDirent[]>;
    exists(path: string): Promise<boolean>;
    /** A successful stat establishes existence with the same access checks as exists. */
    readonly statCoversAccess?: boolean;
    mkdir(path: string, options?: {
        recursive?: boolean;
    }): Promise<void>;
    rm(path: string, options?: {
        recursive?: boolean;
        force?: boolean;
    }): Promise<void>;
    cwd: string;
    resolvePath(path: string, base?: string): string;
    /** 会话 VFS 挂载时计算路径落点，供工具前置守卫与原生沙箱对齐策略。 */
    resolveVfsLanding?(path: string): 'passthrough' | 'redirect' | 'deny';
}
export interface FileWriteOptions {
    checkDirectory?: boolean;
}
/** Mount a session-scoped file sandbox (e.g. Session VFS) without overriding the execution sandbox. */
export declare function setSessionFileSandbox(session: Session, sandbox: FileSandbox | undefined): void;
export declare function getSessionFileSandbox(session: Session | undefined): FileSandbox | undefined;
export declare function currentRunFileSandbox(): FileSandbox | undefined;
/** The file sandbox for this call, if one is mounted. Exported for one-off branches. */
export declare function resolveFileSandbox(session?: Session): FileSandbox | undefined;
export declare const readTextFile: (path: string) => Promise<string>;
export declare const readBinaryFile: (path: string) => Promise<Buffer>;
export declare const readHeaderBytes: (path: string, maxBytes?: number) => Promise<Buffer>;
export declare const writeFileData: (path: string, data: string | Uint8Array) => Promise<void>;
export declare const writeFileAndGetMtime: (path: string, data: string | Uint8Array, options?: FileWriteOptions) => Promise<Date | undefined>;
export declare const appendFileData: (path: string, data: string | Uint8Array) => Promise<void>;
/** node access() semantics: resolves when present, rejects with ENOENT otherwise. */
export declare const accessPath: (path: string) => Promise<void>;
export declare const statPath: (path: string) => Promise<ToolFileStats>;
export declare const ensureDir: (path: string) => Promise<void>;
export declare const readDirWithTypes: (path: string) => Promise<ToolDirent[]>;
/**
 * Per-path 临界区：同一 fs 落点上对同一路径的 read→modify→write 组合以
 * promise 链互斥（edit-tool.spec R6 锚点：并行同文件编辑不丢改动——全 async
 * IO 下"后写覆盖先写"的竞态不能靠微任务拍数挡）。
 *
 * 串行域=fs 实例本身（宿主单例一张表、每沙箱实例一张表，WeakMap 随沙箱
 * 回收）：不同沙箱里的同名路径互不排队，域判定与读写落点同源，调用方无需
 * 感知沙箱。域在排队前同步捕获；task 入队后执行时 ALS 上下文随 promise 链
 * 保留，task 内的 fs 调用落点与域一致。链尾自清防 Map 泄漏。
 */
export declare function withPathLock<T>(path: string, task: () => Promise<T>): Promise<T>;
