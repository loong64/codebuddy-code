import { type AgentInputItem } from '../../../cbc-shared/node/index.js';
import type { BackgroundTask } from '../session/background-task-protocol';
/**
 * Mark every notification created for a task as stale. ToolManager calls this
 * when it evicts an expired terminal task: the queued XML still carries the
 * task id, but TaskOutput can no longer resolve it, so draining it would start
 * an autonomous turn with an instruction that is guaranteed to fail.
 */
export declare function invalidateBackgroundTaskNotifications(task: BackgroundTask): void;
export declare function consumeBackgroundTaskResult(task: BackgroundTask): void;
/** Also used by resident completions that resolve their input only at dequeue. */
export declare function isBackgroundTaskNotificationSuppressed(task: BackgroundTask): boolean;
export declare function createBackgroundTaskNotification(task: BackgroundTask, text: string): AgentInputItem;
export declare function isConsumedBackgroundTaskNotification(item: string | AgentInputItem): boolean;
/** Preserve the process-local binding when a busy run copies its input into the queue. */
export declare function copyBackgroundTaskNotification(source: AgentInputItem, target: AgentInputItem): void;
//# sourceMappingURL=background-task-notification.d.ts.map