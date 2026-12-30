import { Session } from '../session/session-protocol';
import type { CompactCandidate } from './compact-history-writer';
import { CompactStrategyBase } from './compact-strategy-base';
import { type CompactComputeInput, CompactStrategyContext, ContextCompactSummarizeOptions } from './context-protocol';
/** PreMessage 计算结果：额外携带工程压缩统计，供手动压缩的分界广播使用。 */
export interface PreMessageCompactCandidate extends CompactCandidate {
    readonly summary?: string;
    readonly engineering: {
        readonly originalItemCount: number;
        readonly estimatedTokens: number;
    };
}
/**
 * PreMessage 压缩策略：在发送用户消息前触发。
 *
 * 触发条件：PRE_MESSAGE_AUTO 或 USER_COMMAND（WorkBuddy / TUI 手动压缩）。
 *
 * 流程：
 * 1. Engineering compact (no LLM call)
 * 2. If tokens are small enough → replace history directly
 * 3. If still too large → LLM summary, then replace history
 * 4. If LLM fails → try truncate-then-compact fallback; if that fails,
 *    use the original engineering compact result as last resort
 *
 * Steps 1-4 are the side-effect-free {@link PreMessageCompactStrategy.compute}; the result is
 * written through {@link CompactStrategyBase.commitCandidate}.
 *
 * Does NOT abort current stream, does NOT send continue message by default.
 * The interceptor restores user input and lets the pipeline continue.
 */
export declare class PreMessageCompactStrategy extends CompactStrategyBase {
    readonly name = "PreMessage";
    readonly priority = 3000;
    canHandle(ctx: CompactStrategyContext): boolean;
    execute(session: Session, options: ContextCompactSummarizeOptions, ctx: CompactStrategyContext): Promise<boolean>;
    /**
     * 计算阶段：工程压缩 → 必要时 LLM 摘要 → 失败兜底。
     *
     * 只产出候选结果：不修改 `session.history`、不写存储。工程压缩本身抛错时向上抛出，
     * 由路由器统一收口。无正文时，手动压缩抛出 CompactEmptyHistoryError，其他触发方式返回 undefined。
     */
    compute(session: Session, input: CompactComputeInput, signal?: AbortSignal): Promise<PreMessageCompactCandidate | undefined>;
    /**
     * Core implementation of pre-message compaction: compute → commit → lifecycle.
     */
    private doPreMessageCompactionCore;
    /**
     * Run LLM summary on the engineering-compacted content for pre-message compact.
     */
    private runLlmSummaryForPreMessage;
}
//# sourceMappingURL=pre-message-compact-strategy.d.ts.map