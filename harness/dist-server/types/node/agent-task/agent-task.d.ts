import { AgentManager, type BackgroundTask, Session, SessionManager, SessionRunStateMachine, type SubagentLifecycleDescriptor, type SubagentStructuredError } from '../../vendor/cbc-core/node/index.js';
import { ProductManager } from '../../workspace/product/lib/common/index.js';
import { Logger } from '../../workspace/telemetry/lib/common/index.js';
import { Subscription } from 'rxjs';
import { type ToolMode } from '../agent/tool-mode';
import { CustomCommandRenderer } from '../command';
import { ConsoleManager } from '../console';
import { ScopedHookRegistry } from '../hooks/hook-protocol';
import { AgentScopedMcpManager } from '../mcp/mcp-protocol';
import { SettingsManager } from '../settings';
import { AgentTask, AgentTaskExecutionConfig, AgentTaskExecutionResult, type AgentTaskInvocationIdentity, AgentTaskOutputFileManager, ToolCallRecord } from './agent-task-protocol';
export declare function restoreResumedSubAgentMeta(session: Session, options: {
    mainSession: Session;
    taskId: string;
    taskName: string;
    agentName?: string;
    parentToolCallId?: string;
    toolMode?: ToolMode;
    teamContext?: AgentTaskExecutionConfig['teamContext'];
}): void;
export declare function bindSubagentInvocationIdentity(session: Session, mainSession: Session, identity?: AgentTaskInvocationIdentity): AgentTaskInvocationIdentity;
/**
 * Claude calls this provenance `flagSettings`: only definitions supplied explicitly
 * by --agents / SDK initialize / the served query's `agents` may contribute inline
 * MCP while --strict-mcp-config is active.
 */
export declare function isFlagSettingsAgentDefinition(tags: readonly string[] | undefined): boolean;
/**
 * AgentTask class - unified agent task execution engine
 * Encapsulates all agent task execution logic (both sync and async)
 * Implements AgentTask interface for lifecycle management
 */
export declare class AgentTaskImpl implements AgentTask {
    /**
     * How long to wait for an interceptor-announced retry run to actually start
     * before giving up and delivering the output we already have (#85908).
     *
     * This bounds STARTUP only — once the run is observed, we wait for it without
     * any time limit, so long-running sub-agent turns are never cut short. The
     * window exists purely so that an announced-but-never-started retry degrades
     * to the pre-fix behaviour instead of hanging the parent's Agent tool.
     */
    private static readonly RETRY_START_GRACE_MS;
    /**
     * 预判 `willRetry=true` 之后，等恢复 run "真正被派发"的上限。
     *
     * `completed` 只是 session-manager 按错误类型做的预判；恢复 run 之前还有写 incomplete
     * 错误气泡、压缩等前置步骤，它们会把"预判 → 派发"的空窗拉长到与启动宽限同量级甚至更久
     * （现场 2026-11-19：前置 addHistory 16.7s，宽限 5s，子任务被提前判死并把原始错误交付
     * 给父回合）。这一段单独计时、且明显长于 {@link RETRY_START_GRACE_MS}，因为它衡量的是
     * "恢复流程有没有被塞住"，而不是"run 起来得快不快"。
     */
    private static readonly RETRY_DISPATCH_GRACE_MS;
    /**
     * 启动/派发宽限期的步进采样间隔。
     *
     * 用分段步进替代单个壁钟 `setTimeout(..., ms)`：若事件循环被并发重活（例如另一条子代理
     * 流式排空）整段阻塞超过宽限期，恢复瞬间 libuv 会先跑 timers 再跑 poll/I/O；单发壁钟
     * 定时器会在前置 I/O 回调尚未恢复时抢先判死。按步进扣除 `min(elapsed, stepMs)`，
     * 把卡顿时间排除在有效等待预算之外，确保解除阻塞后至少留给 I/O 与微任务正常收尾的机会。
     */
    private static readonly RETRY_GRACE_TICK_MS;
    /**
     * 硬壁钟兜底上限 = 宽限期 × 该倍数，避免在持续抖动下长时间等待（5s → 15s，30s → 90s）。
     * 即使触达硬上限，若当前跳本身刚经历卡顿，仍多给一跳让 poll/I/O 把就绪回调跑完。
     */
    private static readonly RETRY_GRACE_HARD_WALL_FACTOR;
    readonly id: string;
    readonly startTime: number;
    endTime?: number;
    status: 'pending' | 'running' | 'completed' | 'failed' | 'cancelled' | 'killed';
    abortController: AbortController;
    title: string;
    description?: string;
    prompt?: string;
    agentType?: string;
    agentIsolation?: 'worktree';
    memberName?: string;
    isTeamMember?: boolean;
    isBackground?: boolean;
    isWorkflowTask?: boolean;
    retainInAgentTree?: boolean;
    teamContext?: {
        teamName: string;
        memberName: string;
        teamMembers: string[];
        color?: string;
    };
    response?: string;
    result?: string;
    error?: string;
    backgroundTask?: BackgroundTask;
    /** `error` as the canonical error the parent session reports for this child's failure. */
    structuredError?: SubagentStructuredError;
    sessionResultSubscription?: Subscription;
    toolCallHistory: ToolCallRecord[];
    tokenUsage?: {
        inputTokens: number;
        outputTokens: number;
        totalTokens: number;
        lastContextWindow?: number;
    };
    sessionId?: string;
    mainSessionId?: string;
    get teamLeadSessionId(): string | undefined;
    kill(): Promise<void>;
    cancel(): Promise<void>;
    /**
     * Stop this task's own session. A member ending must not abort the lead
     * session, even if the two controllers were ever aliased.
     */
    private abortOwnedSubSession;
    private config;
    private mainSession;
    private subAgentSession;
    private agent;
    /** setupPhase 解析出的 run 名（含 fork 语义）；setupSubAgentSession 复用，避免二次解析漂移。 */
    private resolvedRunAgentName?;
    private executionResult?;
    private invocationIdentity?;
    private subagentStatusPublication?;
    private subagentStartPublication?;
    private subagentStartedPublished;
    private pendingSubagentTerminalStatus?;
    /** A Stop that landed mid-run; its cancelled lifecycle waits for the run to settle. */
    private stopTerminalPending;
    /** The terminal lifecycle closes this invocation's child stream. */
    private subagentTerminalPublished;
    private lateChildEventLogged;
    /** Resumed without a recoverable parent Agent call; see setupSubAgentSession. */
    private unanchoredResume;
    private unpublishedChildEventLogged;
    private executing;
    private subagentInvocationAfterId?;
    private isDetached;
    private subagentStopHookFired;
    private cleanupFinished;
    private executionPromise?;
    private readyForBackground;
    private subAgentSessionReleaseRequested;
    private subAgentRuntimeReleased;
    private executionSlot?;
    protected readonly productManager: ProductManager;
    protected readonly consoleManager: ConsoleManager;
    protected readonly taskOutputManager?: AgentTaskOutputFileManager;
    protected readonly logger: Logger;
    protected readonly settingsManager: SettingsManager;
    protected readonly scopedHookRegistry: ScopedHookRegistry;
    protected readonly agentScopedMcpManager: AgentScopedMcpManager;
    protected readonly customCommandRenderer: CustomCommandRenderer;
    protected readonly stateMachine: SessionRunStateMachine;
    private subscriptions;
    private mainAbortListener?;
    private mainAbortSignal?;
    private parentCancelledChildSignal?;
    private agentEndListener?;
    private hasFixedPermissionMode;
    private eventEmitter;
    /** Resolved while the spawn tool call is still executing; bound only to a session created here. */
    private harnessSpawnedBy?;
    constructor();
    /**
     * Initialize agent task with configuration
     */
    init(config: AgentTaskExecutionConfig): void;
    reserveExecutionSlot(): void;
    getExecutionConfig(): AgentTaskExecutionConfig | undefined;
    releaseExecutionSlot(): void;
    /**
     * Main execute method - unified agent task execution flow with network retry support
     */
    execute(): Promise<AgentTaskExecutionResult>;
    whenSettled(): Promise<void>;
    canBackground(): boolean;
    background(): boolean;
    private executeTask;
    /**
     * A Stop rejects the wait as soon as the child session aborts, while the run
     * is still writing its interrupted message and tool results. Publish the
     * cancelled lifecycle after those writes, as Codex emits TurnAborted after
     * the aborted task: hosts reject child frames after the terminal (#161833).
     * The join is bounded; the stream closes at the lifecycle either way.
     */
    private publishStopTerminal;
    /**
     * Fork child composition: session mainKey → settings default → product default.
     * Does not follow `session.agentName` / `@agent` telemetry, so a temporary
     * mention switch cannot leak into the child's standing tools.
     * 也不吃 lastUsed：空白父会话未盖章时 fork 必须跟父身份 / 设为默认，不能变成 chip 记忆。
     */
    private resolveForkParentAgent;
    private throwIfExecutionAborted;
    private createInterruptionError;
    /** 一次性初始化子代理身份、会话与订阅。 */
    private setupPhase;
    /**
     * 应用 agent 级 reasoning 覆盖：
     *   - `thinkingEnabled: false` → 该 sub agent 运行时强制关闭 thinking（对齐 Claude thinkingEnabled）；
     *   - `effort: <level>`        → 该 sub agent 使用指定 reasoning 强度（对齐 Claude subagent effort）。
     *
     * 复用 `SessionManager.setOverrideThinking`（session 级、内存、不持久化），
     * 由 `ModelConfigAgentRunInterceptor` 在真实请求时消费，优先级最高。
     * 不改 interceptor / model-provider，不影响主 agent。
     *
     * 作用域：
     *   - `effort`：对所有 sub agent（含 custom / plugin）生效，对齐 Claude subagent effort；
     *   - `thinkingEnabled: false`：仅对内置 sub agent 生效——custom / plugin agent（带
     *     CUSTOM_AGENT_TAG）被排除，避免外部来源绕过模型 `onlyReasoning` 的产品语义
     *     （与 admin-trusted 判定同思路）。
     *
     * 关闭与 effort 互斥，关闭优先。非法 effort 值静默忽略（继承默认，不报错）。
     */
    private applyAgentReasoningOverride;
    /**
     * 将 agent frontmatter `skills:` 列出的 skill 完整内容作为 isMeta user message
     * 预加载到 subAgentSession.history，让 subagent 启动前模型就能看到这些 skill 的内容。
     *
     * 和 tool description 里"给模型看的 skill 列表过滤"是两个独立维度——preload 提供内容，
     * 过滤列表只影响模型能感知到哪些 skill 可用，二者共存。
     *
     * Name 解析策略（三档 fallback，对齐 CC resolveSkillName）：
     *   1. exact match on skill.name
     *   2. 如果 agent 来自插件且 frontmatter 写裸名，尝试 `${pluginName}:${name}`
     *   3. 后缀匹配 skill.name.endsWith(`:${name}`)（多个命中取第一个并 warn）
     *
     * 失败处理：warn + skip。非 prompt-based skill 也 skip（当前 cbc 所有 skill 都是
     * prompt-based，这里留预留判断与 CC 对齐）。
     */
    private preloadFrontmatterSkills;
    /**
     * Build an isMeta + skipRun user-message history item for preloaded
     * subagent context. isMeta hides it from SDK resume replay / user view;
     * skipRun keeps it as pass-through context that never triggers a model
     * run. See preloadFrontmatterSkills for the 内存 == jsonl invariant that
     * requires these to be written via sessionManager.addHistory.
     */
    private buildPreloadItem;
    /**
     * Build the failure reminder item (model needs to see that a *requested*
     * skill is NOT in its context — otherwise the "agent has skills
     * configured but doesn't know them" phantom bug).
     */
    private buildPreloadFailureItem;
    /**
     * 3 档 fallback 解析 skill 名称。
     * 返回命中的 Skill 实例，未命中返回 undefined。
     */
    private resolveSkillNameForPreload;
    /**
     * Phase 2: Execution phase with network retry logic
     * This can be retried multiple times on network errors
     */
    private executePhaseWithRetry;
    /**
     * Shared completion finalization: scan the report for instruction-shaped
     * patterns, persist it, build the execution result and mark the task
     * completed. Used by both the normal path and the maxTurns partial-output
     * path (Claude Code parity — reaching maxTurns is a normal stop).
     */
    private finalizeCompletedResult;
    /**
     * Agent ID trailer appended to every subagent report. The `[Agent ID: <id>]`
     * token is emitted for ALL agent types — including the one-shot Explore / Plan
     * built-ins — so downstream consumers that parse it (audit / linking) keep
     * working. This matches the pre-parity output and is honest, since resume
     * actually succeeds for these sessions too; the earlier Explore/Plan omission
     * silently broke `[Agent ID: ...]` extraction for those two types.
     */
    private agentIdTrailer;
    /** Last assistant text the subagent produced (partial output for the maxTurns path). */
    private extractLastAssistantText;
    /**
     * Get the execution result
     */
    getResult(): AgentTaskExecutionResult | undefined;
    getMainSession(): Session;
    getSubAgentSession(): Session | undefined;
    private rebindIdleQueueDrain;
    releaseSubAgentSession(): void;
    private releaseSubAgentRuntime;
    /** Parent Agent tool call that created this member. Absent for a task with no tool card. */
    getParentToolCallId(): string | undefined;
    getInvocationIdentity(): AgentTaskInvocationIdentity;
    getSubagentId(): string;
    /** One descriptor source for live lifecycle frames and durable spawn results. */
    getSubagentDescriptor(): SubagentLifecycleDescriptor | undefined;
    private buildSubagentSnapshot;
    /**
     * Terminal descriptor persisted on the parent `ToolResult.subAgent`.
     *
     * On top of the lifecycle snapshot it records the child's cumulative
     * model-call count, which `/cost` uses for members whose per-call items never
     * reach the parent history (#190714). The field is agent-cli–internal: the
     * live lifecycle frames use `buildSubagentSnapshot` without it, and replayed
     * descriptors are stripped by `toAcpSubagentWireMeta` before any ACP frame,
     * because the Harness rejects unknown keys in `codebuddy.ai/subagent`.
     */
    private buildPersistedSubagentDescriptor;
    private subagentTraceId;
    private emitSubagentStatus;
    private queueSubagentStatusPublication;
    private publishSubagentStatus;
    /** 初始化或恢复子代理会话。 */
    private setupSubAgentSession;
    /**
     * Inherit the main session's context-window override into a sub-agent session (#133811).
     *
     * Copies only the explicit parent override, if any — letting the child fall
     * back to its own model's default when the parent has none. We deliberately do
     * NOT copy the parent's *computed* effective budget: that value may have been
     * clamped to the parent's model, and blindly reusing it would misrepresent the
     * user's actual intent when the subagent runs a different model.
     * `resolveSessionContextBudget` (cbc-core) re-validates whatever we set here
     * against the child model's `supportedLengths` and fails closed if incompatible,
     * so an inherited value that doesn't fit the child model is harmless.
     *
     * Passing `null` when the parent has no override also clears any stale value
     * left over on a reused/resumed child session id. Nested subagents inherit
     * transitively because each level re-reads its own immediate parent's override.
     *
     * Both sessionManager calls are guarded with a `typeof` check: some sub-agent
     * / test-double SessionManager stands-ins only implement the members they
     * personally exercise (see agent-task-resume-model.spec.ts), and this
     * inheritance step must stay a no-op rather than throw when either method
     * is absent — mirroring the same defensive pattern `resolveSessionContextBudget`
     * (context-protocol.ts) already uses for `getOverrideContextWindow`.
     */
    private inheritParentContextWindow;
    /**
     * Build the sub-agent session's `options` / `requestOptions`.
     *
     * Shared by the fresh-create and the resume paths so a resumed sub-agent
     * runs on exactly the same model as its first turn (issue #95409).
     * `options` / `requestOptions` are runtime-only — `SessionFactory` rebuilds
     * them as `{}` for any session deserialized from disk — so the resume path
     * MUST recompute them instead of trusting whatever came back from the store.
     */
    private buildSubAgentSessionOptions;
    /**
     * Resolve agent model
     * 支持三种输入：
     * 1. "default" / "inherit" - 继承父模型，返回 undefined
     * 2. 场景类型（如 "lite", "reasoning"），根据主模型动态解析
     * 3. 模型 ID（如 "gpt-5.1-codex"），直接查找
     *
     * 优先级: 环境变量 CODEBUDDY_CODE_SUBAGENT_MODEL > 参数指定的模型
     */
    private resolveAgentModel;
    private isInheritedModel;
    private resolveConfiguredSubagentModel;
    private resolveParentPrimaryModelForIsolation;
    /**
     * Configure permission mode
     */
    private configurePermissionMode;
    /**
     * Stamp `subAgentPlanModeLocked` on the sub-session meta when the
     * sub-agent is being EXPLICITLY locked into plan mode (Priority 1 / 2 in
     * configurePermissionMode). The agent-manager visibility gate reads this
     * marker to decide whether `ExitPlanMode` should be advertised to the
     * LLM — sub-agents that merely INHERIT plan mode from the main session
     * (Priority 4) must not own a plan, otherwise their ExitPlanMode call
     * surfaces an approval popup whose semantics belong to the parent.
     *
     * No-op when the resolved mode is anything other than Plan.
     */
    private markPlanModeLockedIfPlan;
    /**
     * 已落库的 credit-usage stageId（`team:<messageId|itemId>`）。
     * 惰性构建：首次结算时读取主会话完整账本（磁盘转录 + 内存历史），
     * 避免主会话 compact 或冷恢复后再续跑子代理时重复落库旧调用。
     */
    private settledCreditStageIds?;
    private settledCreditStageIdsPromise?;
    /**
     * 子任务运行期观察到的正积分最小计费快照缓冲：子会话自身触发 compact 时
     * 会原地裁剪 `subAgentSession.history`，此缓冲确保离线收尾仍能完整结算压缩前积分。
     */
    private capturedBillableItems?;
    private capturedUnkeyedBillableItems?;
    /**
     * Fork / inheritParentHistory 注入到子会话历史中的父会话条目身份。
     *
     * 父会话在后台 fork 运行期间可能发生 compact（原地裁剪 mainSession.history），
     * 仅靠收尾时扫 mainSession.history 无法识别被裁剪掉的早期父条目；在注入点
     * 显式登记对象引用与 id，收尾结算直接跳过这些父条目，避免跨通道双倍计费。
     */
    private inheritedParentItems?;
    private inheritedParentItemIds?;
    private injectInheritedParentHistory;
    private isInheritedParentHistoryItem;
    /**
     * 子任务结束时的成员积分结算（无 ACP 连接的会话）。
     *
     * 团队成员 / 子代理每次模型调用的积分（`providerData.rawUsage.credit`）随子会话
     * 自己的历史持久化；归集到主会话的常规链路挂在 `AcpUsagePublisher` 的
     * inputSubject 订阅上，只在 ACP 连接建立时生效——纯 TUI / SDK / print 会话里成员
     * 的真实消耗从不进主会话历史，`/cost` 与 `result._meta.sessionCost` 只剩主对话
     * 一条（Issue #190714 实测）。
     *
     * 只在 execute() 收尾调用（SubagentStop hook 之后、cleanup 释放子会话之前）：
     * 子任务运行中不写父会话历史——宿主仍在消费子任务事件时写父历史会让请求被
     * 重新受理、终态被破坏。代价是无 ACP 连接时 `/cost` 在子任务结束后才显示成员
     * 成本。扫一遍子会话历史，把每个带正积分的调用经 `settleDetachedSubAgentCredit`
     * 落一条带成员身份与计费 token 的 `credit-usage`。幂等键为模型调用 messageId（跨进程 resume 场景按主会话已有
     * stageId 再去重一层），ACP 在线时 publisher 侧整体 no-op，两种模式互斥不双记。
     */
    private captureBillableSubAgentItem;
    private ensureSettledCreditStageIds;
    private settleSubAgentCreditsFromHistory;
    /**
     * 单条子会话模型调用项的成员积分结算，仅由收尾的
     * `settleSubAgentCreditsFromHistory` 调用（Issue #190714）。
     *
     * 只结正积分；零积分（免费 / 定价豁免）由读取端按已落库历史展示。
     * 单条成本 = 一次 history push + 一次持久化 append。
     */
    private settleSubAgentCreditItem;
    /**
     * 转发到主会话前补齐成本归集需要的身份。
     *
     * - `providerData.memberSessionId` 固定为持久会话 id（getSubagentId，与终态
     *   descriptor.sessionId 同一空间），/cost 的 fallback 去重才能按 id 命中；
     * - 正式团队成员带 `isTeamMember: true`，在线结算据此写 `team_member` 并按成员名聚合；
     * - 子代理在压缩期跑内部生成器时 `providerData.agent` 是 `compact`，转发副本
     *   归位到子代理 / 团队成员身份，避免 /cost 出现假成员 `compact`（子会话自己
     *   的历史保持不变，压缩判定不受影响）。
     */
    private buildForwardedInputItem;
    /**
     * Setup session subscriptions - forward data to main session
     * In detached mode, skip forwarding intermediate messages and state updates
     */
    private setupSessionSubscriptions;
    /**
     * Execute agent with optional custom prompt
     * @param prompt Optional custom prompt, defaults to this.config.prompt
     */
    private executeAgent;
    private executeSubagentStopHookOnce;
    /**
     * Wait for agent completion and get result
     */
    private waitForAgentCompletion;
    /**
     * Decide whether a finalOutput may be delivered to the parent, or whether a
     * retry started by a ModelResponseInterceptor owns this sub-session (#85908).
     *
     * @returns `true` to deliver (settle), `false` to defer to the retry.
     */
    private shouldDeliverDespiteRetry;
    /**
     * 交付失败前收尾可能存在的孤儿恢复 run。
     *
     * 调用方只在本次等待确实观察到恢复 run 被派发后才调用：没派发过就没有孤儿，
     * 也不能把一个空闲的、即将被复用/回收的会话 abort 掉。
     */
    private abortOrphanedRecovery;
    /**
     * Bounded wait for the announced retry run to leave `idle`.
     *
     * "预判会重试" 与 "重试真的派出去了" 是两件事，所以分两段窗口：
     *
     * - DISPATCH：`gate.retryDispatched` 兑现前，恢复 run 可能被写 incomplete 错误气泡、
     *   压缩等前置步骤拖住（现场 2026-11-19：前置 addHistory 耗时 16.7s，宽限只有 5s，
     *   子任务被提前判死）。这一段用 {@link AgentTaskImpl.RETRY_DISPATCH_GRACE_MS} 单独
     *   兜底，并且仍然监听 `agent_start` / 状态机离开 idle —— 真正跑起来时立刻返回，
     *   不必等前置步骤。
     * - START：派发之后才用 {@link AgentTaskImpl.RETRY_START_GRACE_MS} 判断这一轮是否
     *   真的起来了。
     *
     * 没有 `retryDispatched` 的 gate（拦截器 / interruptions / stop hook / 压缩等非错误恢复
     * 理由，以及测试假对象）退化为原来的 5s 单窗口行为。任一窗口都响应 abort，取消不会
     * 被宽限拖慢。
     */
    private waitForRetryRunToStart;
    /**
     * Capture tool call for output
     */
    private captureToolCall;
    /**
     * Capture final output to file
     */
    private captureFinalOutput;
    /**
     * Update task status and emit status change event
     */
    private updateStatus;
    private holdLeadAfterQuotaExhausted;
    /**
     * Issue 5 · record a sanitized failure summary on the TeamMemberRegistry
     * entry for this teammate, so the team-lead's next system prompt can
     * include `<teammate-failures>` and the Desktop UI can show the reason
     * in a tooltip. No-op for non-teammates (sync sub-agents, background
     * tasks, auto-team implicit members).
     *
     * Registry lookups / mutations are best-effort: any throw is swallowed
     * and logged at warn level so a failing registry can never prevent the
     * underlying task from propagating its error upstream.
     */
    private recordTeammateFailure;
    /**
     * Subscribe to status change events
     */
    onStatusChange(listener: (event: {
        task: AgentTask;
        oldStatus: string;
        newStatus: string;
    }) => void): void;
    /**
     * Unsubscribe from status change events
     */
    offStatusChange(listener: (event: {
        task: AgentTask;
        oldStatus: string;
        newStatus: string;
    }) => void): void;
    /**
     * Subscribe to progress events (fired once per captured tool_use).
     * Used by the Agent-tool → backgroundTaskSubject bridge to emit stream-json
     * `task_progress` events with cumulative usage for background sub-agents.
     */
    onProgress(listener: (event: {
        task: AgentTask;
    }) => void): void;
    /**
     * Unsubscribe from progress events.
     */
    offProgress(listener: (event: {
        task: AgentTask;
    }) => void): void;
    /**
     * Register frontmatter hooks declared on the subagent definition and/or
     * task config. Scope-scoped to the subagent session; auto-cleaned in
     * cleanup().
     *
     * Two sources (both optional, each gated independently; surviving
     * configs are registered under the same scope):
     * 1. agent.hooks — from `.codebuddy/agents/*.md` frontmatter. Trust
     *    evaluated here via `isAgentAdminTrusted(agentConfig)`.
     * 2. config.additionalHooks — passed in by caller (e.g. skill-tool fork
     *    path carries SKILL.md frontmatter hooks here). Trust is declared by
     *    the caller via `config.additionalHooksAdminTrusted`; we cannot
     *    infer it from `subagent_type` since skill forks often reuse a
     *    trusted built-in agent like `general-purpose`.
     *
     * Admin-trusted gate: source survives if either the source itself is
     * admin-trusted, OR `settings.allowUntrustedFrontmatterHooks=true`.
     * Follows the same admin-trust semantics as `isSourceAdminTrusted`.
     */
    private registerFrontmatterHooks;
    /**
     * Cleanup resources
     */
    private cleanup;
    /**
     * Parse permission mode string to enum
     */
    private parsePermissionMode;
    get agentManager(): AgentManager;
    get sessionManager(): SessionManager;
}
