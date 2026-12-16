/**
 * `/goal` 命令背后的 service 实现。
 *
 * Claude Code 官方文档定义：
 * > The /goal command is a built-in shortcut for a session-scoped
 * > prompt-based Stop hook.
 *
 * 实现思路：
 *  - `/goal <condition>` 通过 ScopedHookRegistry 注册一个 prompt-type Stop hook，
 *    scopeId 由 `policy.scopeIdFor(sessionId)` 生成（含 nonce 防漂移），
 *    并把 `condition` 与 scopeId 写入 `session.meta.activeGoal`。
 *  - hook 评估返回 `{ok:true}` 则模型自然停止，输出 "Goal achieved"，自动注销。
 *  - 评估返回 `{ok:false}` 则 hook 返回 block + continueRequest，模型继续工作。
 *  - 评估返回 `{ok:false, impossible:true}` 则视作"目标不可达"，停止循环，
 *    输出 "Goal could not be achieved: <reason>"，自动注销。
 *  - 通过 PromptHookDefinition.onResult 回调订阅评估结果。
 *
 * 设计点（可维护性 / 可测试性）：
 *  - 所有契约都从 `goal-protocol` 引入，方便业务侧只依赖 Symbol + interface。
 *  - 所有 mutable 副作用都封装在 protected 方法，便于子类化定制 / spy。
 *  - `configure({ policy, metrics })` 注入测试替身，无需绕开 DI。
 *  - onResult 回调先校验 `current.scopeId === goal.scopeId`，避免对早已被
 *    替换或清除的 goal 做副作用。
 */
import { AcpBroadcastService } from '../../../../../node/acp/acp-protocol.js';
import { AcpDrainTrigger } from '../../../../../node/agent-task/agent-task-protocol.js';
import { HookInput, PromptHookDefinition, ScopedHookRegistry } from '../../../../../node/hooks/hook-protocol.js';
import { AgentService, MessageQueueManager, NotificationInjectionBuffer, Session, SessionManager } from '../../../../../vendor/cbc-core/node/index.js';
import { AgentInputItem, GoalResultItem, PromptHookResult } from '../../../../../vendor/cbc-shared/node/index.js';
import { Logger } from '../../../../telemetry/lib/common/index.js';
import { ActiveGoal, GoalChangeEvent, GoalChangeListener, GoalContextMessage, GoalMetricSink, GoalService, GoalServicePolicy, GoalStatusPayload, type HostGoalSnapshot } from './goal-protocol.js';
import { type SessionGoalState, type SessionGoalUpdate } from './goal-state.js';
export declare class GoalServiceImpl implements GoalService {
    private readonly stateMutations;
    private readonly durableGoalSessions;
    private readonly initialScopes;
    claimInitialScope(session: Session, scopeId: string): boolean;
    private usesDurableGoal;
    /** Legacy commands retain immediate cancellation while a previous save is
     * pending. The first durable control joins those operations before taking
     * ownership; thereafter all controls and verdicts share its commit queue. */
    private nativeMutation;
    readState(session: Session): Promise<SessionGoalState | null>;
    private serializeState;
    updateState(session: Session, update: SessionGoalUpdate | null): Promise<{
        goal: SessionGoalState | null;
        changed: boolean;
    }>;
    private updateStateCommitted;
    protected readonly logger: Logger;
    protected readonly scopedHookRegistry: ScopedHookRegistry;
    protected readonly sessionManager: SessionManager;
    /**
     * AgentService 用 @Optional() 注入：
     *   - 单测里我们不挂 AgentService（kick-off 可被 stub 关闭）；
     *   - headless / 异常 IoC 场景下没有 AgentService 时 set() 仍然能完成
     *     hook 注册，只是不会自动 kick off。
     */
    protected readonly agentService?: AgentService;
    protected readonly acpBroadcastService?: AcpBroadcastService;
    /**
     * ACP / Web UI 的 kick-off 不能直接 runDefault：那条 run 没有
     * createEventForwardingPromise 覆盖事件转发，思考/工具到不了前端，输入框也会一直
     * 停在 running。**由谁起这一轮**按模式分：
     *   - Mode A：进 session.queue，等 AcpView 的 drain 带转发消费；
     *   - Mode B：session.queue 只归 rich queue 镜像，drain 读的是注入缓冲，所以
     *     kick-off 也走缓冲（与后台通知同一投递通道，见 BackgroundTaskNotifier）。
     */
    protected readonly messageQueueManager?: MessageQueueManager;
    /**
     * Mode B（deferred dispatch）下 `session.queue` 是 rich queue 的展示镜像，ACP 的
     * drain 只读注入缓冲（#89130）。目标 kick-off 是「无宿主 prompt 也要自己起一轮」的
     * 系统注入项，与后台通知同构，因此 Mode B 走同一个缓冲，靠 AcpDrainTrigger 投递。
     */
    protected readonly notificationBuffer?: NotificationInjectionBuffer;
    /**
     * HTTP PUT / 暂停后继续 走 GoalService 时，当前并不在 AcpView.executePrompt 里，
     * 只入队没有人 drain。注入 AcpDrainTrigger，把 kick-off 送进带转发的 drain。
     */
    protected readonly acpDrainTrigger?: AcpDrainTrigger;
    /**
     * 可注入的策略层。生产用 `DEFAULT_GOAL_POLICY`；测试可通过 configure() 替换。
     * 故意 protected 而非 private，方便子类化做小幅定制。
     */
    protected policy: GoalServicePolicy;
    /** 进行中的 Stop hook 对象，pause 时要就地关掉续跑。 */
    protected readonly goalHooks: Map<string, PromptHookDefinition>;
    /** 每个目标 hook 一把：暂停 / 清除 / 换条件时停掉它还在跑的评估（#97819）。 */
    protected readonly goalHookAborts: Map<string, AbortController>;
    private readonly retiredSessions;
    /**
     * 宿主权威登记：session → 登记时的宿主连接 id（会话当时没有连接 id 记空串）。
     *
     * 用 WeakMap 而不是 WeakSet：连接关闭时 AcpServer 只拿得到 connectionId，
     * 靠它一次性失效该连接名下的所有 session，不必枚举会话表。
     */
    private readonly hostOwnedSessions;
    /**
     * 处于「活跃」状态的宿主连接 id（AcpServer 在 transport 建立时登记、关闭时删除）。
     *
     * 用活跃集合而不是「已关闭集合」：后者只进不出（--serve 长驻下无界增长），
     * 而且 connectionId 复用（stdio-main 这种固定名）时旧记录会把新连接误判成已关闭。
     */
    private readonly liveHostConnections;
    /**
     * history 里从未出现过「决定性 goal 状态项」的会话：跳过每轮 prompt 的 O(n) 倒扫。
     * 任何一次 goal 状态写入（setMeta / emit）都会失效该缓存。
     */
    private readonly noGoalHistorySessions;
    private readonly changeListeners;
    /** 宿主已拥有一条 run 时，kick-off 消息不另起轮，交还给调用方（见 captureKickoff）。 */
    private readonly kickoffCaptures;
    /** 可注入的 metric 发送器；默认走 logger。 */
    protected metrics: GoalMetricSink;
    protected init(): void;
    /** 测试钩子：替换 policy / metrics（例：service.configure({ policy: stub })). */
    configure(opts: Partial<{
        policy: GoalServicePolicy;
        metrics: GoalMetricSink;
    }>): void;
    captureKickoff<T>(session: Session, fn: () => Promise<T>): Promise<{
        value: T;
        kickoff?: AgentInputItem;
        output: AgentInputItem[];
    }>;
    onChange(listener: GoalChangeListener): () => void;
    hasLiveGoal(sessionId: string): boolean;
    suspendAllForShutdown(): Promise<void>;
    suspendSession(session: Session): Promise<void>;
    private suspendSessionCommitted;
    /**
     * 宿主持久态 → CLI 执行镜像。
     *
     * @param options.continueRun 目标处于运行态且本进程无回合时，是否立刻续跑一轮。
     *   **只有宿主的镜像回灌（attach / 换进程自愈）才允许为 true**：动作类请求（pause /
     *   clear / set / resume）自己会 abort 或 kickoff，若在恢复阶段先投一轮，就会出现
     *   「点暂停前先起一轮」「换条件用旧条件起一轮」这类反向副作用。
     */
    restoreFromHost(session: Session, snapshot: HostGoalSnapshot | null, options?: {
        continueRun?: boolean;
    }): Promise<void>;
    /**
     * 宿主权威判定：登记过宿主回灌，且登记时那条宿主连接**仍活跃**。
     *
     * 「宿主权威」= 宿主持久态是唯一真源，CLI 只维护执行镜像，因此 persistMeta
     * 不对该 session 落盘——写了会与宿主抢权威，下次回灌又被打回去。
     *
     * 生命周期两端（各只有一条路径）：
     *   - 进：restoreFromHost（记住当时的 meta.acpConnectionId 作为 owner；拿不到连接
     *     身份**不登记**——没有连接可判定存活就等于没有出口）；
     *   - 出：releaseHostOwnershipForConnection（该连接名下的所有 session，AcpServer
     *     在连接关闭时调用，正常与异常关闭都走）。
     *
     * 为什么不能只看 meta.acpConnectionId 是否存在：那个字段在连接关闭后不会被清
     * （acp-view 只在绑定时写），无法表达「已交出权威」。为什么不能只靠一个 session
     * 集合：一条连接可以服务多个会话，连接关闭时只放一个会让其余的永久失效。
     */
    protected isHostOwned(session: Session): boolean;
    /**
     * 该会话是否走**结构化控制**语义（宿主 / Web UI 通过控制通道驱动，而不是用户手打 prompt）。
     *
     * 与「宿主权威」（isHostOwned：只在宿主回灌过快照之后为真）刻意分开：同条件 set=resume、
     * 编辑 / 清除打断在途回合这些都属控制通道语义，**不带快照的旧 core 或第三方 ACP 同样适用**；
     * 拿 isHostOwned 当判据会让它们落回「cleared + set」（计时清零、换 hook），与
     * acp-goal-control 里「控制通道自己判同条件 set=resume」的承诺分叉。
     */
    protected isStructuredControlSession(session: Session): boolean;
    /**
     * 该 session 是否仍挂着一条「没被报告关闭」的宿主连接。
     *
     * 未登记过连接 id 的会话按「活」处理：宁可乐观，也不要在信息不足时把宿主能力关掉。
     */
    protected hasLiveHostConnection(session: Session): boolean;
    /**
     * 登记一条活跃的宿主连接（AcpServer 在 transport 建立时调用）。
     *
     * 与 releaseHostOwnershipForConnection 对称：id 复用时新连接重新登记，
     * 不会因为旧记录被误判成「已关闭」。
     */
    registerHostConnection(connectionId: string): void;
    /**
     * 交出**某条连接**名下所有会话的宿主权威。
     *
     * 连接关闭时 AcpServer 只拿得到 connectionId（它并不知道这条连接服务过哪些会话），
     * 因此失效按连接做：登记时记 owner，这里把 owner 标成已关闭 —— `isHostOwned`
     * 随后对该连接的每个 session 都返回 false。
     */
    releaseHostOwnershipForConnection(connectionId: string): void;
    /**
     * 宿主持快照恢复后：目标处于运行态且本进程没有在跑的回合时，立刻续跑一轮。
     *
     * 为什么必须在恢复路径上续跑：WorkBuddy 运行时刷新会因 env 指纹变化重启 worker
     * （实测 runtime refresh requires worker restart → killWorker），把刚起的那一轮连同
     * kick-off 一起杀掉；只在动作时 kick-off 的话，用户看到的就是「条在跑、对话不动」。
     * 宿主持久态说目标在跑，新进程就该把它接着跑起来。
     */
    protected continueRunIfIdle(session: Session): Promise<void>;
    set(session: Session, condition: string, context?: GoalContextMessage): Promise<void>;
    private setCommitted;
    clear(session: Session): Promise<void>;
    private clearCommitted;
    pause(session: Session): Promise<void>;
    private pauseCommitted;
    resume(session: Session, options?: {
        continueRun?: boolean;
    }): Promise<void>;
    private resumeCommitted;
    show(session: Session): Promise<void>;
    restoreFromMeta(session: Session, options?: {
        continueRun?: boolean;
    }): Promise<void>;
    has(session: Session): boolean;
    get(session: Session): ActiveGoal | undefined;
    /**
     * 用 history 里的 goal-status 项把 activeGoal 恢复到 `session.meta`。
     *
     * 为什么需要：**served 会话不落 session-meta**（见 cbc-core session-store 的
     * "served sessions never write"），而 WorkBuddy 的 runtime 会随插件刷新 / 回收换进程。
     * 新进程的 `session.meta` 里没有 activeGoal，于是「进行中 / 已暂停」的目标在新进程里
     * 查无此物：点继续 / 清除退化成 no-goal，刷新重开也恢复不出状态条。
     * 仅在 meta 缺少 activeGoal 时兜底，不能覆盖已保存的暂停/清除状态。
     *
     * 幂等：已有显式状态（包括 null）则原样返回；旧历史只用于首次恢复。
     */
    /**
     * @remarks 有副作用：会写 session.meta（setMeta / clearMeta）、按需落盘、按需挂 Stop hook。
     *
     * 从 history 的 goal-status 项重建 activeGoal。**有副作用，不是纯查询**：
     * 会 setMeta / clearMeta、按需 persistMeta，并在目标续跑中时补挂 Stop hook。
     *
     * 返回三态（与 deriveGoalFromHistory 的入参语义对齐）：
     *   - 目标对象：已有显式状态，或首次按 history 重建；
     *   - undefined：history 里没有 goal 状态项 + 当前也没有目标（保持现状）；
     *   - undefined（同上）：history 明确 cleared 且当前无目标 —— 两种 undefined 对调用方
     *     的表现一致（都表现为「无目标」），因此不再额外区分类型。
     */
    reconcileFromHistory(session: Session): ActiveGoal | undefined;
    /**
     * 从 history 末尾往回找最近一条**决定性**的 goal-status 项：
     *   - `set` / `active` / `resumed` → 目标存在且未暂停
     *   - `paused` → 目标存在且暂停
     *   - `cleared` / `no-goal`，或 `goal-result` 终态项（达成 / 不可达）→ 没有目标
     *   - 其它（set-replaced / too-long / usage …）不改变状态，继续往前找
     * 返回 undefined = history 里根本没有 goal 状态项。
     */
    protected deriveGoalFromHistory(session: Session): GoalFromHistory | null | undefined;
    /**
     * 倒序扫 session.history 找最近一条 goal-result 终态项。复杂度 O(n)，
     * goal 终态项稀疏（一次 /goal 周期才一条），实测开销可忽略。
     *
     * 注意：history 直接持有 AgentInputItem 引用，调用方不应就地修改。
     * 这里 cast 为 GoalResultItem——`type === 'goal-result'` 已是判别量。
     */
    getLatestResult(session: Session): GoalResultItem | undefined;
    protected fireChange(session: Session, extra?: Pick<GoalChangeEvent, 'lastReason' | 'result'>, state?: SessionGoalState | null): void;
    protected retirePreviousHookOwner(session: Session): boolean;
    protected registerGoalHook(session: Session, goal: ActiveGoal): void;
    protected unregisterHook(scopeId: string, cancelled?: boolean): void;
    protected persistMeta(session: Session): Promise<void>;
    protected setMeta(session: Session, goal: ActiveGoal): void;
    /** @param notify 终态（达成 / 不可达）由 emitGoalResult 统一通知，这里传 false 避免先报「无目标」。 */
    protected clearMeta(session: Session, notify?: boolean): void;
    protected areHooksDisabled(): boolean;
    /**
     * `set()` / 续跑完成后的"启动目标第一轮"副作用。
     *
     * 抽成独立 protected 方法的好处：
     *   - 单测可以 spy / stub 它，断言 set() 是否在正确时机触发；
     *   - 后续更换投递通道时不动 set()。
     *
     * 实现细节：
     *   - 走 policy 拿启动文案（i18n / 业务定制点）；
     *   - 把 kick-off 消息标记为 `providerData.isMeta=true`，与 cc 行为对齐：
     *     模型在 transcript 里能看到目标条件，但 UI 不渲染这条 user message
     *     （`conversation-box.tsx` / `queue-display.tsx` / `structured-output-view-filter`
     *      均按 isMeta 过滤），也不会进输入框上方的「运行中命令」条
     *     （`InputItemUtils.isEditableQueuedMessage` 把 isMeta 判为不可编辑）。
     *   - **这一轮完全归 CLI 自己起**：宿主（WorkBuddy / Web UI）只发结构化控制方法，
     *     不会再补发任何合成本文 prompt 来"承载"目标轮（合成 prompt 会冒充用户消息，
     *     画假气泡）。因此这里必须把 kick-off 送到**带事件转发的 drain 通道**上，
     *     由 AcpView 起轮，思考/工具/产出才到得了宿主的 ACP 连接。
     *   - 走 @Optional 注入的 AgentService，若不可用（headless 极简栈 / 单测）
     *     则跳过 + warn，set() 仍然完成，hook 仍然注册；
     *   - fire-and-forget；任何异常落 logger，不冒泡到调用方。
     */
    protected kickoffAgentRun(session: Session, condition: string): Promise<void>;
    /**
     * 把 kick-off 交给 Stop hook 还在评估的这一轮。目标在窗口关闭前被暂停 / 清除 / 换掉就作废；
     * 这一轮续不了（被停止、钩子拦下）时退回续跑通道另起一轮；已有钩子让它续跑时不再重复。
     */
    protected requestKickoffInStopHookWindow(session: Session, scopeId: string, message: AgentInputItem): boolean;
    protected discardPendingKickoff(session: Session, scopeId: string): void;
    /**
     * `/goal` slash 自己的 skipRun 窗口。AgentService.run() 先 RUN_PREPARING
     * 再进命令拦截器，这时 abort 会掐掉正在执行的这次 slash，随后 triggerDrain
     * 被 aborted 守卫丢掉——Web UI 手打 `/goal` 换条件会自伤。
     */
    private static readonly SLASH_OWNED_STATUSES;
    /**
     * 回合还没收口：在跑，或已经跑完、Stop hook 还在评估（run 状态此时已是 idle，但 prompt 没返回，
     * 评估结论还会决定这一轮要不要续跑）。
     */
    protected isRunInFlight(session: Session): boolean;
    /** 回合正在跑（还没到 Stop hook）：它结束时会评估当前挂着的目标 hook。 */
    protected isTurnRunning(session: Session): boolean;
    protected abortInFlightRun(session: Session): void;
    protected ensureAbortControllerReady(session: Session): void;
    protected replaceAbortController(session: Session): void;
    /**
     * 读取 session.usage.totalTokens 作为统计起点 / 终点。
     * - usage 字段在 fresh session 上是 Usage 实例（含 totalTokens 数值）。
     * - 单测 / 老 session 上 usage 可能不存在，按 0 处理避免 NaN。
     */
    protected readSessionTokens(session: Session): number;
    /**
     * 给当前 active goal 累加 turn 计数并持久化到 session.meta。
     * 防漂移：找不到 goal（已被替换 / 清除）时静默忽略。
     */
    protected bumpTurnCount(session: Session, delta: number): void;
    /**
     * 把 stdout 文本以 local-command-stdout 形式写入 session.history。
     *
     * `status` 参数可选：当 emit 的是 /goal 状态文案（set / cleared / active 等）
     * 时，调用方传入结构化 GoalStatusPayload。该 payload 会写到
     * `providerData.goalStatus`，让 ACP 转换层把它转成 `session_info_update +
     * _meta` 推 Web UI 用 i18n 渲染（Web UI 不依赖英文文本格式）；TUI 仍按
     * stdout 原样渲染英文文案，与 cc parity 保持一致。
     */
    protected emit(session: Session, text: string, status?: GoalStatusPayload, busy?: boolean): Promise<void>;
    /**
     * Prompt hook 的 onResult 回调。
     * 注意：hook-manager 已经处理了 block / continueRequest 逻辑；这里只负责
     *   - 在 ok:true（达成）和 impossible（不可达）两种「终态」时清理 hook + UI 提示
     *   - ok:false（条件还没满足）维持现状，模型仍被 block 着工作
     *
     * 防御性：回调可能在用户已经手动 `/goal clear` 或替换为新 goal 之后才异步
     * 触发，这种情况下不应对当前 session.meta 做副作用。
     */
    protected handleHookResult(session: Session, goal: ActiveGoal, result: PromptHookResult, input: HookInput): Promise<void>;
    private handleHookResultCommitted;
    /**
     * 塑造 Stop-hook 续跑反馈（cc parity），供 SessionHookManager 单次写入。
     *
     * 设计要点：
     *   - 全文只在**当前上下文里没有**时补：kickoff 已经带了一份，首轮不再重复；
     *     compact / 历史裁剪把它丢掉后自然回到补发；续跑被 abort 丢弃时也不会因为
     *     「我发过」而永久降级成短反馈。
     *   - 后续轮：仅 `[cond]: reason` 短反馈，避免每轮粘贴全文约束
     *   - 不含 `Stop hook feedback:` 前缀（由 SessionHookManager 包裹）
     *   - 不在此处 addHistory，杜绝与 continueRequest 双写
     */
    protected buildStopFeedback(session: Session, goal: ActiveGoal, reason: string | undefined): string;
    /**
     * 当前模型可见的 transcript 里是否还带着 continuation 契约全文。
     *
     * 刻意不用布尔门闩：门闩记的是「我发过」，这里要判的是「模型现在还能不能看到」。
     * compact 会重写 history，续跑也可能被 abort 丢掉，只有看上下文才自洽。
     * 仅与请求管线第一步（getActiveAgentOnlyHistory）同源；不覆盖
     * separator/refuse/compact 等后续过滤。
     */
    protected hasContinuationInContext(session: Session): boolean;
    /**
     * 把 goal 变更推给 Web UI。slash 路径还有 combineSubject，HTTP API / idle 连接只靠这里。
     */
    protected notifyAcpClients(session: Session, item?: {
        type?: string;
        providerData?: unknown;
    }, busy?: boolean): Promise<void>;
    /**
     * 把 goal 终态结果以 `goal-result` history item 形式写入 session.history。
     * 由 chat-view 的 GoalResultMessageBox 渲染为可折叠状态条（对齐 cc UI）。
     *
     * 字段语义：
     *   - durationMs：goal.createdAt 起到现在的耗时
     *   - turnCount：至少 1（防御 0 turn 异常 case，UI 不显示 "0 turns"）
     *   - tokenDelta：(当前 totalTokens - tokensAtStart)，下界 0
     */
    protected emitGoalResult(session: Session, goal: ActiveGoal, outcome: {
        ok: boolean;
        reason?: string;
    }): Promise<void>;
    /**
     * 把 goal 进行中状态以 `goal-progress` history item 形式写入 session.history。
     * 由 chat-view 的 GoalProgressMessageBox 渲染为 cc 同款可折叠状态条
     * `◯ Goal not yet met… continuing`。
     *
     * 触发时机：每次 stop-condition hook 评估返回 ok:false（非 impossible），
     * 表示模型还要继续工作。reason 来自 evaluator 的判定理由，仅在用户
     * Ctrl+O 展开时才显示，避免污染对话流。
     *
     * 不参与对话链，也不喂给 LLM —— 由 CUSTOM_INPUT_ITEM_TYPES 兜底过滤。
     */
    protected emitGoalProgress(session: Session, goal: ActiveGoal, reason?: string): Promise<void>;
}
/** history 派生出的目标状态（不含 scopeId / token 统计等运行时字段）。 */
export interface GoalFromHistory {
    goalId?: string;
    updatedAt?: number;
    turnCount?: number;
    condition: string;
    createdAt: number;
    paused?: boolean;
    pausedAt?: number;
    /** 写入该状态项时目标的 scopeId（goalStatus 项的 providerData.goalScopeId）；老数据缺省。 */
    scopeId?: string;
}
/**
 * 从 history 末尾往回找最近一条**决定性**的 goal-status 项，派生出目标状态。
 *
 *   - `set` / `active` / `resumed` → 目标存在且未暂停
 *   - `paused` → 目标存在且暂停
 *   - `cleared` / `no-goal` → 明确没有目标（返回 null）
 *   - 其它（set-replaced / too-long / usage …）不改变状态，继续往前找
 *
 * 返回 `undefined` = history 里根本没有 goal 状态项。
 *
 * **为什么需要它**：served 会话不落 session-meta（cbc-core session-store 明确规定），
 * 而宿主 runtime 会随插件刷新 / 空闲回收换进程。换进程后 `session.meta.activeGoal`
 * 为空，只能靠 history 里的 goalStatus 项把状态条 / 继续 / 清除恢复出来。
 * 口径与 Web UI 的 activeGoalAfterStatus 一致。
 */
export declare function deriveGoalFromHistory(session: {
    history?: unknown;
    meta?: Record<string, unknown>;
}): GoalFromHistory | null | undefined;
