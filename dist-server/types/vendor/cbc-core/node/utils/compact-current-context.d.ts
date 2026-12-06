import type { AgentInputItem } from '../../../cbc-shared/node/index.js';
/** Return the latest standalone host block verbatim; newer blocks replace the whole snapshot. */
export declare function extractCurrentContextFromCompactHistory(history: AgentInputItem[]): string | undefined;
/** Prepare from the old active branch; publish the bounded snapshot only after commit. */
export declare function prepareCurrentContextForCompactBoundary(history: AgentInputItem[], boundary: AgentInputItem, options: {
    lastMessageId?: string;
    hasCompactedHistory?: boolean;
}): () => void;
//# sourceMappingURL=compact-current-context.d.ts.map