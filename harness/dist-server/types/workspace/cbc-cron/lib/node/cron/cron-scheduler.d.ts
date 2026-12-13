import { CronSchedulerOptions } from './cron-protocol.js';
import { CronStateManager } from './cron-state-manager.js';
export interface CronSchedulerInstance {
    start(): void;
    stop(): void;
    getNextFireTime(): number | null;
}
/**
 * Create a cron scheduler with a 4-layer timer architecture:
 * 1. Enablement check: polls scheduledTasksEnabled every 500ms
 * 2. Main loop: checks expired tasks every 500ms
 * 3. Lock retry: retries lock acquisition every 5s
 * 4. File watcher: chokidar monitors scheduled_tasks.json
 *
 * State machine:
 * STOPPED → ENABLEMENT_CHECK → LOCK_ACQUIRING → RUNNING → STOPPING → STOPPED
 *
 * All setInterval calls use .unref() to not block process exit.
 */
export declare function createCronScheduler(options: CronSchedulerOptions, stateManager: CronStateManager): CronSchedulerInstance;
