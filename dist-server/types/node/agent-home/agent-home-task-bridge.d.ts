/**
 * 同事任务桥接：只把**可转交的阻塞交互**（普通卡片、自动审查审批、
 * 权限询问，以及紧邻阻塞前的必要上下文）回传给发起或活跃主会话；不再把同事普通执行过程
 * 或普通回合结束时的 assistant 文本自动封装成「同事说」刷屏。
 * 早于这条 job 的历史只做基线，不回放；交出去之后才出现的阻塞条目，第一次看见也寄回。
 * 显式归属任务失败或中断只补一句。
 * 打断、批准、填卡片写进同事收件箱，由同事进程沿同一条收件链路执行。
 * AskUserQuestion 只在原会话等用户回答，不转发给分身。
 */
import { type AgentHomeChannelMessage, type AgentHomeDirectoryFile } from './agent-home-directory';
export interface OriginAskOption {
    label: string;
    description?: string;
}
export interface OriginAskQuestion {
    question: string;
    header?: string;
    options: OriginAskOption[];
}
/** 发起侧能直接答的提问卡。题干和选项来自同事会话上的 AskUserQuestion。 */
export interface OriginAskCard {
    type: 'ask';
    entryId?: string;
    jobId?: string;
    questions: OriginAskQuestion[];
}
export declare function askCardFromToolRaw(raw: {
    name?: string;
    arguments?: unknown;
}): OriginAskCard | undefined;
export declare function answersForAskCard(value: string, questions: readonly {
    question?: string;
}[]): Record<string, string>;
/**
 * DeferExecuteTool 的参数是 { toolName, params }：真正要展示 / 解析的内容在 params 里。
 * 保留 toolName，卡片才看得出实际是哪个工具。
 */
export declare function deferredToolArguments(value: Record<string, unknown> | undefined): Record<string, unknown> | undefined;
export declare function toolArguments(value: unknown): Record<string, unknown> | undefined;
export interface TaskBridgeEntry {
    id: string;
    kind: 'text' | 'widget' | 'auto-review-approval' | 'local-tool-permission';
    message: Record<string, unknown>;
    /** 条目时间（ms）。早于 job 创建时间的算旧历史，不回放。 */
    at?: number;
}
export interface TaskBridgeMail {
    messageId: string;
    text: string;
    summary: string;
}
export type TaskBridgeControl = {
    privateData?: true;
} & ({
    method: 'interrupt';
} | {
    method: 'resolveApproval';
    id: string;
    decision: 'allow' | 'allowAll' | 'deny' | 'rejectAndExitPlan';
} | {
    method: 'respondToWidget';
    entryId: string;
    value: string;
    userReply?: true;
} | {
    method: 'dismissWidget';
    entryId: string;
    userReply?: true;
});
interface BridgeState {
    baseline: string[];
    sent: Record<string, string>;
    closed: boolean;
    /** 是否已经做过首次基线初始化（避免空基线在下一轮误吞新条目）。 */
    initialized?: boolean;
    /** 已经发过几次失败/中断通知：每次通知的信件 id 都要不同，否则收件箱判重会吞掉后一封。 */
    closures?: number;
}
export interface ProjectTaskBridgeOptions {
    /**
     * 默认 false：Task Bridge 只桥接真正需要用户/分身介入的阻塞交互（widget / 审批 / 权限请求），
     * 不再把同事普通执行过程或普通回合结束时的 assistant 文本自动封装成「同事说」刷给分身。
     * 仅显式传 true 时才投影合格回合的终态文本。
     */
    includeText?: boolean;
    /** true = 普通助手文本仅在主会话分身发起的 1:1 来信回合里回传（屏蔽频道/任务/无主自动汇报）。 */
    onlyMainDmText?: boolean;
    /** 默认主智能体（分身）身份，用于区分「分身私聊我」与「其他同事私聊我」。 */
    mainAgent?: {
        id?: string;
        name?: string;
    };
}
export declare function projectTaskBridgeEntry(item: unknown): TaskBridgeEntry | undefined;
/**
 * 按回合投影：
 * - 阻塞交互（widget / auto-review-approval / local-tool-permission）不受回合类型限制，
 *   且会自动附带本回合紧邻前文作为上下文，确保审批/问答闭环不断裂、不卡死。
 * - 普通助手文本默认不再自动桥接（同事主动汇报走 MessageColleague，频道任务走确定性任务事件）；
 *   即使显式开启 `includeText: true`，也过滤用户 1:1、频道回合、同事互聊、中间过程碎语、
 *   以及本回合已通过显式工具汇报的收尾旁白，且每回合最多只留 1 条终态回复。
 */
export declare function projectTaskBridgeEntries(history: readonly unknown[], options?: ProjectTaskBridgeOptions): TaskBridgeEntry[];
export declare function isUserQuestionCard(message: Record<string, unknown>): boolean;
export declare function planTaskBridgeRelay(input: {
    fromAgentId: string;
    fromName?: string;
    entries: readonly TaskBridgeEntry[];
    state?: BridgeState;
    outcome?: 'failed' | 'interrupted';
    /**
     * job 创建时间（ms）。缺省时第一次看见的历史整段做基线。
     * 有创建时间时，只有能证明早于它的条目做基线；没有时间戳的不算旧历史。
     */
    openedAt?: number;
    /**
     * job 又在跑了（重启 / 被叫醒后回到 working）。失败或停止关掉的桥必须重新打开：
     * 同一个 job id 会复用，不重开的话这位同事之后的回复、卡片和审批永远到不了主会话。
     */
    active?: boolean;
}): {
    state: BridgeState;
    mails: TaskBridgeMail[];
};
export declare function formatTaskBridgeControl(control: TaskBridgeControl): string;
export declare function parseTaskBridgeControl(text: string): TaskBridgeControl | undefined;
export declare function applyTaskBridgeControl(session: {
    abortController?: {
        abort: (reason?: unknown) => void;
    };
    meta?: Record<string, unknown>;
}, control: TaskBridgeControl): void;
export declare function settleTaskBridgeApproval(control: Extract<TaskBridgeControl, {
    method: 'resolveApproval';
}>, pending: {
    callId: string;
    approve: (decision: 'allow' | 'allowAll') => void;
    reject: (decision: 'deny' | 'rejectAndExitPlan') => void;
} | undefined): boolean;
/** 卡片的答案按房间规则落成一条引用它的用户发言，对话框据此算已答。 */
export declare function answerTaskBridgeWidget(homeDir: string, entryId: string, value: string): Promise<boolean>;
/** 打断、批准、填卡片写进同事收件箱，由同事进程沿同一条收件链路执行。 */
export declare function postTaskBridgeControl(homeDir: string, jobId: string, control: TaskBridgeControl): Promise<void>;
/**
 * 用户在频道里对交出去的活做决定：引用卡片是填卡或批准，正文若已是控制信封则原样转发。
 * 普通闲聊不写收件箱。
 */
export declare function taskBridgeControlForUserSpeech(input: {
    text: string;
    replyTo?: string;
    mentionAgentIds?: readonly string[];
    messages: readonly AgentHomeChannelMessage[];
    directory: AgentHomeDirectoryFile;
}): {
    jobId: string;
    control: TaskBridgeControl;
} | undefined;
/** 把上面的决定写进同事 job 收件箱。没有可识别的决定时什么都不写。 */
export declare function forwardTaskBridgeUserSpeech(input: {
    homeDir: string;
    channelId: string;
    text: string;
    replyTo?: string;
    mentionAgentIds?: readonly string[];
    directory: AgentHomeDirectoryFile;
}): Promise<void>;
/**
 * 主会话自己的 ACP 审批弹窗或提问卡：允许、拒绝、回答写成同事收件箱里的控制。
 * 正文不是控制信封也发。同事进程自己点的那一下不写第二封。
 * 对不上同事会话、也不是已经寄回的那条 call，什么都不写。
 */
export declare function forwardTaskBridgeAcpDecision(input: {
    sessionId: string;
    toolCallId: string;
    decision: 'allow' | 'deny' | 'allowAll' | 'rejectAndExitPlan';
    answers?: Record<string, string | string[]>;
    toolName?: string;
    homeDir?: string;
}): Promise<boolean>;
/**
 * 停止按钮停的是交出去的同事 job 时，写一条 interrupt。
 * 已经停过的不再写，避免下次拉起时把旧打断再执行一遍。
 */
export declare function postHandedOffJobInterrupt(input: {
    homeDir: string;
    jobId: string;
    originSessionId?: string;
    lifecycle?: string;
}): Promise<boolean>;
export interface RelayColleagueHistoryOptions {
    /**
     * false = 只回传阻塞态卡片/审批，不回传普通文本（同事说）。
     * 工具执行回调（tool-manager）和等待授权态（WAITING_FOR_*）应传 false，
     * 避免把多步工具调用的中间碎语逐条刷进分身。
     */
    includeText?: boolean;
}
export declare function relayColleagueHistory(session: {
    id: string;
    history?: readonly unknown[];
    pendingBridgeEntries?: readonly TaskBridgeEntry[];
    meta?: Record<string, unknown>;
}, homeDir?: string, options?: RelayColleagueHistoryOptions): Promise<void>;
export {};
