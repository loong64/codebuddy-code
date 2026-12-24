import type { AgentInputItem } from '../../../cbc-shared/node/index.js';
import type { ExecutionHistoryBudget } from './session-protocol';
/** Active-segment UTF-8 JSONL byte ceiling for `loadMode: 'execution'` (#226240). */
export declare const DEFAULT_EXECUTION_HISTORY_MAX_BYTES: number;
/** Active-segment item ceiling for `loadMode: 'execution'` (#226240). */
export declare const DEFAULT_EXECUTION_HISTORY_MAX_ITEMS = 50000;
export type ExecutionBoundaryKind = 'compact' | 'clear' | 'legacy-compact';
export type ExecutionTerminationReason = 'compact_boundary' | 'clear_boundary' | 'rewind_branch';
export interface ResolvedExecutionHistoryBudget {
    readonly maxBytes: number;
    readonly maxItems: number;
}
export declare function resolveExecutionHistoryBudget(budget?: ExecutionHistoryBudget): ResolvedExecutionHistoryBudget;
/**
 * Classify whether a persisted item is a valid context truncation boundary for execution restore.
 * Plain user text containing `<cb_summary>` or `data-role="compact-summary"` is never treated as a boundary.
 */
export declare function classifyExecutionBoundary(item: AgentInputItem): ExecutionBoundaryKind | null;
export interface ExecutionRestoreTracker {
    /** True while skipping abandoned branch entries between a fork notice and its kept ancestor. */
    isSkippingAbandoned(): boolean;
    /** Cheap pre-JSON.parse filter while skipping an abandoned fork segment. */
    lineMayMatchSeekTarget(trimmedLine: string): boolean;
    /**
     * Check whether `item` reaches the kept ancestor targeted by the current abandoned-branch skip.
     * Returns `true` and exits skip mode when matched so normal Phase 1 processing resumes on `item`.
     */
    tryResumeAtSeekTarget(item: AgentInputItem): boolean;
    /** Fast pre-JSON.parse byte check so an oversized active line is rejected before allocation. */
    assertBytesWithinBudget(lineBytes: number): void;
    /** Enforce active-segment byte & item ceilings before admitting an item into Phase 1 history. */
    recordActiveItem(lineBytes: number): void;
    /**
     * Check whether `item` (just pushed to `collectedReversed`) terminates Phase 1 on the active branch
     * or starts skipping an abandoned branch before a `resend-fork-notice`.
     * Returns `true` when reverse scan should switch to lightweight Phase 2 pre-boundary scanning.
     */
    tryTruncateAtItem(item: AgentInputItem, collectedReversed: readonly AgentInputItem[]): boolean;
    /** Cheap pre-JSON.parse filter for Phase 2 pre-boundary legacy context recovery. */
    lineMayCarryPreBoundaryContext(trimmedLine: string): boolean;
    /** Inspect a pre-boundary line that passed `lineMayCarryPreBoundaryContext` to recover legacy context. */
    inspectPreBoundaryItem(item: AgentInputItem): void;
    /** Bind recovered legacy pre-boundary context onto the final boundary object inside `restoredItems`. */
    bindRecoveredContext(restoredItems: readonly AgentInputItem[]): void;
    /** Telemetry classification for the active boundary that terminated Phase 1, if any. */
    getTerminationReason(): ExecutionTerminationReason | undefined;
}
/**
 * Stateful 3-phase tracker for `loadMode: 'execution'` reverse deserialization (#226240):
 * - Enforces deterministic active-segment OOM budget (bytes & items) without counting pre-boundary
 *   or abandoned-branch lines.
 * - Skips abandoned rewind/edit-resend branches until the kept ancestor ID is reached, and stops
 *   immediately when the active chain terminates at a parentless root fork or effective boundary.
 * - Recovers pre-boundary `user-context` / `current-context` for legacy JSONL files lacking persisted
 *   `providerData.retainedUserContext` / `retainedCurrentContext`.
 */
export declare function createExecutionRestoreTracker(filePath: string, budgetOverride?: ExecutionHistoryBudget): ExecutionRestoreTracker;
//# sourceMappingURL=session-execution-restore.d.ts.map