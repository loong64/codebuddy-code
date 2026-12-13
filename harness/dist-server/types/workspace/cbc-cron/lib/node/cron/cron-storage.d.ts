import { CronExecutionClaimResult, CronExecutionDeleteResult, CronProcessIdentity, CronTask, CronTaskExecution } from './cron-protocol.js';
export declare class CronStorage {
    private static taskWriteQueues;
    private static schedulerLockReleases;
    private static activeExecutionOwners;
    private static withFileLock;
    private static atomicWrite;
    private static mutateTasks;
    /**
     * Read tasks from the persisted JSON file.
     * When `throwOnError` is true, returns empty array only for ENOENT and rethrows I/O or JSON errors
     * so callers that read-modify-write never overwrite existing tasks on transient failures.
     */
    static readTasks(dir: string, options?: {
        throwOnError?: boolean;
    }): Promise<CronTask[]>;
    static readTasksConsistent(dir: string): Promise<CronTask[]>;
    /**
     * 用户级登记：哪些项目目录里存着指派给智能体的任务。只记目录不记任务，任务本身仍以各项目的
     * scheduled_tasks.json 为准；登记过但任务已删的项目读出来是空列表，不影响结果。
     */
    static readAssignedTaskProjects(homeDir: string): Promise<string[]>;
    static registerAssignedTaskProject(homeDir: string, storageDir: string): Promise<void>;
    private static normalizeTaskExpiry;
    /**
     * Write tasks to the persisted JSON file.
     * Strips the `durable` property before writing.
     */
    static writeTasks(tasks: CronTask[], dir: string): Promise<void>;
    static addTask(task: CronTask, dir: string): Promise<void>;
    static updateTask(id: string, update: (task: CronTask) => CronTask, dir: string): Promise<CronTask | undefined>;
    static takeTask(id: string, dir: string, beforeTake?: (task: CronTask) => void): Promise<CronTask | undefined>;
    /** Remove tasks by ID from the persisted file. Returns count of removed tasks. */
    static removeTasks(ids: string[], dir: string): Promise<number>;
    /**
     * Update the lastFiredAt timestamp for tasks in the persisted file.
     * Used to track recurring task fire times so restarts don't re-fire immediately.
     */
    static updateTaskLastFiredAt(taskIds: string[], timestamp: number, dir: string): Promise<void>;
    static readExecutions(dir: string): Promise<CronTaskExecution[]>;
    static writeExecutions(executions: CronTaskExecution[], dir: string): Promise<void>;
    static registerExecutionOwner(ownerId: string): void;
    static unregisterExecutionOwner(ownerId: string): void;
    static isRegisteredExecutionOwner(ownerId: string | undefined): boolean;
    static attachExecutionWorker(executionId: string, expectedOwnerId: string, patch: {
        ownerPid: number;
        processIdentity?: CronProcessIdentity;
        leaseExpiresAt: number;
    }, dir: string): Promise<boolean>;
    static claimQueuedExecutionForWorker(executionId: string, expectedOwnerId: string | undefined, patch: {
        ownerPid: number;
        processIdentity?: CronProcessIdentity;
        leaseExpiresAt: number;
    }, dir: string): Promise<CronTaskExecution | undefined>;
    static completeActiveExecutionIfPending(executionId: string, completion: {
        status: 'succeeded' | 'failed';
        inputTokens?: number;
        outputTokens?: number;
        totalTokens?: number;
        error?: string;
    }, dir: string, options?: {
        expectedOwnerId?: string;
    }): Promise<boolean>;
    static tryInsertActiveExecution(execution: CronTaskExecution, dir: string): Promise<CronExecutionClaimResult>;
    static renewExecutionLeases(ownerId: string, executionIds: ReadonlySet<string>, leaseExpiresAt: number, dir: string): Promise<number>;
    static deleteExecutions(taskId: string, executionIds: readonly string[], dir: string): Promise<CronExecutionDeleteResult>;
    static upsertExecution(execution: CronTaskExecution, dir: string): Promise<void>;
    static failActiveExecutions(error: string, dir: string, excludedIds?: ReadonlySet<string>): Promise<number>;
    private static isExecutionOwnerAlive;
    /** Acquire the long-lived durable scheduler leader lock. */
    static acquireLock(dir: string, identity: {
        sessionId: string;
        pid: number;
        ownerId?: string;
    }, onCompromised?: (error: Error) => void): Promise<boolean>;
    /** Release the durable scheduler leader lock owned by this scheduler instance. */
    static releaseLock(_dir: string, identity: {
        sessionId: string;
        pid: number;
        ownerId?: string;
    }): Promise<void>;
    /**
     * Watch the tasks file for changes using Node.js built-in fs.watch.
     * Returns a watcher object with a `.close()` method.
     *
     * Uses a debounce timer (200ms) to coalesce rapid file changes.
     */
    static watchTasksFile(dir: string, onChange: () => void): {
        close: () => void;
    };
}
