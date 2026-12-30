import { type AgentInputItem } from '../../../cbc-shared/node/index.js';
import type { ExecutionHistoryBudget } from './session-protocol';
/**
 * Soft diagnostic warning threshold for active-segment UTF-8 JSONL bytes during
 * `loadMode: 'execution'` (#238405). Execution restore no longer rejects by default;
 * crossing this threshold logs pure-numeric byte-distribution diagnostics instead.
 */
export declare const EXECUTION_HISTORY_WARN_BYTES: number;
/** Soft diagnostic warning threshold for active-segment item count during `loadMode: 'execution'` (#238405). */
export declare const EXECUTION_HISTORY_WARN_ITEMS = 50000;
export type ExecutionBoundaryKind = 'compact' | 'clear' | 'legacy-compact';
export type ExecutionTerminationReason = 'compact_boundary' | 'clear_boundary' | 'rewind_branch';
export interface ResolvedExecutionHistoryBudget {
    readonly maxBytes?: number;
    readonly maxItems?: number;
}
export interface ExecutionRestoreTypeStat {
    readonly count: number;
    readonly bytes: number;
}
export interface ExecutionRestoreDiagnostics {
    readonly activeBytes: number;
    readonly rawActiveBytes: number;
    readonly activeItems: number;
    readonly maxLineBytes: number;
    readonly skippedSidebandItems: number;
    readonly skippedSidebandBytes: number;
    readonly trimmedSidebandItems: number;
    readonly trimmedSidebandBytes: number;
    readonly exceedsSoftThreshold: boolean;
    readonly bytesByType: Record<string, ExecutionRestoreTypeStat>;
}
export interface ExecutionRestoreTrackerOptions {
    readonly budget?: ExecutionHistoryBudget;
    readonly stripDisplaySideband?: boolean;
}
export interface ExecutionItemTrimResult {
    readonly item: AgentInputItem;
    readonly trimmedBytes: number;
    readonly trimmed: boolean;
}
/**
 * Resolve optional explicit hard budget overrides for `loadMode: 'execution'` (#238405).
 * When omitted, both dimensions stay `undefined` (no default fail-closed hard ceiling).
 */
export declare function resolveExecutionHistoryBudget(budget?: ExecutionHistoryBudget): ResolvedExecutionHistoryBudget;
/**
 * Determine whether a display-only custom item can be skipped during headless execution restore (#238405).
 * TUI `/resume` leaves `stripDisplaySideband` false so resumed bubbles keep `turn-metrics`.
 */
export declare function isExecutionSkippableSidebandItem(item: AgentInputItem, stripDisplaySideband: boolean): boolean;
/**
 * Strip UI/ACP-only sideband fields from `function_call_result` items during headless execution
 * restore (`stripDisplaySideband: true`) without touching any model-visible fields (`content`,
 * `tool_calls`, `arguments`, `output`) so Prompt Cache prefixes stay byte-for-byte identical,
 * while leaving CLI / TUI paths (`stripDisplaySideband: false`) untouched (#238405).
 */
export declare function trimExecutionHistoryItem(item: AgentInputItem, stripDisplaySideband: boolean): ExecutionItemTrimResult;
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
    /** Fast pre-JSON.parse byte check when an explicit `executionBudget.maxBytes` is configured. */
    assertBytesWithinBudget(lineBytes: number): void;
    /** Skip execution-irrelevant display sideband items (e.g. `turn-metrics` on headless Server). */
    shouldSkipActiveItem(item: AgentInputItem, lineBytes: number): boolean;
    /** Trim execution-irrelevant UI sideband fields and record active-segment accounting. */
    admitActiveItem(item: AgentInputItem, lineBytes: number): AgentInputItem;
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
    /** Pure-numeric restore size & trimming summary for soft-threshold diagnostic logging (#238405). */
    getDiagnostics(): ExecutionRestoreDiagnostics;
}
/**
 * Stateful 3-phase tracker for `loadMode: 'execution'` reverse deserialization (#226240 / #238405):
 * - Avoids imposing a default fail-closed byte/item ceiling; enforces `SessionHistoryBudgetExceededError`
 *   only when an explicit `executionBudget` is provided, and collects pure-numeric diagnostics for soft warnings.
 * - Trims execution-unused UI sideband payloads without touching model-visible fields (preserving Prompt Cache).
 * - Skips abandoned rewind/edit-resend branches until the kept ancestor ID is reached, and stops
 *   immediately when the active chain terminates at a parentless root fork or effective boundary.
 * - Recovers pre-boundary `user-context` / `current-context` for legacy JSONL files lacking persisted
 *   `providerData.retainedUserContext` / `retainedCurrentContext`.
 */
export declare function createExecutionRestoreTracker(filePath: string, optionsOrBudget?: ExecutionRestoreTrackerOptions | ExecutionHistoryBudget): ExecutionRestoreTracker;
//# sourceMappingURL=session-execution-restore.d.ts.map