import { CronExecutionClaimResult, CronExecutionDeleteResult, CronProcessIdentity, CronTask, CronTaskExecution, CronTaskExecutionOwner, CronTaskUpdate } from './cron-protocol.js';
/** 待迁移的旧版后台定时任务不允许直接转为临时任务，避免丢失持久化语义。 */
export declare class PendingDaemonMigrationError extends Error {
    constructor(message?: string);
}
export declare class CronStateManager {
    private scheduledTasksEnabled;
    private sessionCronTasksMap;
    private durableCronTasks;
    private taskExecutions;
    private executionWriteQueue;
    private failedExecutionWrites;
    private deletingExecutionIds;
    private executionRetryTimer;
    private executionPersistenceError;
    private storageDir;
    private registryHomeDir;
    setEnabled(enabled: boolean): void;
    isScheduledTasksEnabled(): boolean;
    /**
     * @param registryHomeDir 用户级目录。给了就在这里登记「本项目含指派任务」，
     *   智能体在别的工作目录里也能查到指派给自己的任务。
     */
    setStorageDir(dir: string, registryHomeDir?: string): void;
    /**
     * 指派给该智能体、但存放在其他项目里的持久化任务。当前项目的任务由 getAllTasks 返回，这里不重复。
     */
    getAssignedTasksInOtherProjects(agentId: string, homeDir: string): Promise<Array<CronTask & {
        storageDir: string;
    }>>;
    private registerIfHasAssignedTasks;
    private registerAssignedTask;
    getStorageDir(): string | undefined;
    getSessionTasks(sessionId?: string): CronTask[];
    hasActiveSessionTasks(now?: number): boolean;
    hasAnyActiveExecution(): boolean;
    getDurableTasks(): CronTask[];
    readDurableTasks(): Promise<CronTask[]>;
    replaceDurableTasks(tasks: CronTask[]): void;
    refreshDurableTasks(): Promise<CronTask[]>;
    addSessionTask(sessionId: string, task: CronTask): void;
    removeSessionTasks(sessionId: string, ids: string[]): number;
    clearSessionTasks(sessionId: string): void;
    createTask(sessionId: string | undefined, cron: string, prompt: string, recurring: boolean, durable: boolean, expiryDays?: number | null, agentId?: string, options?: {
        daemonOnly?: boolean;
        maxDurationMs?: number;
    }): Promise<string>;
    getAllTasks(sessionId?: string): Promise<CronTask[]>;
    updateTask(sessionId: string | undefined, id: string, updates: CronTaskUpdate): Promise<CronTask | undefined>;
    renewTask(_sessionId: string | undefined, id: string): Promise<CronTask | undefined>;
    private applyTaskUpdates;
    tryQueueExecution(task: CronTask, owner: CronTaskExecutionOwner): Promise<CronTaskExecution | undefined>;
    tryQueueExecutionDetailed(task: CronTask, owner: CronTaskExecutionOwner): Promise<CronExecutionClaimResult>;
    markExecutionRunning(id: string, runId: string): void;
    hasActiveExecution(taskId: string): boolean;
    renewExecutionLeases(ownerId: string): Promise<number>;
    releaseDetachedExecution(id: string): void;
    attachDetachedExecutionWorker(executionId: string, expectedOwnerId: string, patch: {
        ownerPid: number;
        processIdentity?: CronProcessIdentity;
        leaseExpiresAt: number;
    }): Promise<boolean>;
    claimDetachedExecutionForWorker(executionId: string, expectedOwnerId: string | undefined, patch: {
        ownerPid: number;
        processIdentity?: CronProcessIdentity;
        leaseExpiresAt: number;
    }): Promise<CronTaskExecution | undefined>;
    completeActiveExecutionIfPending(executionId: string, completion: {
        status: 'succeeded' | 'failed';
        inputTokens?: number;
        outputTokens?: number;
        totalTokens?: number;
        error?: string;
    }, options?: {
        expectedOwnerId?: string;
    }): Promise<boolean>;
    completeExecution(id: string, result: {
        status: 'succeeded' | 'failed';
        inputTokens?: number;
        outputTokens?: number;
        totalTokens?: number;
        error?: string;
    }): Promise<void>;
    getTaskExecutions(taskId: string): Promise<CronTaskExecution[]>;
    deleteTaskExecutions(taskId: string, executionIds: readonly string[]): Promise<CronExecutionDeleteResult>;
    private findActiveExecutionIds;
    private pruneTaskExecutions;
    recoverInterruptedExecutions(error?: string): Promise<number>;
    flushExecutionPersistence(): Promise<void>;
    private persistExecution;
    private scheduleExecutionPersistenceRetry;
    removeTasks(sessionId: string | undefined, ids: string[]): Promise<number>;
}
