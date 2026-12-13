import { TelemetryService } from '../../../../../node/telemetry/telemetry-protocol.js';
import { Session, SessionRunStateMachine } from '../../../../../vendor/cbc-core/node/index.js';
import { Logger } from '../../../../telemetry/lib/common/index.js';
import { type CronDetachedExecutionResult, type CronSchedulerStartOptions, type CronTask, type CronTaskFireResult, type ICronDetachedExecutionHost } from './cron-protocol.js';
import { CronStateManager } from './cron-state-manager.js';
/** 「仅后台服务执行」的任务只能由 daemon 进程认领；其它进程到点保持待执行。 */
export declare function isDaemonOnlyTaskBlocked(task: CronTask, env?: NodeJS.ProcessEnv): boolean;
interface ExecutionCompletion {
    status: 'succeeded' | 'failed';
    error?: string;
}
/** 已开始的执行连续这么久没有任何运行状态变化，判定为卡死。 */
export declare const CRON_EXECUTION_STALL_TIMEOUT_MS: number;
export declare class CronExecutionRunTracker {
    private readonly session;
    private readonly stateMachine;
    private readonly markExecutionRunning;
    private readonly completeExecution;
    private readonly stallTimeoutMs;
    private readonly pendingExecutions;
    private readonly runStateSubscription;
    private readonly historySubscription;
    private stallTimer;
    constructor(session: Session, stateMachine: SessionRunStateMachine, markExecutionRunning: (executionId: string, runId: string) => void, completeExecution: (executionId: string, result: ExecutionCompletion) => void, stallTimeoutMs?: number);
    track(executionId: string): void;
    hasPending(): boolean;
    hasStarted(): boolean;
    hasActiveRunId(): boolean;
    untrack(executionId: string): void;
    fail(executionId: string, error: string): void;
    finalizeAll(error: string): void;
    dispose(): void;
    /**
     * 卡死兜底：已被某轮接纳（或在等续跑）的执行，连续 stallTimeoutMs 没有状态变化即判失败。
     * 只结算执行记录、释放执行租约，不强改会话状态机，避免与在途回合抢状态。
     */
    private armStallWatchdog;
    private clearStallWatchdog;
    private hasStartedExecution;
    private onStall;
    private onHistoryItem;
    private onRunStateChanged;
    private continueRun;
    private completeRun;
    private complete;
}
/**
 * Per-session lifecycle manager for the cron scheduler.
 *
 * Responsibilities:
 * 1. Create/start a CronSchedulerInstance when a session starts
 * 2. Stop/destroy it when the session is cleaned up or removed
 * 3. Wire the `onFire` callback to inject isMeta messages via MessageQueueManager
 * 4. Wire `isLoading` to check the session's agentState
 */
export declare class CronSchedulerServiceImpl {
    protected readonly logger: Logger;
    protected readonly stateManager: CronStateManager;
    protected readonly telemetryService?: TelemetryService;
    protected readonly stateMachine: SessionRunStateMachine;
    protected readonly detachedHost?: ICronDetachedExecutionHost;
    /** Active scheduler instances keyed by session ID */
    private schedulers;
    private executionTrackers;
    private schedulerLifecycles;
    private executionOwnerIds;
    private executionLeaseTimers;
    private modeBIdleSubscriptions;
    private spawningExecutions;
    private trackedDetachedDirs;
    private detachedDirEpochs;
    private executionMonitors;
    private executionMonitorIntervalMs;
    /** 每个在跑调度器的「立即运行一次」入口，复用该调度器的触发管线与执行所有者。 */
    private runNowHandlers;
    /**
     * 任务会话注册表，按任务会话 id 索引。
     *
     * 生命周期是「进程级」而不是「调度器级」：任务会话不属于任何宿主会话，宿主
     * 切换（/clear、setCurrent）会 stop 旧调度器再 start 新的，若跟着释放就会把
     * 在途的定时任务执行误判为失败。规模由持久化任务数封顶，不随执行次数增长。
     */
    private taskSessions;
    /** 同一 tick 内并发触发同一任务时复用的创建 promise，避免重复建会话。 */
    private taskSessionResolutions;
    private taskSessionTrackers;
    private readonly networkRetryAt;
    /**
     * Start the cron scheduler for a session.
     * Called in SessionManager.setCurrent() when a new session is activated.
     *
     * This method is fire-and-forget (non-blocking).
     */
    start(session: Session, options?: CronSchedulerStartOptions): boolean;
    /**
     * Stop the cron scheduler for a session.
     * Called during session cleanup in SessionManager.setCurrent() and remove().
     */
    stop(sessionId: string): void;
    private pauseInvalidAssignment;
    private failInvalidAssignment;
    private assignmentModel;
    private isTaskNetworkReady;
    /**
     * 解析持久化任务的执行会话。
     *
     * 会话 id 由 taskId 纯函数派生（uuid v5，见 cronTaskSessionId），因此任何进程
     * （daemon / WebUI / CLI / TUI）对同一任务都落在同一条会话上：不需要把
     * 「任务 → 会话」映射落盘，也不需要在各入口之间对齐归属。首次触发时懒创建，
     * 之后按 id 从会话存储复原，所以会话数等于持久化任务数，不随执行次数增长。
     */
    private resolveTaskSession;
    private loadOrCreateTaskSession;
    /**
     * 任务会话由 SessionManager 直建，不经过 SessionMiddleware，因此进程级 CLI 参数
     * （-y / --permission-mode / --model / --tools）必须在此显式注入，否则权限模式会
     * 兜底成 Default，而任务会话没有宿主可以应答审批，无人值守执行会直接挂死。
     * 配方与 webhook 直建会话（GatewayAcpBridge.createSessionForConversation）一致。
     *
     * MCP 与技能是进程档能力（AgentScopedMcpManager 无 scoped state 时回落全局
     * servers、mergeSessionSkills 无会话档绑定时 no-op），不随会话创建路径变化，
     * 无需在此注入；已由 task-session-mcp-skill.spec.ts 覆盖。
     */
    private taskSessionOptions;
    /**
     * 模型产出只经 resultSubject 订阅（SessionManager.handleRunResult）写入转录并推给前端，
     * 订阅表按会话 id 索引、同 id 只留一份。缓存的任务会话会以三种方式失去它：
     * - 前端打开任务会话：加载出同 id 的新对象，切走时 setCurrent 按 id 退订——退掉的是缓存对象的订阅；
     * - releaseInMemory 按 id 释放：既退订，也把对象的运行时标记为已关闭，之后 run 直接 AbortError；
     * - 前端拿到的正是缓存对象并被 setCurrent 收尾：各 Subject 被 complete。
     * 失去订阅后触发照常跑模型，但产出无人消费，转录只剩触发那条 prompt（定时任务「吞消息」）。
     *
     * 每次复用前对账（只在空闲时换对象，不打断在途执行）：
     * 1. 前端正持有同 id 的可用对象 → 改投它，让打开的页面直接看到执行过程；
     * 2. 缓存对象仍可用 → 确保订阅在它身上；
     * 3. 缓存对象已不可用 → 丢弃缓存，从磁盘重新复原并接上订阅。
     */
    private reconcileTaskSession;
    private ensureRunResultWired;
    private taskSessionTracker;
    private createExecutionTracker;
    /** 空闲时应用指派配置；忙时延后，不修改在途回合的工具面、模型或权限。 */
    private dispatchToTaskSession;
    private assignedSessionOptions;
    private configureTaskSession;
    private runTaskSession;
    /**
     * Get the next fire time across all active schedulers.
     */
    getNextFireTime(sessionId: string): number | null;
    setExecutionMonitorIntervalMs(intervalMs: number): void;
    private startExecutionMonitor;
    private stopExecutionMonitor;
    monitorDetachedExecutions(storageDir?: string): Promise<void>;
    private bumpDetachedDirEpoch;
    private reconcileDetachedExecutionsInDir;
    private launchDetachedTaskExecution;
    /**
     * 手动立即运行一次持久化任务，和到点触发走同一条管线（认领执行记录、指派任务进入任务会话、
     * 写执行记录）。优先用 preferredSessionId 的调度器，没有就用本进程任一在跑的调度器；
     * 若本进程暂无在跑会话但明确传入了持久化目录与指派任务，仍直接派生独立执行进程。
     */
    runTaskNow(task: CronTask, preferredSessionId?: string, storageDir?: string): Promise<CronTaskFireResult | undefined>;
    /** 在 `--cron-run-task` 独立子进程中执行单次定时任务回合：认领执行记录、运行指派会话并强制最大执行时长。 */
    executeDetachedTaskOnce(options: {
        taskId: string;
        storageDir: string;
        executionId?: string;
        executionOwnerId?: string;
        manual?: boolean;
        maxDurationMs?: number;
    }): Promise<CronDetachedExecutionResult>;
    private prepareDetachedTaskExecution;
    private runDetachedSessionTurn;
    /**
     * Report telemetry when a scheduled task fires.
     *
     * NOTE: Full telemetry event types (scheduled_task_fire, scheduled_task_missed, scheduled_task_expired)
     * are not yet defined in @genie/telemetry package. This is a placeholder for future integration.
     *
     * To fully implement telemetry:
     * 1. Add ScheduledTaskFireTelemetry, ScheduledTaskMissedTelemetry, ScheduledTaskExpiredTelemetry
     *    to packages/telemetry/src/common/event/types/
     * 2. Add corresponding Events enum values
     * 3. Update EventPayloadMapping in packages/telemetry/src/common/event/types/events.ts
     * 4. Uncomment the report() calls below
     */
    private reportScheduledTaskFire;
}
export {};
