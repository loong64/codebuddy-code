import type { AgentManager } from '../agent/agent-protocol';
import type { Session } from '../session/session-protocol';
/** Whether a canonical model id uses the GPT-specific proactive-compaction policy. */
export declare function isGptProactiveCompactModel(modelId: string | undefined): boolean;
/**
 * Resolve a runtime model alias for policy selection without treating the
 * token-budget fallback as the active model when an explicit id is unknown.
 */
export declare function resolveProactiveCompactPolicyModelId(agentManager: Pick<AgentManager, 'resolveModel'>, session: Pick<Session, 'requestOptions' | 'options'>, fallbackModelId: string): Promise<string>;
/** Remove Compact call/result pairs from a model or summary input without touching raw history. */
export declare function filterCompactToolRecords<T>(items: readonly T[]): T[];
/** Append one status block to the latest tool result while preserving every earlier input item. */
export declare function appendContextStatusToLastToolResult<T>(items: readonly T[], usageRatio: number, modelId?: string): {
    items: T[];
    callId?: string;
    changedItem?: T;
};
//# sourceMappingURL=model-requested-compact.d.ts.map