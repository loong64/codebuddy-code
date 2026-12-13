import { z } from 'zod';
/** 3 days expiry (ms) */
export declare const CRON_EXPIRY_MS = 259200000;
/** 持久化任务默认有效期；查看结果或手动续期后重新计时。 */
export declare const DEFAULT_TASK_EXPIRY_DAYS = 30;
export declare const TASK_EXPIRY_DAY_MS = 86400000;
/** Scheduler main loop interval (ms) */
export declare const SCHEDULER_TICK_MS = 500;
/** Distributed lock retry interval (ms) */
export declare const LOCK_RETRY_MS = 5000;
/** Max scheduled jobs per session */
export declare const MAX_SCHEDULED_JOBS = 50;
/** Default /loop interval */
export declare const DEFAULT_LOOP_INTERVAL = "10m";
/** Persisted tasks file name */
export declare const SCHEDULED_TASKS_FILE = "scheduled_tasks.json";
/** Lock file name */
export declare const SCHEDULED_TASKS_LOCK = "scheduled_tasks.scheduler.lock";
/** Persisted execution history file name */
export declare const SCHEDULED_TASK_EXECUTIONS_FILE = "scheduled_task_executions.json";
/** 用户级登记文件：哪些项目目录里存着指派给智能体的任务 */
export declare const SCHEDULED_TASK_PROJECTS_FILE = "scheduled_task_projects.json";
/** 登记的项目目录上限，超出时丢弃最早登记的 */
export declare const MAX_ASSIGNED_TASK_PROJECTS = 200;
/** Maximum retained executions per task */
export declare const MAX_EXECUTIONS_PER_TASK = 50;
/** Active execution ownership lease duration (ms) */
export declare const EXECUTION_LEASE_TTL_MS = 30000;
/** Active execution ownership lease renewal interval (ms) */
export declare const EXECUTION_LEASE_RENEW_MS = 10000;
/** Env flag set on one-shot detached cron execution child processes */
export declare const ENV_CRON_TASK_RUNNER = "CODEBUDDY_CRON_TASK_RUNNER";
/** Env override for max execution duration of a detached cron task worker */
export declare const ENV_CRON_MAX_DURATION_MS = "CODEBUDDY_CRON_MAX_DURATION_MS";
/** Default maximum execution duration for a detached cron task worker (30 minutes) */
export declare const DEFAULT_CRON_EXECUTION_MAX_DURATION_MS: number;
/** Upper bound for per-execution max duration (24 hours) */
export declare const MAX_CRON_EXECUTION_DURATION_MS: number;
/** Minimum allowed per-execution max duration (1 second) */
export declare const MIN_CRON_EXECUTION_DURATION_MS = 1000;
/** Main-process monitor polling interval (ms) for detached execution workers */
export declare const EXECUTION_MONITOR_INTERVAL_MS = 5000;
/** Distinct exit code returned by one-shot cron worker when execution was deferred */
export declare const CRON_RUN_DEFERRED_EXIT_CODE = 75;
/** Resolve effective max execution duration in ms from task override or env override. */
export declare function resolveCronExecutionMaxDurationMs(taskMaxDurationMs?: number, env?: NodeJS.ProcessEnv): number;
export interface JitterConfig {
    recurringFrac: number;
    recurringCapMs: number;
    oneShotMaxMs: number;
    oneShotFloorMs: number;
    oneShotMinuteMod: number;
}
export declare const DEFAULT_JITTER_CONFIG: JitterConfig;
export interface CronTask {
    id: string;
    cron: string;
    prompt: string;
    createdAt: number;
    recurring?: boolean;
    durable?: boolean;
    permanent?: boolean;
    lastFiredAt?: number;
    enabled?: boolean;
    expiryDays?: number | null;
    expiresAt?: number | null;
    agentId?: string;
    /** 仅由后台服务（daemon）执行；其它进程到点只等待，不认领。只对持久化任务有效。 */
    daemonOnly?: boolean;
    /** 独立子进程单次执行的最大允许时长（毫秒），超时后主进程监控强制终止并结算失败。 */
    maxDurationMs?: number;
    /** 创建该任务的会话。未指派智能体时，到点只注入这条会话。暂停后被别的会话重新启用时，改为那条会话。 */
    sessionId?: string;
}
export interface CronTaskUpdate {
    cron?: string;
    prompt?: string;
    recurring?: boolean;
    durable?: boolean;
    enabled?: boolean;
    expiryDays?: number | null;
    agentId?: string;
    daemonOnly?: boolean;
    maxDurationMs?: number | null;
}
export type CronTaskExecutionStatus = 'queued' | 'running' | 'succeeded' | 'failed';
export type CronTaskExecutionOwnerKind = 'daemon' | 'webui' | 'cli';
export interface CronProcessIdentity {
    procStart?: string;
    procStartFt?: string;
    procStartTicks?: string;
}
export interface CronTaskExecutionOwner {
    ownerKind: CronTaskExecutionOwnerKind;
    ownerId: string;
    ownerPid: number;
    sessionId: string;
    agentId?: string;
    agentName?: string;
    maxDurationMs?: number;
    deadlineAt?: number;
    processIdentity?: CronProcessIdentity;
}
export interface CronTaskExecution {
    id: string;
    taskId: string;
    schedule: string;
    prompt: string;
    durable?: boolean;
    recurring?: boolean;
    status: CronTaskExecutionStatus;
    ownerKind?: CronTaskExecutionOwnerKind;
    ownerId?: string;
    ownerPid?: number;
    sessionId?: string;
    leaseExpiresAt?: number;
    maxDurationMs?: number;
    deadlineAt?: number;
    processIdentity?: CronProcessIdentity;
    runId?: string;
    agentId?: string;
    agentName?: string;
    startedAt: number;
    completedAt?: number;
    durationMs?: number;
    inputTokens?: number;
    outputTokens?: number;
    totalTokens?: number;
    error?: string;
}
/**
 * 运行 id 由承载会话生成（`<sessionId>:run:<n>`），据此取回真正执行这一轮的会话。
 * 执行记录的 sessionId 只是入队时的预期目标，以实际接纳输入的运行为准。
 */
export declare function cronRunSessionId(runId: string | undefined): string | undefined;
export interface ScheduledTaskExecutionsFile {
    executions: CronTaskExecution[];
}
export interface CronCreateOutput {
    id: string;
    agentId?: string;
    humanSchedule: string;
    recurring: boolean;
    durable?: boolean;
    expiryDays?: number | null;
    expiresAt?: number | null;
    sessionId?: string;
    runsIn?: 'creating-session' | 'dedicated-task-session';
    nextFireAt?: number;
}
export interface CronListOutput {
    jobs: Array<{
        id: string;
        cron: string;
        humanSchedule: string;
        prompt: string;
        recurring?: boolean;
        durable?: boolean;
        enabled?: boolean;
        expiryDays?: number | null;
        expiresAt?: number | null;
        expired?: boolean;
        agentId?: string;
    }>;
}
export interface ParsedCron {
    minute: number[];
    hour: number[];
    dayOfMonth: number[];
    month: number[];
    dayOfWeek: number[];
}
export interface LockContent {
    sessionId: string;
    pid: number;
    acquiredAt: number;
}
export interface ScheduledTasksFile {
    tasks: CronTask[];
}
/** CronCreate schema. `durable` is model-visible but gated by tool approval. */
export declare const CronCreateFullSchema: z.ZodObject<{
    cron: z.ZodString;
    prompt: z.ZodString;
    recurring: z.ZodOptional<z.ZodBoolean>;
    agentId: z.ZodOptional<z.ZodString>;
    expiryDays: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    durable: z.ZodOptional<z.ZodBoolean>;
}, "strict", z.ZodTypeAny, {
    cron: string;
    prompt: string;
    recurring?: boolean | undefined;
    agentId?: string | undefined;
    expiryDays?: number | null | undefined;
    durable?: boolean | undefined;
}, {
    cron: string;
    prompt: string;
    recurring?: boolean | undefined;
    agentId?: string | undefined;
    expiryDays?: number | null | undefined;
    durable?: boolean | undefined;
}>;
export declare const CronDeleteSchema: z.ZodObject<{
    id: z.ZodString;
}, "strict", z.ZodTypeAny, {
    id: string;
}, {
    id: string;
}>;
export declare const CronListSchema: z.ZodObject<{}, "strict", z.ZodTypeAny, {}, {}>;
export type CronSchedulerOwnerKind = 'daemon' | 'session';
export interface CronSchedulerStartOptions {
    ownerKind?: CronSchedulerOwnerKind;
    shouldDeferToPreferredOwner?: (storageDir: string) => Promise<boolean>;
    /**
     * 是否参与项目级持久化任务的调度锁竞争，默认 true。后台 job / 队友进程
     * 置 false：只跑本会话任务，避免持久化执行挂在用户看不到、长期不退出的进程上。
     */
    durableLeadership?: boolean;
}
export type CronTaskFireResult = 'enqueued' | 'active' | 'already-completed' | 'rejected' | 'deferred';
export interface CronExecutionClaimResult {
    status: 'inserted' | 'active' | 'already-completed';
    execution?: CronTaskExecution;
}
export type CronExecutionDeleteResult = {
    status: 'deleted';
    deletedIds: string[];
    missingIds: string[];
} | {
    status: 'active';
    activeIds: string[];
};
export interface CronSchedulerOptions extends CronSchedulerStartOptions {
    sessionId: string;
    onFire: (prompt: string) => void;
    isLoading: () => boolean;
    onFireTask?: (task: CronTask, isLeadershipValid: () => boolean) => CronTaskFireResult | void | Promise<CronTaskFireResult | void>;
    onMissed?: (tasks: CronTask[]) => void;
    dir: string;
    lockIdentity: {
        sessionId: string;
        pid: number;
    };
    getJitterConfig?: () => JitterConfig;
    assistantMode?: boolean;
    isKilled?: () => boolean;
}
export declare const CronSchedulerService: unique symbol;
export declare const CronStateManagerService: unique symbol;
export declare const CronStorageService: unique symbol;
/**
 * Per-session lifecycle manager for cron scheduler instances.
 * Injected into SessionManager for start/stop on session transitions.
 */
export interface CronSchedulerServiceInterface {
    /** Start the scheduler for a session (fire-and-forget) */
    start(session: {
        id: string;
        agentState?: string;
        abortSignal: AbortSignal;
    }, options?: CronSchedulerStartOptions): boolean;
    /** Stop the scheduler for a session */
    stop(sessionId: string): void;
    /** Get the next fire time for a session's scheduler */
    getNextFireTime(sessionId: string): number | null;
    /** Trigger an immediate execution of a task, optionally scoped to another project's storageDir */
    runTaskNow?(task: CronTask, preferredSessionId?: string, storageDir?: string): Promise<CronTaskFireResult | undefined>;
    /** Execute a single detached cron task invocation inside a worker child process */
    executeDetachedTaskOnce?(options: {
        taskId: string;
        storageDir: string;
        executionId?: string;
        executionOwnerId?: string;
        manual?: boolean;
        maxDurationMs?: number;
    }): Promise<CronDetachedExecutionResult>;
}
export interface CronDetachedExecutionResult {
    status: 'succeeded' | 'failed' | 'deferred' | 'skipped';
    executionId?: string;
    error?: string;
}
export declare const CronDetachedExecutionHost: unique symbol;
export interface CronDetachedLaunchRequest {
    task: CronTask;
    execution: CronTaskExecution;
    storageDir: string;
    projectCwd: string;
    manual: boolean;
    maxDurationMs: number;
}
export interface CronDetachedLaunchResult {
    pid: number;
    processIdentity?: CronProcessIdentity;
}
export interface ICronDetachedExecutionHost {
    isEnabled(task: CronTask, assignment: {
        agentId: string;
    }): boolean;
    launchExecution(request: CronDetachedLaunchRequest): Promise<CronDetachedLaunchResult>;
    isProcessAlive(pid: number, expectedIdentity?: CronProcessIdentity): Promise<boolean>;
    terminateProcess(pid: number, expectedIdentity?: CronProcessIdentity): Promise<boolean>;
    getCurrentProcessIdentity?(): CronProcessIdentity | undefined;
}
/** 旧版「仅在后台服务执行」的持久化任务：迁移完成前不允许立即运行或转为临时任务。 */
export declare function isPendingDaemonMigrationTask(task: Pick<CronTask, 'durable' | 'permanent' | 'daemonOnly'>): boolean;
