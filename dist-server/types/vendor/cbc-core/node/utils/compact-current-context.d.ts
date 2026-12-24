import type { AgentInputItem } from '../../../cbc-shared/node/index.js';
/** Return the latest standalone host block verbatim; newer blocks replace the whole snapshot. */
export declare function extractCurrentContextFromCompactHistory(history: AgentInputItem[]): string | undefined;
/** Bind a recovered pre-boundary current-context onto a cold-restored compact boundary. */
export declare function setCurrentContextForCompactBoundary(boundary: AgentInputItem, context: string): void;
/** Resolve the latest pre-compact current-context snapshot on the active branch after any `/clear`. */
export declare function resolveCurrentContextForCompactBoundary(history: AgentInputItem[], options: {
    lastMessageId?: string;
    hasCompactedHistory?: boolean;
}): string | undefined;
/** Prepare from the old active branch; publish the bounded snapshot only after commit. */
export declare function prepareCurrentContextForCompactBoundary(history: AgentInputItem[], boundary: AgentInputItem, options: {
    lastMessageId?: string;
    hasCompactedHistory?: boolean;
}): () => void;
//# sourceMappingURL=compact-current-context.d.ts.map