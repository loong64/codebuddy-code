import { CronTask, JitterConfig, ParsedCron } from './cron-protocol.js';
/**
 * Parse a single cron field.
 * Supports: *, *\/N, 5-20, 5-20/2, 5,10,15, single value.
 * dayOfWeek: 7 maps to 0 (Sunday).
 */
export declare function parseField(field: string, range: {
    min: number;
    max: number;
}): number[] | null;
export declare function parseCron(expr: string): ParsedCron | null;
/**
 * Calculate the next fire time from a parsed cron and a start date.
 * Iterates minute-by-minute, matching month -> day -> hour -> minute.
 * dayOfMonth and dayOfWeek follow standard cron semantics:
 * when both are non-wildcard, they are OR'd (union).
 * Max ~527040 iterations (~1 year of minutes).
 */
export declare function getNextFireTime(parsed: ParsedCron, fromDate: Date): Date | null;
/** Wrapper: cron expression + timestamp -> next fire timestamp */
export declare function getNextFireTimestamp(cron: string, fromTimestamp: number): number | null;
/** Compute a deterministic [0,1] fraction from the first 8 hex chars of task ID */
export declare function deterministicFraction(taskId: string): number;
/**
 * Recurring task: next fire = match time + jitter(10% of period, capped at 15min)
 */
export declare function getRecurringFireTime(cron: string, fromTimestamp: number, taskId: string, config?: JitterConfig): number | null;
/**
 * One-shot task: on :00/:30 marks, fire up to 90s early
 */
export declare function getOneShotFireTime(cron: string, fromTimestamp: number, taskId: string, config?: JitterConfig): number | null;
export declare function humanSchedule(cron: string): string;
export declare function isExpired(task: CronTask, now?: number): boolean;
export declare function detectMissedTasks(tasks: CronTask[], now: number): CronTask[];
/** Local wall time, stable across locales: `YYYY-MM-DD HH:mm`. */
export declare function formatLocalFire(timestamp: number): string;
/** Next calendar fire for display. One-shots stay anchored to their creation time. */
export declare function scheduledFireAt(task: CronTask, now?: number): number | null;
/**
 * Where an unassigned job runs. An explicit agentId is the only dedicated-session path.
 * A missing sessionId is a legacy job and stays with whichever scheduler is driving it.
 */
export declare function scheduledJobRunTarget(task: CronTask, currentSessionId?: string): string;
