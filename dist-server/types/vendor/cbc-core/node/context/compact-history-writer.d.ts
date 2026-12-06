import type { AgentInputItem } from '../../../cbc-shared/node/index.js';
import type { Logger } from '@genie/telemetry';
import type { Session, SessionManager } from '../session/session-protocol';
import { type CompactHistorySnapshot } from './compact-history-admission';
import type { CompactType } from './context-protocol';
/**
 * 压缩策略计算阶段的产出：只描述“压缩后的上下文是什么”，不包含任何写入副作用。
 */
export interface CompactCandidate {
    /** 压缩边界正文：LLM 摘要（`<conversation_history_summary>` 等）或工程压缩的 `<cb_summary>`。 */
    readonly content: string;
    /** true 表示 LLM 摘要，false 表示工程压缩 / 无 LLM 兜底。 */
    readonly isSummary: boolean;
}
export interface CompactCommitOptions {
    readonly compactType: CompactType;
    readonly compactionId?: string;
}
export interface CompactCommitDeps {
    readonly sessionManager: Pick<SessionManager, 'addHistory'>;
    readonly logger: Pick<Logger, 'info' | 'warn'>;
}
/**
 * 压缩结果的唯一写入入口。
 *
 * 1. 由候选结果构造压缩边界（带 `isCompacted` 的 user 消息）；
 * 2. 经 `SessionManager.addHistory` 写入：落盘、发布、parent 链接、压缩序列号、
 *    上下文窗口切换、上下文用量估算与准入处理都在其 item processor 链里统一完成；
 * 3. 在历史写锁内提交或回滚压缩批次，再裁剪运行时 history（#82125）并保留会话标题。
 */
export declare function createCompactBoundary(session: Session, candidate: CompactCandidate, options: CompactCommitOptions): AgentInputItem;
/** Persist all result items through normal history admission, then trim once. */
export declare function commitCompactItems(session: Session, items: AgentInputItem[], original: readonly AgentInputItem[], options: CompactCommitOptions, deps: CompactCommitDeps, signal?: AbortSignal, expected?: CompactHistorySnapshot): Promise<void>;
/** Legacy single-summary adapter. */
export declare function commitCompactCandidate(session: Session, candidate: CompactCandidate, options: CompactCommitOptions, deps: CompactCommitDeps): Promise<boolean>;
//# sourceMappingURL=compact-history-writer.d.ts.map