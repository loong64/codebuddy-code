import { type FilePolicyRule, resolveConfiguredFileRules } from '../../common/file-policy.js';
import { type HttpInterceptPolicyConfig } from '../../common/http-policy.js';
import type { SecurityCenterOrderedRulesConfig } from '../../common/rule-config.js';
import { type SandboxCenterClient } from '../center/sandbox-center-client.js';
import { type WindowsIsolationBackend } from '../center/sandbox-center-rules-client.js';
import { type FileDirectoryApproval, type FileSessionApproval } from '../file-policy.js';
export type { WindowsIsolationBackend } from '../center/sandbox-center-rules-client.js';
export type MacOSUnlinkPolicy = 'allow' | 'ask' | 'deny';
/**
 * strict: configured rules; the generated fallback allows writes.
 * workspace-write: strict, except the generated fallback asks for writes, so only the explicitly
 * allowed directories (workspace, temp, caches) are writable without approval.
 * relaxed: full access.
 */
export type SandboxRuleProfile = 'strict' | 'workspace-write' | 'relaxed';
export interface SandboxRuleSyncConfig {
    network?: {
        httpIntercept?: HttpInterceptPolicyConfig;
        networkStrictMode?: boolean;
    };
    /** Windows 原生隔离（高级拦截）进程级开关（genie/genie#116558），对齐 settings 侧字段名。 */
    advancedInterceptionEnabled?: boolean;
    /** 删除保护（删除前移入回收站/废纸篓）开关（genie/genie#176279），对齐 settings 侧字段名（缺省 true）。 */
    safeDeleteRuntimeEnabled?: boolean;
    filesystem?: Parameters<typeof resolveConfiguredFileRules>[1];
    fileRules?: FilePolicyRule[];
    orderedRules?: SecurityCenterOrderedRulesConfig;
    programBlacklist?: string[];
    extraAllowWrite?: string[];
    macosUnlinkPolicy?: MacOSUnlinkPolicy;
}
export interface SandboxRuleSyncScope {
    workspacePath: string;
    modifyBackupEnabled: boolean;
    productRules?: readonly FilePolicyRule[];
    /**
     * Managed runtime directories sandboxed commands may read, derived when the
     * turn starts or the configuration refreshes. A repush or a rebuild after an
     * approval reuses them.
     */
    managedRuntimeDirectories?: readonly string[];
}
export interface SandboxSessionRuleSnapshot<Context> {
    readonly context?: Context;
    readonly scope?: Readonly<SandboxRuleSyncScope>;
    readonly orderedFileRules?: readonly SecurityCenterOrderedRulesConfig['file']['rules'][number][];
}
export interface AddFileRuleItem {
    ruleRef?: string;
    path: string;
    action: string;
    category?: string;
    comment?: string;
    isDirectory?: boolean;
}
export interface AddNetworkRuleItem {
    ruleRef?: string;
    endpoint: string;
    action: string;
    category?: string;
}
export declare class FileDirectoryApprovalError extends Error {
    readonly allowOnce: boolean;
    constructor(message: string, allowOnce: boolean);
}
export type SandboxRuleSyncStatus = 'applied' | 'deferred' | 'failed';
export interface SandboxRuleSyncResult {
    status: 'applied' | 'deferred';
}
/** path 为本次询问的真实目标；授权范围为具体 file 或宿主推导出的 directory。 */
export type SandboxFileDirectoryApprovalRequest = FileSessionApproval & {
    path: string;
};
export interface SandboxRuleSyncService<Context = unknown> {
    /**
     * Turn 开始时同步所有必要的沙箱规则。
     * 由 interceptor 每轮调用一次，作为 Turn 级规则同步的统一入口。
     */
    syncRulesOnTurnStart(sessionId: string, context?: Context, scope?: SandboxRuleSyncScope): Promise<SandboxRuleSyncResult>;
    /** 刷新持久规则，保留 Turn 临时规则；仅权限重复下发启用 skipUnchangedContext。 */
    syncRulesOnConfigRefresh(sessionId: string, context?: Context, scope?: SandboxRuleSyncScope, skipUnchangedContext?: boolean): Promise<SandboxRuleSyncResult>;
    getSessionRuleSnapshot(sessionId: string): SandboxSessionRuleSnapshot<Context> | undefined;
    /**
     * Profile of the rules the session's Center table holds: that of the last full sync, while it
     * stands. Undefined before the first one, while a sync is in flight or after one failed.
     */
    getAppliedRuleProfile(sessionId: string): SandboxRuleProfile | undefined;
    getFilePolicyGeneration(sessionId: string): number;
    supportsFileDirectoryApproval(sessionId: string): boolean;
    hasFileDirectoryApprovals(sessionId: string): boolean;
    /** 新 worker 在首次规则同步前合并宿主保存的已确认目录批准。 */
    restoreCommittedFileApprovals(sessionId: string, approvals: readonly FileDirectoryApproval[]): void;
    onFileApprovalCommitted(listener: (approval: FileDirectoryApproval & {
        sessionId: string;
    }) => void): () => void;
    /**
     * 登记本会话文件/目录批准并重建文件规则；复核目标已被放行后才返回。
     * 失败时撤回本次登记并恢复原规则。
     */
    grantFileApproval(sessionId: string, request: SandboxFileDirectoryApprovalRequest | readonly SandboxFileDirectoryApprovalRequest[], expectedGeneration: number): Promise<{
        registered: boolean;
    }>;
    /**
     * 目录授权回滚失败后，原生端可能残留允许规则：执行受保护操作前重新全量下发，
     * 恢复失败则抛错，调用方必须拒绝执行。其他同步失败不影响。
     */
    ensureFileApprovalRulesSettled(sessionId: string): Promise<void>;
    /**
     * 确保**当前代际**的规则已经落到 Center，供裁决前调用（#157297）。
     *
     * 背景：`OpenSession` 成功只代表进程可用，规则由 `onSessionReady` 回调
     * fire-and-forget 下发。窗口内的 `decide_file` 会拿到 `RuleMissing` 的 Ask，
     * 把 fullAccess 会话误送进审批并卡住主会话（#157297 现场晚 576ms）。
     *
     * 语义：
     * - 已 applied → 立即返回，不发任何 RPC（稳态零成本）；
     * - 未 applied → **自己发起**一次同步（不依赖回调是否已跑到），并发的调用方
     *   加入同一次，不会重复下发；
     * - 同一代际内被取代（`deferred`）→ 有界重试；
     * - 无 Center / 配置读不到等同步失败 → 抛出，由调用方按既有 fail-open 处理。
     *
     * 抛出不代表要新增拒绝口径：调用方（guard/shell）的现有 catch 会退回
     * `center:unavailable` 的既有语义。
     */
    ensureSessionRulesApplied(sessionId: string): Promise<void>;
    /**
     * 订阅 center 重连事件以重推全量规则(可选能力,#126618 规则空窗修复)。
     * 幂等;由首个消费者(interceptor PostConstruct)调用一次。
     */
    subscribeCenterReconnect?(): void;
    /**
     * 安全中心文件白名单路径的通用 `~/...` 展开，不继承 sandbox manager 的产品
     * 目录特殊规则。供 SandboxShellService.applyRulesDelta 在下发增量时复用。
     */
    expandSecurityCenterPath(p: string): string;
    /**
     * 记录一次「会话级放行」的明文 HTTP host（用户在 HTTP 拦截弹窗选了「本次会话放行」）。
     *
     * 本地保存 host；下发规则时合并所有活跃 session 的 host，保持现有全局规则语义。
     */
    addSessionAllowHttpHost(sessionId: string, host: string): Promise<void>;
    /** Replace this runtime's host projection before the turn's full rule sync. */
    restoreSessionAllowHttpHosts(sessionId: string, hosts: readonly string[]): void;
    /**
     * 会话释放：摘除重连快照与代际记账，再删除本地授权并重建 Center
     * 有效规则。`/clear` 只撤 HTTP grant 时使用 {@link revokeSessionHttpGrants}，
     * 不能走本方法。
     */
    clearSessionAllowHttpHosts(sessionId: string): Promise<void>;
    /**
     * 只撤销会话的 HTTP host grant 并重推 HTTP 表；文件规则代际与重连快照
     * 保持不变，供 `/clear` 这类不结束会话的操作使用。
     */
    revokeSessionHttpGrants(sessionId: string): Promise<void>;
    /**
     * SessionManager.releaseInMemory 的同步收口；本地立即清理，后台重建规则，
     * 同步失败由后续 turn/config 同步重试，不阻塞会话销毁。
     */
    releaseSessionHttpIntercept(sessionId: string): void;
    /**
     * 用最新 settings config 重算基础 HttpInterceptRule[] 并全量下发
     * `SetHttpIntercept`，包含全部活跃会话的本地授权。
     *
     * relaxed 下直接下发空 rules（fail-open），不施加 HTTP 拦截。
     */
    syncHttpIntercept(sessionId: string): Promise<void>;
    /**
     * 实时同步网络严格模式开关（genie/genie#122764）。
     *
     * 供 `SandboxShellService.applyRulesDelta` 在收到 `networkStrictMode` 增量时调用，
     * 让开关即时生效——不等下一个 turn 的 `syncRulesOnTurnStart` 全量下发。
     *
     * 与 `syncHttpIntercept` 的差别：裸布尔、无宽松策略特例、无「读内存集合重算」。
     * 仅 macOS 下发（非 darwin 直接 no-op）。
     */
    syncNetworkStrictMode(sessionId: string, enabled: boolean): Promise<void>;
    /**
     * 实时同步高级拦截开关（genie/genie#116558，Windows 原生隔离）。
     *
     * 供 `SandboxShellService.applyRulesDelta` 在收到 `advancedInterception` 增量时
     * 调用。与 `syncNetworkStrictMode` 同构：裸布尔、进程级、仅 Windows 下发。
     */
    syncAdvancedInterception(sessionId: string, enabled: boolean): Promise<void>;
    /**
     * 实时同步删除保护开关（genie/genie#176279，macOS 注入删除接入废纸篓）。
     *
     * 供 `SandboxShellService.applyRulesDelta` 在收到 `recyclebinEnabled` 增量时
     * 调用。裸布尔，Windows 与 macOS 下发，Linux 保持原行为。
     */
    syncRecyclebinEnabled(sessionId: string, enabled: boolean): Promise<void>;
    /**
     * 读取 Center 最近回显的 Windows 原生隔离实际后端（非 Windows、未同步、
     * 老版本 Center 省略或 Center 重连未重新下发时返回 undefined）。
     */
    getWindowsIsolationBackend?(): WindowsIsolationBackend | undefined;
    /**
     * 当前 Center 连接代际下，是否已完成过一次 `advancedInterception=true` 的
     * `SetRulesConfig` 同步（用于 Windows 冷启动首轮仅同步等待一次，后续零阻塞）。
     */
    hasResolvedWindowsIsolationBackendForStrictMode?(): boolean;
    /** 清空 Windows 隔离后端缓存（供关闭高级拦截 / 沙箱禁用 / 预检降级时同步失效旧 'psec' 状态）。 */
    clearWindowsIsolationBackendCache?(): void;
}
export declare abstract class SandboxRuleSyncEngine<Context = unknown> implements SandboxRuleSyncService<Context> {
    private readonly sessionSyncQueues;
    private readonly sessionSyncStates;
    private readonly sessionSyncGenerations;
    private readonly sessionLifecycleGenerations;
    /**
     * 「规则对当前代际已生效」的保证器（#157297），键 = `${sessionId}:${generation}`。
     *
     * 与 {@link sessionSyncQueues} 的区别：队列只保证**已经排队**的同步串行，
     * 它回答不了「现在到底有没有一份同步在飞」。裁决前需要的是后者——若回调
     * 还没跑到，就必须自己发起一次。这一层是 single-flight 的唯一入口：
     * 登记先于任何 await，因此后到者一定能 join，不需要靠等待窗口去猜。
     *
     * **只登记 turn-start**（本轮首次全量下发）：config-refresh 携带调用方自己的
     * 快照，若也登记，后到者会拿到先到者的 Promise、丢掉新快照（#126618 的
     * Center 重连补推、applyRulesDelta 的增量都会这样被静默吞掉）。
     */
    private readonly turnStartInFlight;
    /** 复核期间的暂存批准；原生会话换代时丢弃。 */
    private readonly sessionFileApprovals;
    /** 已经通过 Center 复核的批准；原生会话换代后重新编入规则。 */
    private readonly committedFileApprovals;
    /** Windows 原生隔离实际后端缓存（由 SetRulesConfig 回显更新，按 Center 连接代际校验新鲜度）。 */
    private windowsIsolationCache?;
    /** 单调序号：清缓存或发起新写入前递增，阻止在飞旧回包覆盖更新后的状态。 */
    private windowsIsolationCacheSeq;
    /** 进程级 advancedInterception 同步串行队列：避免跨会话/delta 并发交错导致缓存与 Center 实际状态相悖。 */
    private advancedInterceptionOperation?;
    private readonly fileApprovalCommittedListeners;
    /** 目录授权回滚失败、原生端可能残留允许规则的会话 → 当时的规则代际。 */
    private readonly unsettledFileApprovalSessions;
    private nextFilePolicyGeneration;
    /**
     * 已经成功 applied 过的 `sessionId:generation` 组合。
     *
     * 用途只有一个：区分「该代际首次同步」与「同代际补同步」——前者要走 turn-start
     * 清掉上一代残留的临时规则，后者只能走 config-refresh 以免抹掉本轮授权。
     * 不能拿 `lastSyncedSessions` 判断：换代的会话仍留着上一代快照。
     */
    private readonly appliedRuleGenerations;
    /**
     * 同步队列操作的执行上下文（sessionId）。
     *
     * 必须是 AsyncLocalStorage 而不是实例字段：队列里的 pending 调用方与引擎的事件
     * 回调跑在同一事件循环（例如 interceptor 在 onSessionReady 回调里发起同步，
     * 别的会话的工具随后在回调外调用本原语），用字段标记会把外部调用误判成自等待。
     */
    private readonly syncQueueScope;
    /**
     * 规则生效等待的重试次数（含首次）。`deferred` 表示同步途中被换代取代，
     * 重取新代际再试一次；有界，避免检查点挂死。
     */
    private static readonly RULES_APPLY_ATTEMPTS;
    protected abstract readonly logger: {
        info?(message: string): void;
        warn?(message: string): void;
    };
    protected abstract readRuleConfiguration(): Promise<SandboxRuleSyncConfig | undefined>;
    protected abstract getRuleContext(): Context | undefined;
    protected abstract readonly lifecycle?: {
        getReadyGeneration(): number;
    };
    protected abstract readonly sandboxCenterClient?: SandboxCenterClient;
    protected abstract readonly httpInterceptDefaults: HttpInterceptPolicyConfig;
    protected abstract resolveRuleProfile(context?: Context): SandboxRuleProfile;
    protected autoApproveUserCommandAsks(_context?: Context): boolean;
    /** 宿主提供基础文件策略；目录授权的合并、复核和回滚仍由本引擎独占。 */
    protected abstract buildBaseFileRules(config: SandboxRuleSyncConfig, ruleProfile: SandboxRuleProfile, scope?: Readonly<SandboxRuleSyncScope>): FilePolicyRule[];
    /**
     * 会话之外的维护工作在此执行：center 重连后的重推、会话释放后的 HTTP 规则重建。
     * 宿主可按该会话最近一次同步时的上下文运行它（如 agent-cli 的查询 Product）；默认原样执行。
     */
    protected runSessionMaintenance<T>(_sessionId: string, run: () => T): T;
    private readonly httpSessionGrants;
    private httpRuleProfile?;
    /** 全量规则下发串行执行，避免旧快照覆盖新授权。 */
    private httpGrantOperation?;
    /**
     * 最近一次**成功全量下发**规则的会话快照(sessionId → 下发时的 context)。
     *
     * 消费:center 重连时({@link subscribeCenterReconnect})的重推——center 重启后
     * 内存规则全空(RuleMissing 空窗,#126618),对本快照里的每个会话按当时的
     * context 重推全量规则,填上「重连到下一轮 turn-start」之间的空窗。
     *
     * 生命周期:syncRules 成功即记录/覆盖;会话释放(releaseSessionHttpIntercept /
     * clearSessionAllowHttpHosts)同步摘除——已结束的会话不再参与每次重连的全量
     * 重推(七轮 CR:不清则活跃会话越多,每次闪断重连都向 center 送一堆无人
     * 消费的规则)。
     */
    protected readonly lastSyncedSessions: Map<string, SandboxSessionRuleSnapshot<Context>>;
    /**
     * 订阅 center client 的重连事件(幂等,重复调用只订阅一次)。
     *
     * 由模块装配处调用(agent 容器就绪后);client 可选注入,缺失(纯 CLI 无 center)
     * 时不订阅。重连回调对 {@link lastSyncedSessions} 里每个会话按当时的
     * context 重推**全局规则**({@link syncRulesOnConfigRefresh} 路径,
     * 不清 auto_grant/temp)——fire-and-forget:失败仅留痕(重连瞬间的 center
     * 可能仍在初始化,下一次 turn-start 的全量下发是兜底,重推只是把空窗收窄)。
     *
     * 不走 {@link syncRulesOnTurnStart}(七轮 CR):onReconnect 区分不了 center
     * 真重启与 socket 闪断。闪断时 center 内存里本轮的临时放行(auto_grant/temp)
     * 还在,turn-start 路径会先清空它们再写 global——对话中途的确认弹窗会
     * 重新弹一遍。重连要补的只有全局规则;center 真重启后临时授权本来就要等
     * 下一轮 turn-start 重建,不靠重推。
     */
    subscribeCenterReconnect(): void;
    /** center 重连订阅的取消句柄(subscribeCenterReconnect 幂等用)。 */
    private centerReconnectUnsubscribe;
    private enqueueHttpGrantOperation;
    addSessionAllowHttpHost(sessionId: string, host: string): Promise<void>;
    restoreSessionAllowHttpHosts(sessionId: string, hosts: readonly string[]): void;
    clearSessionAllowHttpHosts(sessionId: string): Promise<void>;
    revokeSessionHttpGrants(sessionId: string): Promise<void>;
    /**
     * 会话结束后丢掉「代际已 applied」的记账，避免长跑进程里无限增长。
     *
     * 只在会话释放时摘除：会话仍在跑时这份记账是 `ensureSessionRulesApplied`
     * 判断「该代际是否已下发过」的依据，中途清掉会让补同步退化成 turn-start，
     * 把本轮用户确认的临时授权清空。
     */
    private forgetAppliedRuleGenerations;
    releaseSessionHttpIntercept(sessionId: string): void;
    private syncHttpInterceptNow;
    syncHttpIntercept(sessionId: string): Promise<void>;
    /**
     * 实时同步网络严格模式开关（delta 路径，genie/genie#122764）。
     *
     * 供 `SandboxShellService.applyRulesDelta` 在收到 `networkStrictMode` 增量时调用。
     *
     * **直接消费 delta 里的布尔值，不重读 settings.json**。`delta` 就是本次配置
     * 变更的权威内容（由宿主在落盘后广播），而重读会引入两条错误路径：
     * - `loadConfig()` 失败时回落到 `DEFAULT_SANDBOX_CONFIG`（不含该字段）→ 读成
     *   `false`，用户刚打开的总闸被静默写回关闭；
     * - 读盘有 TTL 缓存，即使 `clearCache` 也存在与广播的时序竞争。
     * 用户点开 = 期望开启，任何读盘不确定性都不该把它变成关闭。
     *
     * 平台门控与 IPC 失败口径见 {@link setNetworkStrictMode}。
     */
    syncNetworkStrictMode(sessionId: string, enabled: boolean): Promise<void>;
    /** 供 `SandboxShellService.applyRulesDelta` 在收到 `advancedInterception` 增量时调用。 */
    syncAdvancedInterception(sessionId: string, enabled: boolean): Promise<void>;
    getWindowsIsolationBackend(): WindowsIsolationBackend | undefined;
    hasResolvedWindowsIsolationBackendForStrictMode(): boolean;
    private enqueueAdvancedInterceptionOperation;
    clearWindowsIsolationBackendCache(): void;
    private invalidateStaleWindowsIsolationBackend;
    private recordWindowsIsolationBackend;
    /** 供 `SandboxShellService.applyRulesDelta` 在收到 `recyclebinEnabled` 增量时调用。 */
    syncRecyclebinEnabled(sessionId: string, enabled: boolean): Promise<void>;
    protected resolveRecyclebinEnabled(config: SandboxRuleSyncConfig): boolean;
    syncRulesOnTurnStart(sessionId: string, context?: Context, scope?: SandboxRuleSyncScope): Promise<SandboxRuleSyncResult>;
    syncRulesOnConfigRefresh(sessionId: string, context?: Context, scope?: SandboxRuleSyncScope, skipUnchangedContext?: boolean): Promise<SandboxRuleSyncResult>;
    getSessionRuleSnapshot(sessionId: string): SandboxSessionRuleSnapshot<Context> | undefined;
    getAppliedRuleProfile(sessionId: string): SandboxRuleProfile | undefined;
    private captureSessionRuleSnapshot;
    getFilePolicySyncStatus(sessionId: string): SandboxRuleSyncStatus;
    getFilePolicyGeneration(sessionId: string): number;
    supportsFileDirectoryApproval(sessionId: string): boolean;
    hasFileDirectoryApprovals(sessionId: string): boolean;
    restoreCommittedFileApprovals(sessionId: string, approvals: readonly FileDirectoryApproval[]): void;
    onFileApprovalCommitted(listener: (approval: FileDirectoryApproval & {
        sessionId: string;
    }) => void): () => void;
    grantFileApproval(sessionId: string, request: SandboxFileDirectoryApprovalRequest | readonly SandboxFileDirectoryApprovalRequest[], expectedGeneration: number): Promise<{
        registered: boolean;
    }>;
    ensureFileApprovalRulesSettled(sessionId: string): Promise<void>;
    ensureSessionRulesApplied(sessionId: string): Promise<void>;
    /**
     * 补齐当前代际的规则，并且只合并**同一次全量下发**。
     *
     * - 已有 turn-start 在飞（典型：interceptor 的 onSessionReady 回调刚发起）
     *   → 直接汇入。裁决点与回调抢的是同一轮，重复下发没有意义。
     * - 该代际已 applied 过 → 走 config-refresh 补一次（不清本轮 temp/auto_grant，
     *   否则会把用户刚确认的目录授权抹掉）。
     * - 否则自己发起 turn-start（清上一代残留），并登记在飞句柄供其它裁决点汇入。
     *
     * 合并边界仅限「本轮首次全量下发」：config-refresh 带调用方自己的快照，
     * 不能被任何调用方当成已完成而丢掉。
     */
    private applySessionRulesOnce;
    /** 目录授权及回滚只同步文件规则，不依赖其他类型的规则同步。 */
    private syncFileRules;
    /**
     * 每次调用都走队列真正执行一遍——**不做跨调用合并**。
     *
     * 早期版本把「同 sessionId:generation」的调用合并成一次下发，是错的：turn-start
     * （清 auto_grant/temp、用本次快照）与 config-refresh（不清、用调用方自己的
     * 快照）语义不同，合并会让后到者的新快照被静默丢弃——安全中心增量
     * applyRulesDelta、center 重连补推（#126618）都走后者，撞上在飞的 turn-start
     * 就丢掉更新，状态却仍是 applied，这一轮不会再补，RuleMissing 从另一侧回来。
     *
     * 需要合并的只有「同一轮首次全量下发」：{@link turnStartInFlight} 单独登记，
     * 供裁决点与 onSessionReady 回调汇入。
     */
    private runSessionSync;
    /** 调用方必须已处于该会话的同步队列内。 */
    private applySessionSync;
    private withSessionSyncQueue;
    private syncRules;
    /**
     *宽松策略下只下发有序规则里的 allow，不下发 deny/ask。
     *
     *宽松策略放开了全部网络规则，但恶意网站库不随之关闭，而 sandbox-cli 的
     * 网络裁决只有第一层 `allowed_*` 能跳过威胁库查询。不下发白名单会让“请用户
     * 把域名加入白名单”这个唯一放行出口在宽松策略下变成死路，也与 WebFetch
     * （命中白名单即跳过威胁库）行为不一致。
     */
    private buildFullAccessNetworkRules;
    /**
     * 安全中心有序规则中的 allow 规则。始终最后追加，供 relaxed 保留
     * 恶意域名库误报的显式放行入口。
     *
     * 三平台一视同仁。此前 Linux 被单独跳过，前提是 `decide_enable_proxy` 在 Linux 恒为
     * false、规则下发了也没人执行，只会白付一层 `--unshare-net`。sandbox-cli 5.4.0-beta.17
     * 起 Linux executor 改用 `needs_domain_layer_proxy`（有网络规则或有威胁库即挂
     * LocalProxy）自行决策，规则会被真正执行，该前提不再成立。
     */
    private buildWhitelistNetworkRules;
    private buildNetworkRules;
    private syncCenterRules;
    private setGlobalFileRules;
    /**
     * 全量下发明文 HTTP 拦截规则表（`SetHttpIntercept` 是全量替换协议）。
     *
     * `rules` 由 {@link buildHttpInterceptRules} 按三态配置 + allow 网络规则翻译而来。
     * 空 `rules` → Center fail-open（放行所有
     * 明文 HTTP），用于宽松策略或全 allow 场景。
     *
     * httpIntercept 是进程级全局状态（非 per-session），relaxed 下
     * 必须下发空 rules——否则 Center 仍拦截产 http_intercept ask/deny 记录，
     * 而该模式下无审批出口，命令会被 403 拦死。
     *
     * IPC 失败与 SetFileRules/SetNetworkRules/SetCmdRules 同口径：log 后抛出，
     * 让 syncRulesOnTurnStart / applyRulesDelta 的调用方感知失败（Center 残留
     * 旧规则表时 UI/host 不应误认为更新成功）。
     */
    private setHttpIntercept;
    private setHttpInterceptNow;
    /**
     * 下发网络严格模式开关（genie/genie#122764）。
     *
     * `SetRulesConfig` 是**进程级**命令（无 session 语义，与 `SetHttpIntercept` 同级），
     * 一次写入即对本 center 进程内所有会话的新发起命令生效——已运行进程不受影响
     * （其 SBPL profile 在 spawn 时已固化）。
     *
     * 与 httpIntercept 的差别：httpIntercept 要先把三态翻译成 `HttpInterceptRuleItem[]`
     * 全量替换，本开关是裸布尔，直接透传即可（Center 侧 `networkStrictMode` 为 `Option<bool>`，
     * 缺省=不改）。
     *
     * **仅 macOS 有执行面**：非 mac 平台的 center 收到后会打 warn（配了但不消费），
     * 是刻意的 fail-visible 而非静默丢弃。平台门控收敛在本方法——两个入口
     * （turn-start 全量、delta 实时）共用同一收口，避免各自判一次漏一个。
     *
     * **不随 relaxed 关闭**：与 httpIntercept 不同（那个在宽松策略下
     * 必须下发空表，否则无审批出口会把命令 403 拦死），严格模式的语义是「逼流量进
     * 代理」——它不产生 ask 记录，也不会因无审批出口而拦死命令；反过来在 宽松策略
     * 下静默关掉它，会让「用户明确开了总闸」与「实际没开」不一致。故按配置原值下发。
     *
     * IPC 失败口径与 SetFileRules/SetHttpIntercept 一致：log 后抛出，让调用方感知
     * （Center 残留旧档位时 UI/host 不应误认为已更新）。
     */
    private setNetworkStrictMode;
    /**
     * 下发高级拦截开关（genie/genie#116558，Windows 原生隔离）。
     *
     * 与 setNetworkStrictMode 同构：进程级裸布尔、经 SetRulesConfig 下发、
     * center 值变化 touch revision → 下一条 fetch_profile 的 Windows 壳 JSON
     * 携带 windows_isolation.restricted_token → tsbx_sdk 走受限令牌臂。
     * 对**新建**沙箱进程生效；已运行进程的 rules 基线已固化，不受影响。
     *
     * **仅 Windows 有执行面**：非 win 平台直接跳过（不进 IPC，center 根本
     * 收不到该字段）——平台门控收敛在下发侧（本方法），与 strictMode 同口径。
     *
     * **不随 relaxed 关闭**：与 networkStrictMode 同理由——静默关掉会让
     * 「用户明确开了隔离」与「实际没开」不一致；它也不产生 ask 记录，
     * 不存在无审批出口拦死命令的问题。
     *
     * IPC 失败口径与 setNetworkStrictMode 一致：log 后抛出。
     */
    private setAdvancedInterception;
    /**
     * 下发删除保护开关，供 Windows 原生删除和 macOS Broker 共用。
     *
     * Center 侧 `recyclebinEnabled` 与备份开关 `modifyBackupEnabled` 解绑：
     * - 未下发时 Center 默认跟随备份开关（导致备份关闭时原生删除退化为物理 unlink，
     *   或备份开启但删除保护关闭时仍进废纸篓）；
     * - 显式下发后，macOS Broker 对 `deleteMode=auto` 的获准删除严格按本开关决定是否移入废纸篓。
     *
     * Windows 不再依赖 shim 直接调用回收站，必须同时同步原生 MOD_RECYCLEBIN 的开关。
     *
     * **不随 relaxed 关闭**：fullAccess 模式下开启删除保护时，存量文件删除仍应优先进废纸篓。
     */
    private setRecyclebinEnabled;
    /** httpIntercept 前置放行的域名来源：有序网络规则中的 allow 规则。 */
    private buildHttpInterceptAllowDomains;
    /**
     * 将 settings.json 中的程序黑名单整层替换到 Sandbox Center 的 session 规则层。
     * 显式限定 session category，不读取也不覆盖全局或企业规则层。程序黑名单是独立的
     * 高风险拦截能力，即使采用宽松策略也保持生效。
     */
    private syncProgramBlacklist;
    /** 安全中心文件白名单只做通用 `~/...` 展开，不继承 sandbox manager 的产品目录特殊规则。 */
    expandSecurityCenterPath(p: string): string;
    private buildTurnFileRules;
    protected isDirectoryRulePath(dirPath: string): boolean;
    private hasDirectoryGlobSuffix;
    private hasDirectoryRuleSuffix;
    protected isValidDirectory(dirPath: string): boolean;
    protected getPlatform(): NodeJS.Platform;
}
