import { Session } from '../session/session-protocol';
import type { CompactCandidate } from './compact-history-writer';
import { CompactStrategyBase } from './compact-strategy-base';
import { type CompactComputeInput, CompactStrategyContext, ContextCompactSummarizeOptions } from './context-protocol';
/** MaxToken 计算结果：`summary` 是广播给前端的摘要正文（LLM 摘要去掉外层包裹，兜底时同 content）。 */
export interface MaxTokenCompactCandidate extends CompactCandidate {
    readonly summary: string;
}
/**
 * MaxToken 压缩策略：复用同一条摘要、工程兜底与续跑链路处理自动保护和模型主动请求。
 *
 * 触发条件：EMERGENCY_AUTO 或 MODEL_REQUEST。
 *
 * 流程：
 * 1. Smart context trimming: scan from newest to oldest, stop at boundary markers
 * 2. Call contextSummary Agent with MAX_TOKEN_USER_PROMPT
 * 3. On content_filter: use the local fallback immediately. On other failures: truncate the last tool-result batch and retry once while preserving call/result pairing
 * 4. On second failure (incl. summary request's own PTL 400): engineering-compact fallback
 *    (takeRecentRounds + HistoryEngineeringCompactor, no LLM), write back and continue.
 *    This path may be triggered by proactive auto-compact, which does NOT go through
 *    handlePtlError — so we must self-heal here rather than rely on PTL truncation.
 * 5. If the fallback also yields nothing: return false without touching history
 *
 * Steps 1-4 are the side-effect-free {@link MaxTokenCompactStrategy.compute}; the result is
 * written through {@link CompactStrategyBase.commitCandidate}.
 */
export declare class MaxTokenCompactStrategy extends CompactStrategyBase {
    readonly name = "MaxToken";
    readonly priority = 2000;
    canHandle(ctx: CompactStrategyContext): boolean;
    execute(session: Session, options: ContextCompactSummarizeOptions, ctx: CompactStrategyContext): Promise<boolean>;
    /**
     * 把压缩上限写成一条不进模型、不进 ACP 显示的终态记录。
     * 重开会话时本地历史投影靠它把这一轮收成 cancelled，并带回 cancelReason。
     * 缺身份时不写：空 parentId / requestId 过不了 durable terminal 的非空校验，
     * 半条记录比没有更难排查。
     */
    private persistCompactLimitTerminalState;
    /**
     * 计算阶段：智能边界裁剪 → contextSummary 摘要 → 截断最后一批工具结果后重试一次 →
     * 无 LLM 的工程压缩兜底（摘要请求自身 PTL 400 时也走这里）。
     *
     * 只产出候选结果：不修改 `session.history` / `lastMessageId`、不写存储。
     * 摘要失败时若压缩已被取消（`isCompressing` 被清或 signal 已 abort），不重试也不兜底，返回 undefined。
     * 裁剪结果为空时抛错，由路由器统一收口。
     */
    compute(session: Session, input: CompactComputeInput, engineeringOnly?: boolean, signal?: AbortSignal): Promise<MaxTokenCompactCandidate | undefined>;
    /**
     * 清理 MaxToken 压缩为中断旧主流而设置的内部 abort 标记。
     */
    private clearCompactionAbortMarker;
    /**
     * Smart boundary trim for MaxInputToken scenario.
     */
    private smartTrimHistoryForMaxToken;
    private isSystemWarningItem;
    /**
     * Placeholder text used to replace tool result output when trimming
     * history for retry. Keeps the function_call / function_call_output
     * pairing intact so the conversation structure remains valid.
     */
    private static readonly TOOL_OUTPUT_TRUNCATED_PLACEHOLDER;
    /**
     * Trim the last tool-call round from history to reduce token count
     * before a summarisation retry.
     *
     * Strategy (scanned from the tail):
     *
     * 1. **Locate the last tool result** — walk backwards from the tail,
     *    keeping every item as-is (user / assistant / function_call), until
     *    the first `function_call_result` / `function_call_output` is found.
     *    No items are deleted in this phase. If no tool result exists in
     *    history, return undefined (nothing to trim).
     *
     *    Rationale: items between the tail and the last tool result (typically
     *    error messages, post-compact "Please continue..." injections, or
     *    partial assistant replies) are usually small in token count compared
     *    to a tool output, and removing them risks breaking required pairing
     *    (e.g. a function_call without its result, an isCompactInternal
     *    pairing the summary divider). Leave them alone — only the heavy
     *    tool outputs are worth trimming.
     *
     * 2. **Truncate the tool result batch** — once a tool result is found,
     *    walk backwards through the contiguous batch. For every
     *    `function_call_result` / `function_call_output`, replace its
     *    `output` with a short placeholder. The corresponding `function_call`
     *    items are kept as-is so the call/result pairing stays intact. Stop
     *    when a non-tool-call item (user / assistant text) is reached.
     */
    private removeLastToolResultFromHistory;
    /**
     * 对给定历史发起一次 contextSummary 请求。摘要模型只看 `runOneTime` 的入参，
     * 不读 `session.history`，因此这里不改写会话历史。
     */
    private runContextSummary;
}
//# sourceMappingURL=max-token-compact-strategy.d.ts.map