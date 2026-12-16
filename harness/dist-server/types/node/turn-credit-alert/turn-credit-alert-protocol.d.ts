import type { Session } from '../../vendor/cbc-core/node/index.js';
import { type TurnCreditAlertMeta, type TurnCreditAlertPolicy } from '../../workspace/product/lib/common/index.js';
export { TURN_CREDIT_ALERT_PREFERENCE_METHOD } from '../../workspace/product/lib/common/index.js';
/**
 * 单轮对话积分消耗上限提醒（#85604）。
 *
 * 启用边界：宿主在 prompt `_meta[TURN_CREDIT_ALERT_META_KEY]` 声明能力的轮次才启用；
 * 当前只有 WorkBuddy 新对话引擎本地会话会声明。未声明的轮次（旧 MainContentCore、
 * CodeBuddy Code CLI、其他宿主）账本只记总量，Hook 完全不拦截。
 */
export declare const TurnCreditLedger: unique symbol;
/** 已声明能力的轮次状态；只由 TurnCreditLedger 持有、由 Hook 推进。 */
export interface TurnCreditAlertTurn {
    readonly turnKey: string;
    /** 宿主声明；同一轮次被再次声明或收到偏好推送时更新（#85604 §7） */
    declaration: TurnCreditAlertMeta;
    /** 每轮首次检查时解析一次并缓存，失败按关闭处理 */
    policy?: Promise<TurnCreditAlertPolicy | undefined>;
    /** 下一个提醒点；undefined 表示尚未解析策略 */
    nextAlertAt?: number;
    /** 用户已选择「继续」：本轮不再提醒（产品口径），直到下一轮重新开始 */
    acknowledged?: boolean;
    /**
     * 声明被宿主更新后置位：下次检查拿到新策略时按「当前累计 + 新阈值」重算提醒点，
     * 不追溯已确认过的提醒（#85604 需求 §7「从下一次提醒判定起生效」）。
     */
    rebaseNextAlertAt?: boolean;
    /** 当前审批决策（single-flight），并行工具共享同一结果 */
    inflight?: Promise<TurnCreditAlertDecision>;
    /** 用户已选择中断，本轮后续工具一律拒绝 */
    stopped: boolean;
    /** 轮次已结束（prompt 收口），迟到的工具调用不再提醒 */
    ended: boolean;
}
export type TurnCreditAlertDecision = 'continue' | 'interrupt';
export interface TurnCreditLedger {
    /** 累加本轮积分并返回累计值（保留两位小数，与 usage_update 的 roundCredit 同口径） */
    add(turnKey: string, amount: number): number;
    getTotal(turnKey: string): number;
    /** 宿主声明了能力的轮次在 admission 时调用；同一轮次重复调用按最新声明刷新（#85604 §7） */
    beginTurn(turnKey: string, declaration: TurnCreditAlertMeta): void;
    /** prompt 收口；只关闭提醒，不清总量（终态 usage_update 晚于收口仍需累计） */
    endTurn(turnKey: string): void;
    /**
     * 宿主推送最新用户偏好（#85604 需求 §7）：失效本轮策略缓存并按新阈值重算提醒点。
     * 返回是否命中活跃轮次（轮次已结束或不存在时返回 false，不影响其它轮次）。
     */
    updateDeclaration(turnKey: string, declaration: TurnCreditAlertMeta): boolean;
    /** 返回已声明能力且未结束的轮次 */
    getActiveTurn(turnKey: string): TurnCreditAlertTurn | undefined;
}
export declare const TurnCreditAlertApprovalService: unique symbol;
export interface TurnCreditAlertApprovalRequest {
    session: Session;
    /** 必须是已推送过 tool_call 的真实 id，否则客户端审批卡等不到配对 */
    callId: string;
    toolName: string;
    total: number;
    threshold: number;
    signal?: AbortSignal;
}
export interface TurnCreditAlertApprovalService {
    requestApproval(request: TurnCreditAlertApprovalRequest): Promise<TurnCreditAlertDecision>;
}
/** 合成审批项 providerData 标记，acp-agent 据此投影审批元数据并收敛选项 */
export declare const TURN_CREDIT_ALERT_APPROVAL_MARKER = "codebuddy.ai/turnCreditAlertApproval";
/** 合成审批项 providerData 中的触发详情：{ total, threshold } */
export declare const TURN_CREDIT_ALERT_DETAILS_KEY = "codebuddy.ai/turnCreditAlert";
/** 投影到 requestPermission toolCall._meta，宿主按既有 highCredit 链路渲染 */
export declare const TURN_CREDIT_ALERT_APPROVAL_META: Readonly<{
    policyId: "turn-credit-alert";
    category: "highCredit";
    kind: "turnCredit";
    scope: "once";
}>;
/**
 * 宿主审批（Harness `canUseTool` metadata → requestPermission toolCall._meta）的展示元数据，
 * 与 acp-agent 对 ACP requestPermission 的投影同形。
 */
export declare function buildTurnCreditAlertPermissionMetadata(details: {
    total: number;
    threshold: number;
}): Record<string, unknown>;
/**
 * 审批不设超时（#85604 需求：卡片永久停留，系统不得主动中断用户任务）。
 * 唯一撤回路径是会话 abort（用户点停止 / 会话关闭 / 应用退出），按中断处理。
 */
export declare const TURN_CREDIT_ALERT_LOG_PREFIX = "[cbc-kw=ACP] [TurnCreditAlert]";
/**
 * 轮次键：子代理继承主 turn 的 rootRequestId，主会话 rootRequestId 与 conversationRequestId 相同。
 * 与 AcpUsagePublisher 的积分归集键同源。
 */
export declare function resolveTurnKey(session: Pick<Session, 'meta' | 'conversationRequestId'> | undefined): string | undefined;
/**
 * 解析 prompt `_meta` 中的能力声明：键缺失返回 undefined（本轮不启用）；
 * 键存在但值非法时按「启用、跟随云配」处理，不抛异常。
 */
export declare function parseTurnCreditAlertMeta(meta: unknown): TurnCreditAlertMeta | undefined;
export declare function isTurnCreditAlertApproval(providerData: unknown): boolean;
