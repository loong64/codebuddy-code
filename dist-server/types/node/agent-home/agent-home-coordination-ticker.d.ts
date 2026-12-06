/**
 * Idle coordination scheduler.
 *
 * The channel is event-driven for normal work, but liveness cannot depend on
 * an inbound event: a crashed worker, a quiet room, or a suspended renderer
 * still needs lease/SLA reconciliation.  This module is the single product
 * entry point for that idle path.  It first advances the durable logical
 * clock and releases expired transport leases, then applies review-SLA
 * timeout transitions and drains every consumer lane.
 */
export interface AgentHomeCoordinationIdleTickOptions {
    /** Explicit autonomous host identity. Both roles run the same durable tick. */
    hostRole?: 'daemon' | 'wake-broker';
    /** Optional probe wall sample; production callers omit this. */
    observedWallMs?: number;
    reviewSlaMs?: number;
    /** Bound the number of expired leases reconciled in one transaction. */
    leaseSweepLimit?: number;
    /** Re-nudge claimed work after this inactivity window. */
    taskNudgeStaleMs?: number;
    /** Bound stale claimed tasks examined in one idle tick. */
    taskNudgeLimit?: number;
    /** Set false for a clock/review-only probe. Defaults to true. */
    dispatchConsumers?: boolean;
}
export interface AgentHomeCoordinationNudgeWake {
    channelId: string;
    taskId: string;
    /** 被催的负责人（已通过未暂停/未退休校验）。 */
    agentIds: string[];
    /** 频道事件行文案，同时作为叫醒正文。 */
    text: string;
}
export interface AgentHomeCoordinationIdleTickFailure {
    step: 'route-replay' | 'projection-repair' | 'board-read' | 'review-timeout' | 'task-nudge';
    channelId: string;
    error: string;
}
export interface AgentHomeCoordinationIdleTickResult {
    hostRole: 'daemon' | 'wake-broker';
    logicalMs: number;
    previousLogicalMs: number;
    expiredOutboxLeases: number;
    expiredOutboxCandidates: number;
    leaseSweepLimit: number;
    reviewTimeouts: number;
    reviewCandidates: number;
    taskNudges: number;
    taskNudgeCandidates: number;
    /**
     * 催办产生的叫醒请求。ticker 自己不叫人（它不持有 job store / 进程管理器），
     * 由持有它们的宿主（wake broker）在锁外逐条投递；不投递，催办就只是频道里的一行字。
     */
    nudgeWakes: AgentHomeCoordinationNudgeWake[];
    /** 负责人已退休而被跳过的 claimed 任务数：催了也不会有人响应，不再刷屏烧预算。 */
    taskNudgesSkippedUnavailable: number;
    /** Thrown liveness steps. One channel's failure does not drop the others. */
    failures: AgentHomeCoordinationIdleTickFailure[];
    dispatched: Array<{
        consumerId: 'main-agent' | 'web-ui' | 'desktop';
        claimed: number;
        acked: number;
        observed: number;
        error?: string;
    }>;
}
/**
 * Run one durable idle tick.  The caller is expected to serialize this at
 * the host level (the broker's coordinator lease does so); SQLite still makes
 * concurrent callers safe and each transition remains CAS/fenced.
 */
export declare function runAgentHomeCoordinationIdleTick(homeDir: string, options?: AgentHomeCoordinationIdleTickOptions): Promise<AgentHomeCoordinationIdleTickResult>;
/**
 * Named host entry point for daemon and wake-broker schedulers. Keeping the
 * role explicit in the result makes a zero-inbound tick observable in traces
 * and prevents a future host from silently bypassing the idle contract.
 */
export declare function runAgentHomeCoordinationIdleTickForRole(homeDir: string, hostRole: 'daemon' | 'wake-broker', options?: Omit<AgentHomeCoordinationIdleTickOptions, 'hostRole'>): Promise<AgentHomeCoordinationIdleTickResult>;
