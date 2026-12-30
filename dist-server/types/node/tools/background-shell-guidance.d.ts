/** Shared model guidance for explicit and promoted Bash/PowerShell tasks. */
export declare const BACKGROUND_COMPLETION_GUIDANCE: string;
export declare function backgroundTaskStopGuidance(taskId: string): string;
export declare function backgroundAgentStopGuidance(taskId: string): string;
/**
 * Compact handle reminder carried through `ToolResult.context`.
 *
 * PTC/REPL scripts routinely return only a subset of a tool result, dropping the
 * `taskId` from the model's visible result. Context hints are collected by the
 * REPL worker and reattached to the outer tool result, so the handle survives
 * regardless of what the script returns.
 */
export declare function backgroundTaskHandleContextHint(taskIds: string | readonly string[]): string;
export declare const BACKGROUND_SHELL_GUIDANCE: string;
