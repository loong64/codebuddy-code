import type { AgentInputItem, UserMessageItem } from '../../../cbc-shared/node/index.js';
export type SessionForkBudgetReason = 'invalid_history' | 'budget_exceeded';
/** 超的哪一项预算。#204586：客户端要按明细给出可操作提示，不能只有通用文案。 */
export type SessionForkBudget = 'historyItems' | 'sourceBytes' | 'subagentEdges' | 'subagentNodes' | 'toolResultBytes' | 'toolResultFiles';
/** 预算记在哪一段上：主会话、子 Agent 图，还是持久化工具结果。 */
export type SessionForkBudgetScope = 'root' | 'subagentGraph' | 'toolResults';
export interface SessionForkBudgetExceeded {
    /** 宿主能否调大这一项（写入 error.data 供客户端判断是否值得提示用户）。 */
    readonly adjustable: boolean;
    readonly budget: SessionForkBudget;
    readonly limit: number;
    readonly scope: SessionForkBudgetScope;
    /** 触发项的身份：root / 子 Agent 的存储 id 或文件标签。 */
    readonly subject?: string;
    readonly value: number;
}
/**
 * 报错正文区分 root / 子 Agent / 工具结果，并带上实际值与上限。
 * 旧文案把包含主会话的统计写成 "Durable subagent graph"，误导排查方向（#204586）。
 */
export declare function sessionForkBudgetMessage(detail: SessionForkBudgetExceeded): string;
export declare class SessionForkGraphError extends Error {
    readonly reason: SessionForkBudgetReason;
    readonly budget?: SessionForkBudgetExceeded | undefined;
    constructor(message: string, reason?: SessionForkBudgetReason, budget?: SessionForkBudgetExceeded | undefined);
}
export declare function sessionForkBudgetExceededError(detail: SessionForkBudgetExceeded): SessionForkGraphError;
/** 子 Agent 图的节点数 / 边数硬上限超限：分叉可降级为仅复制主对话，不必整体失败。 */
export declare function isForkSubagentReferenceBudgetError(error: unknown): error is SessionForkGraphError & {
    readonly budget: SessionForkBudgetExceeded;
};
/** 标记由宿主选择的引用快照 fork；Core 不解释具体业务语义。 */
export declare const REFERENCE_SNAPSHOT_META_KEY = "codebuddy.ai/referenceSnapshot";
/** 标记仅供模型继承、但不应回放到会话界面的历史记录。 */
export declare const REFERENCE_SNAPSHOT_CONTEXT_KEY = "codebuddy.ai/referenceSnapshotContext";
export declare const REFERENCE_SNAPSHOT_BOUNDARY_KEY = "codebuddy.ai/referenceSnapshotBoundary";
/** 快照边界中已持久化的宿主声明名；用于按声明身份去重，而不是按正文猜测。 */
export declare const REFERENCE_SNAPSHOT_DECLARED_NAMES_KEY = "codebuddy.ai/referenceSnapshotDeclaredNames";
export declare function isReferenceSnapshotSession(meta: Readonly<Record<string, unknown>> | undefined): boolean;
export declare function isReferenceSnapshotContext(item: {
    providerData?: unknown;
}): boolean;
/** 仅显式边界标记拥有分隔语义，普通 meta 文本不得改变模型输入编排。 */
export declare function isReferenceSnapshotBoundary(item: AgentInputItem): boolean;
export declare function referenceSnapshotBoundaryDeclaredNames(item: AgentInputItem): readonly string[];
/** 冻结引用快照，不修改源会话，也不主动发送 prompt。 */
export declare function sealReferenceSnapshotHistory(history: AgentInputItem[], head: string | undefined, boundaryContent: readonly {
    type: 'input_text';
    text: string;
}[], declaredBlockNames?: readonly string[]): UserMessageItem;
//# sourceMappingURL=session-fork-guard.d.ts.map