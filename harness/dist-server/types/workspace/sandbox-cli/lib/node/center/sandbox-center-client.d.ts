import { type ChildProcess } from 'child_process';
import { type GetCenterCapabilitiesRequest, type GetCenterCapabilitiesResponse, type RuleCategory, SANDBOX_RULES_COMMANDS, type SandboxCommand, type SyncDataChanged } from '../../common/center-protocol.generated.js';
export { SessionVfsClient, supportsSessionVfs, vfsPathApi, vfsPathKey, vfsDirectoryPrefix, assertLiteralVfsRulePath, buildExactVfsWriteRules, assertValidVfsSessionId, hasBoxFsCapabilities, hasSessionVfsCapabilities, sessionVfsBoxId, sessionVfsInternalKey, sessionVfsOperationPath, createSessionVfsSpec, resolveSessionVfsLanding, SANDBOX_BOX_FS_FEATURE, SESSION_VFS_ENABLED_ENV, SESSION_VFS_WORKER_NODE_ENV, } from './session-vfs-client.js';
export type { SessionVfsLanding, SessionVfsTurn } from './session-vfs-client.js';
export { SANDBOX_BACKUP_COMMANDS, SANDBOX_BOX_FS_COMMANDS, SANDBOX_CENTER_LIFECYCLE_COMMANDS, SANDBOX_CIPHER_COMMANDS, SANDBOX_RULES_COMMANDS, } from '../../common/center-protocol.generated.js';
export type { BackupReason, CheckMaliciousDomainResponse, CommitModifyBackupResponse, DecideNetworkResponse, EnableModifyBackupRequest, EnableModifyBackupResponse, EnableTraceRequest, FsDirEntry, FsError, FsErrorKind, FsMkdirRequest, FsMkdirResponse, FsNodeKind, FsReadRequest, FsReadResponse, FsReaddirRequest, FsReaddirResponse, FsRealpathRequest, FsRealpathResponse, FsStatRequest, FsStatResponse, FsWriteRequest, FsWriteResponse, HttpInterceptConfig, HttpInterceptRuleItem, ModifyBackupCommitEntry, ModifyBackupFileEntry, ModifyBackupRequest, QueryModifyBackupCommitsResponse, RestoreModifyBackupResponse, SetConfigResponse, SetHttpInterceptRequest, SetRulesConfigRequest, SetThreatDatabaseResponse, ShutdownCenterResponse, TraceFlushResponse, } from '../../common/center-protocol.generated.js';
export declare const SANDBOX_CENTER_IPC_LIMIT_ENV: {
    readonly WB_IPC_MAX_LINE_MB: '48';
};
export interface SandboxCenterRuntimeContext {
    appHome: string;
    executablePath?: string;
    genieTrashDir?: string;
    socketPath: string;
    uid: string;
    /** Instance-owned native Open approval callback; omitted by non-interactive owners. */
    approvalCallbackAddress?: string;
    /**
     * 敏感内容检测总开关。只有调用方明确决定时才写进 `cipher.detectionEnabled`；
     * 缺省不写该键，center 保持自身默认（开启）——几个 e2e 直接调本函数并依赖
     * 该默认，所以不在这里写死关闭。
     */
    detectionEnabled?: boolean;
}
export interface SandboxCenterRequestOptions {
    /** 仅在信封已编码并即将交给 socket 时通知。 */
    onSend?(): void;
    messageId?: string;
    sessionId?: string;
    tokenId?: string;
    signal?: AbortSignal;
    timeoutMs?: number;
}
export type SandboxRulesCommand = (typeof SANDBOX_RULES_COMMANDS)[keyof typeof SANDBOX_RULES_COMMANDS];
export type SandboxCenterCommand = SandboxCommand;
/** A received failure response, distinct from an unknown outcome after transport failure. */
export declare class SandboxCenterResponseError extends Error {
}
/** No commit bytes reached the socket. A write error after dispatch is still ambiguous. */
export declare class SandboxCenterCommitNotSentError extends Error {
}
/** 请求在 timeoutMs 内未收到响应（与连接失败/普通错误区分，供调用方识别超时）。 */
export declare class SandboxCenterRequestTimeoutError extends Error {
    readonly command: string;
    readonly timeoutMs: number;
    constructor(command: string, timeoutMs: number);
}
/** 判断错误是否为本机 IPC 请求超时（兼容仅有超时文案的旧错误对象）。 */
export declare function isSandboxCenterRequestTimeoutError(error: unknown): boolean;
export interface SandboxCenterFileRule {
    ruleRef?: string;
    path: string;
    action: string;
    comment?: string;
    isDirectory: boolean;
}
export interface SandboxCenterNetworkRule {
    ruleRef?: string;
    endpoint: string;
    action: string;
    comment?: string;
}
export interface SandboxCenterMachRule {
    name: string;
    action: string;
    comment?: string;
}
export interface SandboxCenterCmdRule {
    ruleRef?: string;
    cmd: string;
    args: string[];
    action: string;
    comment?: string;
}
export interface SandboxCenterAddFileRulesRequest {
    rules: SandboxCenterFileRule[];
    category?: RuleCategory;
}
export interface SandboxCenterRemoveFileRulesRequest {
    paths: string[];
    category?: RuleCategory;
}
export interface SandboxCenterSetFileRulesRequest {
    rules: SandboxCenterFileRule[];
    category?: RuleCategory;
}
export interface SandboxCenterSetNetworkRulesRequest {
    rules: SandboxCenterNetworkRule[];
    category?: RuleCategory;
}
export interface SandboxCenterAddNetworkRulesRequest {
    rules: SandboxCenterNetworkRule[];
    category?: RuleCategory;
}
export interface SandboxCenterRemoveNetworkRulesRequest {
    endpoints: string[];
    category?: RuleCategory;
}
export interface SandboxCenterAddMachRulesRequest {
    rules: SandboxCenterMachRule[];
    category?: RuleCategory;
}
export interface SandboxCenterRemoveMachRulesRequest {
    names: string[];
    category?: RuleCategory;
}
export interface SandboxCenterSetMachRulesRequest {
    rules: SandboxCenterMachRule[];
    category?: RuleCategory;
}
export interface SandboxCenterAddCmdRulesRequest {
    rules: SandboxCenterCmdRule[];
    category?: RuleCategory;
}
export interface SandboxCenterRemoveCmdRulesRequest {
    cmds: string[];
    category?: RuleCategory;
}
export interface SandboxCenterSetCmdRulesRequest {
    rules: SandboxCenterCmdRule[];
    category?: RuleCategory;
}
export interface SandboxCenterAddForbiddenProgramRequest {
    program: string;
    category?: RuleCategory;
}
export interface SandboxCenterRemoveForbiddenProgramRequest {
    programs: string[];
    category?: RuleCategory;
}
export interface SandboxCenterSetForbiddenProgramsRequest {
    rules: Array<{
        program: string;
        comment?: string;
    }>;
    category?: RuleCategory;
}
export interface SandboxCenterGetRulesResponse {
    forbiddenProgramRules: Array<{
        program: string;
        comment?: string;
        category?: string;
    }>;
}
export interface SandboxCenterClient {
    request<T>(command: SandboxCenterCommand, data: object, options?: SandboxCenterRequestOptions): Promise<T>;
    close(): void;
    getConnectionGeneration?(): number;
    isConnected?(): boolean;
    /**
     * 订阅重连事件:每次成功建立**新连接**(此前无活连接——首连或断线重连)后触发。
     * 返回取消订阅函数。
     *
     * 用途(#126618 规则空窗修复):center 重启(crash/升级/机器重启)后其内存态全部
     * 丢失(运行时规则、会话授权),client 若只重连不重推,到下一轮全量下发前所有
     * 判定都会 RuleMissing → fail-closed Ask(误弹确认框)。订阅方(如
     * SandboxRuleSyncService)应在回调里立即重推全量规则。回调异常静默吞掉。
     */
    onReconnect?(listener: () => void): () => void;
}
export type SandboxCenterStartMode = 'connect-only' | 'spawn-if-missing';
export interface SandboxCenterClientOptions {
    /** Only the management connection consumes notifications. */
    onDataChanged?(event: SyncDataChanged): void;
    onDisconnect?(): void;
    clientRole?: string;
    startMode?: SandboxCenterStartMode | (() => SandboxCenterStartMode);
    /**
     * 【#158035 语义收窄】connect-only 场景的显式 connect 等待预算：传入时，
     * 连接失败改为「在预算内 100ms 轮询等待 bind」，预算耗尽抛 connection
     * timed out（供 isSandboxCenterConnectTimeoutError 判定），供 fresh-spawn
     * 场景（如 agent-harness prepare 刚 spawnSandboxCenter、管道未 bind）等待
     * 孩子出生；不传时快速失败（毫秒级，本次优化的主体语义不变）。
     * （历史：#155665 曾有默认预算，#158035 起仅剩显式传入这一条生效路径。）
     */
    connectBudgetMs?: number;
    resolveRuntimeContext(options?: SandboxCenterRequestOptions): SandboxCenterRuntimeContext | Promise<SandboxCenterRuntimeContext>;
}
type SandboxCenterClientBaseOptions = Omit<SandboxCenterClientOptions, 'resolveRuntimeContext'> & {
    resolveRuntimeContext?: SandboxCenterClientOptions['resolveRuntimeContext'];
};
/** 纪元 IPC 地址环境变量名:拉起方(Desktop/standalone agent-cli)构造后注入,
 *  经 spawn env 继承透传进程树内所有 center client(agent-cli/sandbox-cli)。 */
export declare const SANDBOX_CENTER_IPC_ADDRESS_ENV = "SANDBOX_CENTER_IPC_ADDRESS";
/** A host-owned center uses connect-only; standalone Agent CLI keeps its existing lazy spawn default. */
export declare const SANDBOX_CENTER_START_MODE_ENV = "CODEBUDDY_SANDBOX_CENTER_START_MODE";
/**
 * 连接超时类失败判定(#155665):center 仍在启动中(spawn 后 bind 未完成)。
 * 调用方(如 agent-harness 的 prepare)应**保留刚拉起的进程**供下一次尝试
 * 复用,而不是杀掉重拉——否则每次都从冷启动重来,形成确定性失败循环。
 *
 * ⚠️ 文案镜像契约(文件头):本函数的每条匹配串必须与 connectWithStart /
 * failFast 实际抛出的文案同步维护——#158035 快速失败路径新增了
 * `pipe not ready (connect-only, no retry)`,它与旧超时文案同属「bind 未完成」
 * 语义,漏掉会把 fresh-spawn 场景的暂时性失败误判为坏进程而杀掉重拉。
 */
export declare function isSandboxCenterConnectTimeoutError(error: unknown): boolean;
/**
 * 判断错误是否属于 sandbox-center 基础设施不可用（建连/请求超时、断连、管道未就绪、协议坏包）。
 * 递归检查 `cause`，显式排除业务拒绝（SandboxCenterResponseError）、请求取消（aborted）
 * 以及普通本地文件/锁操作异常（如 mkdir ENOENT、锁竞争超时）。
 */
export declare function isSandboxCenterUnavailableError(error: unknown): boolean;
/**
 * 回退派生(FNV-1a 64-bit 哈希 appHome → 完整平台路径)——与 sandbox-center 侧
 * `cipher::ipc_address` 逐字节对齐(未注入 env 的 e2e/dev 场景两侧行为一致)。
 */
export declare function resolveSandboxCenterSocketPath(appHome: string, platform?: NodeJS.Platform): string;
/**
 * 派生 macOS Broker 数据面 socket。Broker 只在 macOS 启用，其他平台不返回地址。
 * Center 的逻辑名和实际 Unix socket 路径均由同一 appHome FNV-1a 后缀派生。
 */
export declare function resolveSandboxBrokerSocketPath(appHome: string, platform?: NodeJS.Platform): string | undefined;
/**
 * **纪元地址唯一构造函数**(按拉起方主进程 pid 派生):`<回退地址逻辑段>_<launcherPid>`。
 *
 * 纪元地址模型(2026-09):新主进程 = 新地址 = 新纪元——center 的 IPC 地址与纪元锁
 * 都以该地址为键,crash 残留旧 center(持旧地址锁)不再阻塞新实例;同 uid 跨纪元的
 * 存储单写者由 center 侧数据锁(security/&lt;uid&gt;/data.lock)守卫。
 *
 * **调用权规则**:只有「即将 spawn center 的拉起方」允许调用本函数并写
 * `SANDBOX_CENTER_IPC_ADDRESS` env;树内其余 client 一律经
 * {@link consumeEpochCenterAddress} 消费(env 优先,缺失回退旧派生)。
 * 双入口:Desktop 主进程(workbuddy-desktop)与 standalone agent-cli
 * (startMode='spawn-if-missing' 且 env 未注入时,以自身 pid 兜底构造)。
 */
export declare function buildEpochCenterAddress(appHome: string, launcherPid: number, platform?: NodeJS.Platform): string;
/**
 * 消费纪元地址(树内 client 统一入口):env 已注入 → 忠实返回(不再派生,防双算法漂移);
 * env 缺失/空白 → 回退 {@link resolveSandboxCenterSocketPath}(e2e/dev 兼容)。
 *
 * standalone agent-cli 的 spawn-if-missing 入口额外允许 `deriveIfMissing`:
 * env 缺失且自己是拉起方时,以自身 pid 构造纪元地址并写回 env(供随后 spawn 的
 * center 与更深的子进程继承)。Desktop 拓扑恒 connect-only,不走该分支。
 *
 * 写回地址的同时把启动模式钉为 spawn-if-missing(未显式钉死时):「env 已有地址」
 * 会被 agent-cli 判为上游拉起方存在而改走 connect-only——不钉的话本进程会被自己
 * 刚写的地址误判,从不拉起 center(#140433);standalone 子树(cbc daemon 派生的
 * job worker)继承同一地址与模式,center 缺失时按同一纪元地址补拉,不会各起一个。
 */
export declare function consumeEpochCenterAddress(appHome: string, options?: {
    deriveIfMissing?: boolean;
    platform?: NodeJS.Platform;
}): string;
/** Start a center with the same configuration used by the lazy CLI client.
 * The caller owns the returned child and may shut it down through IPC.
 * The address is passed in both config and env so all clients in its process tree
 * use the same epoch. UID stays in the child env and never appears in argv.
 */
export declare function spawnSandboxCenter(runtime: SandboxCenterRuntimeContext): Promise<ChildProcess>;
export declare function createSandboxCenterClient(options: SandboxCenterClientOptions): SandboxCenterClient;
/** 查询并缓存当前 Center 连接代的只读能力。 */
export declare function getSandboxCenterCapabilities(client: SandboxCenterClient, options?: SandboxCenterRequestOptions, scope?: GetCenterCapabilitiesRequest): Promise<GetCenterCapabilitiesResponse>;
/** 兼容探测单项能力；旧 Center 查询失败时在当前连接代缓存为不支持。 */
export declare function supportsSandboxCenterFeature(client: SandboxCenterClient, feature: string): Promise<boolean>;
export declare class SandboxCenterClientBase implements SandboxCenterClient {
    private readonly options;
    private socket;
    private connectingSocket;
    private connectedRuntimeKey;
    private connectPromise;
    private connectPromiseGeneration;
    private connectWaiters;
    private connectionGeneration;
    /** 后台拉起去重（spawn-if-missing）：in-flight 窗口内不再重复 spawn。
     * center 冷启动期间每个失败请求都会走到这里，无去重 = N 个请求 N 个
     * 秒退子进程（单实例锁 exit 0，无堆积但纯浪费）。窗口 = 一次完整 spawn
     * 尝试（access+spawn+秒退探测），取秒退探测窗口的 2 倍。 */
    private backgroundSpawnUntil;
    private decoder;
    private lineBuffer;
    private messageSequence;
    private readonly pendingRequests;
    /** 重连监听器(onReconnect 订阅)。 */
    private readonly reconnectListeners;
    constructor(options?: SandboxCenterClientBaseOptions);
    getConnectionGeneration(): number;
    isConnected(): boolean;
    onReconnect(listener: () => void): () => void;
    /** 通知所有重连监听器(边沿触发:新连接建立成功)。异常静默。 */
    private notifyReconnect;
    request<T>(command: SandboxCenterCommand, data: object, requestOptions?: SandboxCenterRequestOptions): Promise<T>;
    close(): void;
    protected spawnCenter(runtime: SandboxCenterRuntimeContext): Promise<void>;
    protected resolveRuntimeContext(requestOptions?: SandboxCenterRequestOptions): SandboxCenterRuntimeContext | Promise<SandboxCenterRuntimeContext>;
    private ensureConnected;
    private connectWithStart;
    private waitForConnection;
    private cancelConnectionWhenUnused;
    private openSocket;
    private handleData;
    private handleResponse;
    private handleDisconnect;
    private isCurrentConnection;
    private finishPending;
    private rejectAllPending;
    private withClientMetadata;
    private nextMessageId;
    private isRetryableConnectionError;
}
