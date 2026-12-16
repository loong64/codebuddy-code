/**
 * `/goal` 功能的对外契约。
 *
 * 与实现 (`goal-service.ts`) 解耦：业务侧只需要依赖本文件的 Symbol + interface
 * 即可注入并测试，不必拉到具体实现类（DI / mock 都更轻）。
 *
 * 模块组织（doctor / memory / checkpoint 同模式）：
 *   - goal-protocol.ts    Symbol + interface + 数据契约 + 常量
 *   - goal-policy.ts      纯文案 / prompt 模板 / 默认 policy
 *   - goal-utils.ts       纯函数：parseActiveGoal / buildGoalPromptHook
 *   - goal-service.ts     `@Component(GoalService)` 唯一实现
 *   - goal-session-start-hook.ts SessionStart 路径自动 restore
 */
import { PromptHookDefinition } from '../../../../../node/hooks/hook-protocol.js';
import { Session } from '../../../../../vendor/cbc-core/node/index.js';
import { AgentInputItem, GoalResultItem, PromptHookResult, type UserMessageItem } from '../../../../../vendor/cbc-shared/node/index.js';
import type { SessionGoalState, SessionGoalUpdate } from './goal-state.js';
export declare const GoalService: unique symbol;
export interface ActiveGoal {
    /** Stable identity and mutation time for the general session Goal API. */
    goalId?: string;
    updatedAt?: number;
    condition: string;
    /** scope id；唯一定位一次 set() 注册的 hook 实例。详见 GoalServicePolicy.scopeIdFor。 */
    scopeId: string;
    /** First execution scope of a legacy goal, retained when its hook is rebound. */
    initialScopeId?: string;
    createdAt: number;
    /**
     * goal set 时的 session.usage.totalTokens 快照。
     * 终态时用 (当前 totalTokens - tokensAtStart) 计算 goal 期间的增量 token，
     * 与 cc 的 "Goal achieved (… · N tokens)" 语义对齐。
     * 缺省（旧 session resume 时）按 0 处理 → tokenDelta 退化为 totalTokens。
     */
    tokensAtStart?: number;
    /**
     * goal 期间已发生的 turn 数（kick-off + 每次 stop-hook 评估算一轮）。
     * 终态时随 GoalResultItem 一起持久化。
     * 该字段会被 GoalServiceImpl.setMeta 持久化到 session.meta，
     * 因此即便跨 hook 回调也能稳定累加。
     */
    turnCount?: number;
    /**
     * 暂停：卸掉 Stop hook、打断当前回合，保留 condition / createdAt。
     * 暂停后不再自动续轮。
     */
    paused?: boolean;
    /** 点暂停时的墙钟，用来冻住 elapsed。 */
    pausedAt?: number;
}
/** 目标状态变化事件：`goal` 缺省 = 当前没有目标。 */
export interface GoalChangeEvent {
    session: Session;
    state?: SessionGoalState | null;
    goal?: ActiveGoal;
    /** Stop hook 评估后的最近一次原因（进度项写入时携带）。 */
    lastReason?: string;
    /** 目标已进入终态（达成 / 不可达）：此时 `goal` 为空，携带终态信息。 */
    result?: {
        ok: boolean;
        reason?: string;
        condition: string;
        createdAt: number;
        turnCount: number;
    };
}
export type GoalChangeListener = (event: GoalChangeEvent) => void;
export type HostGoalSnapshot = Pick<ActiveGoal, 'condition' | 'createdAt' | 'paused' | 'pausedAt' | 'tokensAtStart' | 'turnCount'>;
/** Normalized context message persisted before the first Goal run. */
export type GoalContextMessage = UserMessageItem;
export interface GoalService {
    /** Claim a locally observed Goal creation once, using its stable identity. */
    claimInitialScope?(session: Session, goalId: string): boolean;
    readState(session: Session): Promise<SessionGoalState | null>;
    updateState(session: Session, update: SessionGoalUpdate | null): Promise<{
        goal: SessionGoalState | null;
        changed: boolean;
    }>;
    /** 从宿主持久状态恢复执行镜像与 hook；不启动回合、不写历史或 session meta 文件。 */
    /**
     * 宿主持久态 → CLI 执行镜像。
     *
     * `continueRun` 只有宿主的镜像回灌（attach / 换进程自愈）才可为 true：
     * 动作类请求自己会 abort 或 kickoff，恢复阶段先起一轮会造成反向副作用。
     */
    restoreFromHost(session: Session, goal: HostGoalSnapshot | null, options?: {
        continueRun?: boolean;
    }): Promise<void>;
    /**
     * 交出**某条连接**名下所有会话的宿主权威（连接关闭时调用）。
     *
     * 一条连接可以服务多个会话，而关闭事件只带 connectionId——按连接失效才能覆盖全。
     */
    releaseHostOwnershipForConnection(connectionId: string): void;
    /** 登记一条活跃宿主连接（transport 建立时调用，与上面那条对称）。 */
    registerHostConnection(connectionId: string): void;
    /** 设定/替换目标；可选上下文先写入会话历史，暂停/恢复仍可读取。 */
    set(session: Session, condition: string, context?: GoalContextMessage): Promise<void>;
    /** 清除当前目标、注销 hook，并立即打断当前目标执行。 */
    clear(session: Session): Promise<void>;
    /**
     * 暂停目标：卸 Stop hook、冻计时，并打断当前回合。
     * 保留目标状态，继续时重新挂 hook。
     */
    pause(session: Session): Promise<void>;
    /**
     * 继续已暂停的目标：重新注册 hook。
     * 当前回合还在跑就只恢复续跑；空闲才 kick-off。
     * `continueRun: false`：只恢复、不 kick-off——宿主随后自己发一条用户消息，由那一轮结束时的
     * Stop hook 接着推进目标（暂停期间发普通消息即恢复目标）。
     */
    resume(session: Session, options?: {
        continueRun?: boolean;
    }): Promise<void>;
    /** 显示当前目标。无目标时输出引导文案。 */
    show(session: Session): Promise<void>;
    /**
     * 从 meta 或已落盘的 Goal 历史恢复状态并重新注册 hook（resume 路径）。
     * 幂等：同一 Session 实例已注册时跳过；重新加载的实例重新绑定 Hook。
     * `continueRun` 用于冷恢复：目标仍为 active 时，恢复 hook 后自动提交下一轮；
     * 显式 paused 的目标永远不会因该选项自动恢复。
     */
    restoreFromMeta(session: Session, options?: {
        continueRun?: boolean;
    }): Promise<void>;
    /** 当前 session 是否有 active goal。 */
    has(session: Session): boolean;
    /**
     * 把 `fn` 期间产生的 kick-off 消息截下来交给调用方，而不是由 service 自己起轮。
     *
     * 宿主已经拥有一条正在执行的 run（例如 server 路径里的 `/goal <condition>` query）时，
     * 目标的第一轮就是这条 run 本身：调用方用截获的消息替换 run 输入即可，
     * 不能再让 service 另起一轮（会与当前 run 并发）。
     *
     * `fn` 期间该会话视为「内联 slash 作用域」：承载 `/goal` 的那条 run 不算「在途 run」——
     * resume 不会因为它而跳过起轮，pause / clear / 换条件也不会打断它自己。
     *
     * 命令产出（目标状态行）同样交还调用方（`output`），不在 `fn` 期间写进 history：调用方
     * 这时还没把这条 `/goal` 提问记进 history，由它在提问之后补写，history 里才是「提问 →
     * 状态行 → kick-off」的顺序（与 ACP 宿主执行本地命令同形，#97819）。
     */
    captureKickoff<T>(session: Session, fn: () => Promise<T>): Promise<{
        value: T;
        kickoff?: AgentInputItem;
        output: AgentInputItem[];
    }>;
    /** 订阅目标状态变化（设定 / 暂停 / 恢复 / 进度 / 终态 / 清除）。返回取消订阅函数。 */
    onChange(listener: GoalChangeListener): () => void;
    /**
     * 该会话在当前进程里是否仍有「运行态」目标（Stop hook 仍挂着）。
     * 冷读 history 得到「进行中」但本进程没有运行态时，真实状态是暂停。
     */
    hasLiveGoal(sessionId: string): boolean;
    /**
     * 会话结束（进程退出 / 会话被释放 / 切换会话）时把它的运行态目标转为暂停并落盘，
     * 不打断 run、不起轮。已暂停或没有目标时什么都不做。
     */
    suspendSession(session: Session): Promise<void>;
    /**
     * 进程退出前把本进程所有运行态目标转为暂停并落盘（不打断 run，退出流程自己负责收尾）。
     * 下次 resume 时目标保持暂停，不会自行续跑。
     */
    suspendAllForShutdown(): Promise<void>;
    /**
     * 用 history 里的 goal-status 项兜底恢复 `session.meta.activeGoal`。
     *
     * served 会话不落 session-meta，宿主 runtime 换进程后新进程查不到 goal；
     * 恢复后再走 pause / resume / clear 才是对的语义（否则退化成 no-goal）。
     */
    reconcileFromHistory(session: Session): ActiveGoal | undefined;
    /** 当前 session 的 active goal（仅读 meta，不查 registry）。 */
    get(session: Session): ActiveGoal | undefined;
    /**
     * 取 session.history 中最近一次（按 append 顺序）的 goal-result 终态项。
     *
     * 用于无参 `/goal` 的 recap 面板：在没有 active goal 时把最后一次达成 /
     * 不可达的目标 surface 出来，对齐 cc `/goal` 的 banner 行为
     * （`✔ Goal achieved` + Goal: + stats，Esc to dismiss）。
     *
     * 实现层只读 history、不写副作用——便于 panel 直接订阅。
     */
    getLatestResult(session: Session): GoalResultItem | undefined;
}
/** condition 字符长度软上限；附件正文独立传递，不计入该额度。 */
export declare const GOAL_CONDITION_MAX_CHARS = 8000;
/** scopeId 前缀；所有 goal hook 的 scope 都以此打头。 */
export declare const GOAL_SCOPE_PREFIX = "goal:";
/** Goal 本地日志事件名。 */
export declare const GOAL_METRICS: {
    readonly SET: 'cbc_goal_set';
    readonly CLEARED: 'cbc_goal_cleared';
    readonly ACHIEVED: 'cbc_goal_achieved';
    readonly MET: 'cbc_goal_met';
    readonly FAILED: 'cbc_goal_failed';
    readonly EVALUATION_FAILED: 'goal_evaluation_failed';
    readonly MISSING_REASON: 'goal_evaluation_missing_reason';
    readonly RESTORED: 'cbc_goal_restored_on_resume';
    readonly PAUSED_ON_RESTORE: 'cbc_goal_paused_on_restore';
    readonly PAUSED_ON_EXIT: 'cbc_goal_paused_on_exit';
};
export type GoalMetricName = typeof GOAL_METRICS[keyof typeof GOAL_METRICS];
/** Goal metric 发送通道。生产由 service 注入实现，单测可换 spy。 */
export interface GoalMetricSink {
    record(name: GoalMetricName, payload?: Record<string, unknown>): void;
}
/**
 * Goal 文案表。集中所有面向用户的英文 string 以便未来 i18n / 个性化。
 * 都是 `(args) => string` 形式，便于参数化。
 */
export interface GoalMessages {
    usage(): string;
    tooLong(actual: number, max: number): string;
    hooksDisabled(): string;
    cleared(prev: string): string;
    set(condition: string): string;
    clearedOnly(prev: string): string;
    noGoal(): string;
    active(condition: string): string;
    paused(condition: string): string;
    resumed(condition: string): string;
    achieved(reason?: string): string;
    impossible(reason?: string): string;
}
/**
 * 可替换的策略层。集中所有可变常量与小算法，便于：
 *   - 测试时注入 stub policy 控制行为；
 *   - 未来切换文案 / scope 命名规则 / prompt 模板时不动 service。
 */
export interface GoalServicePolicy {
    maxConditionChars: number;
    scopeIdFor(sessionId: string): string;
    /**
     * 构造发给 stop-condition evaluator 的 user prompt。
     *
     * @param goal 当前 active goal（含 condition、createdAt 等上下文）
     *
     * 接收整个 goal 而不仅是 condition，是为了让 prompt 能告知 evaluator
     * "评估窗口"——只看 goal 设置之后的对话，避免被同 session 中上一个 goal
     * 的成功响应误判（实测在国内 deepseek 等网关上很容易出现"刚 set 完
     * 立刻 achieved"的现象）。
     */
    buildStopConditionPrompt(goal: ActiveGoal): string;
    /**
     * 构造 `/goal <condition>` 设置完成后立即下发给 agent 的"启动消息"。
     *
     * 设计原因（与 Claude Code 行为对齐）：
     *   - cc 的 `/goal` 设置后会立即 kick off agent run，而我们之前的实现只
     *     注册了 Stop hook 等待用户下次输入触发 agent，导致表现"什么都没发生"；
     *   - 把启动文案抽到 policy，方便 i18n 与单测断言。
     *
     * 返回 falsy（''/null/undefined）表示"不要 kick off"——给业务侧（或测试）
     * 一个关闭自动启动的旁门。
     */
    buildKickoffMessage(condition: string): string;
    messages: GoalMessages;
}
/** Hook callback 类型别名，方便 utils 引用。 */
export type GoalPromptHookCallback = NonNullable<PromptHookDefinition['onResult']>;
/** 内部使用：onResult 收到的回调入参。 */
export type GoalPromptHookResult = PromptHookResult;
/**
 * `/goal` 命令各种状态文案的"事件类型"枚举。
 *
 * 后端 GoalServiceImpl 把每条状态文案 emit 到 history 时同时挂上结构化的
 * `providerData.goalStatus`，让 Web UI / 其它 ACP 客户端拿到**与 locale
 * 无关**的事件 + 字段，自己用 i18n 字典渲染本地化文案。
 *
 * 列表与 `GoalServicePolicy.messages` 一一对应，方便后续新增字段时机械同步。
 */
export type GoalStatusKind = 'usage' | 'too-long' | 'hooks-disabled' | 'set' | 'set-replaced' | 'cleared' | 'no-goal' | 'active' | 'paused' | 'resumed';
export interface GoalStatusPayload {
    kind: GoalStatusKind;
    /** set / set-replaced / active / paused / resumed 携带新条件 */
    condition?: string;
    /** set-replaced / cleared 携带被替换/被清除的旧条件 */
    prev?: string;
    /** too-long 错误诊断字段 */
    actual?: number;
    max?: number;
    /** set / active / paused 携带 goal.createdAt，给 Web UI 输入框 elapsed 用 */
    createdAt?: number;
    /** paused 携带冻结时刻，给 Web UI 冻 elapsed */
    pausedAt?: number;
}
