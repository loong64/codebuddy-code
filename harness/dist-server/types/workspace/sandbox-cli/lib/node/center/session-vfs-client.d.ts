import path from 'node:path';
import { type BoxCreateResponse, type BoxInfo, type BoxSpecBody, type FileRuleItem, type VfsApplyRequest, type VfsApplyResponse, type VfsApplyStatusResponse, type VfsDiffResponse, type VfsStatResponse } from '../../common/center-protocol.generated.js';
import type { SandboxCenterClient } from './sandbox-center-client.js';
/** daemon 启动时固定生效开关；进程内 Harness 和它创建的 ACP 子进程读取同一快照。 */
export declare const SESSION_VFS_ENABLED_ENV = "SANDBOX_SESSION_VFS_ENABLED";
/** 策略允许托管 Node 时由宿主注入的受控 Node 绝对路径，供会话 VFS 文件 worker 复用。 */
export declare const SESSION_VFS_WORKER_NODE_ENV = "SANDBOX_VFS_WORKER_NODE";
export type SessionVfsLanding = 'passthrough' | 'redirect' | 'deny';
export interface SessionVfsTurn {
    version: 1;
    turnId: string;
    generation: string;
    sessionId?: string;
}
/** Session VFS is available only on platforms with a native overlay backend. */
export declare function supportsSessionVfs(platform?: string): boolean;
/** Select by absolute host path so persisted Windows entries retain their original semantics. */
export declare function vfsPathApi(value: string): typeof path.posix;
/** Never conflate POSIX changes by case or a literal backslash. Center returns Darwin kernel aliases. */
export declare function vfsPathKey(value: string): string;
export declare function vfsDirectoryPrefix(key: string): string;
export declare const SANDBOX_BOX_FS_FEATURE = "sandbox.box.fs.v1";
export declare function hasBoxCapabilities(features?: readonly string[]): boolean;
export declare function hasSessionVfsCapabilities(features?: readonly string[]): boolean;
export declare function hasBoxFsCapabilities(features?: readonly string[]): boolean;
/** 计算宿主路径在当前会话 VFS box 下的落点（box 根 deny → scopes 首条命中 → defaultMode）。 */
export declare function resolveSessionVfsLanding(targetPath: string, box: Pick<BoxInfo, 'root' | 'spec'>): SessionVfsLanding;
export declare function assertValidVfsSessionId(sessionId: string): string;
/** Center 侧会话专属 Box 地址：session.<sid> */
export declare function sessionVfsBoxId(sessionId: string): string;
/** Genie 本地内部键（用于操作锁、review authority、sandbox data business）：wb-<sha256> */
export declare function sessionVfsInternalKey(sessionId: string): string;
export declare function sessionVfsOperationPath(appHome: string, sessionId: string): string;
export declare function createSessionVfsSpec(appHome: string, workspaceRoots?: readonly string[]): BoxSpecBody;
/** 只有工具执行期的 token 规则会解析模式。结算直接使用 Center 返回的原始路径。 */
export declare function assertLiteralVfsRulePath(value: string): void;
/** 为单次文件工具调用生成目标及非卷根祖先的精确规则，避免授权整个目录。 */
export declare function buildExactVfsWriteRules(paths: readonly string[]): FileRuleItem[];
export declare class SessionVfsClient {
    private readonly center;
    private readonly appHome;
    private verifiedGeneration;
    private boxFsSupported;
    constructor(center: Pick<SandboxCenterClient, 'request' | 'getConnectionGeneration'>, appHome: string);
    /** A paginated diff can hide pending entries while native apply is running. */
    static isApplyRunningError(error: unknown): boolean;
    ensureCapabilities(enabled?: boolean): Promise<boolean>;
    prepareBinding(sessionId: string, enabled: boolean, workspaceRoots?: readonly string[]): Promise<{
        box?: string;
        info?: BoxCreateResponse;
        boxFs?: boolean;
    }>;
    beginTurn(sessionId: string, turnId: string): Promise<void>;
    diff(sessionId: string, authority?: string): Promise<VfsDiffResponse>;
    hasPendingDiff(sessionId: string, authority?: string): Promise<boolean>;
    /** Probe a listed box by its Center address, which may predate session.<sid> IDs. */
    hasPendingBoxDiff(boxId: string, authority?: string): Promise<boolean>;
    /** Review and pending checks must use the same pagination and scan rules. */
    private readBoxDiff;
    apply(sessionId: string, request: VfsApplyRequest, authority?: string): Promise<VfsApplyResponse>;
    status(sessionId: string, jobId: string): Promise<VfsApplyStatusResponse>;
    stat(sessionId: string, vfsPath: string): Promise<VfsStatResponse>;
    readData<T>(sessionId: string, key: string): Promise<T | undefined>;
    writeData(sessionId: string, key: string, value: unknown): Promise<void>;
}
