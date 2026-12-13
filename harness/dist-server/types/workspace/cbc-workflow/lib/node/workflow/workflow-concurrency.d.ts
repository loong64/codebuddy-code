/**
 * Workflow 并发原语 + 常量。
 *
 * 单一职责:提供两个值类型 —— `WorkflowConcurrencyConstants` 与 `Semaphore`。
 * 不依赖任何上层模块,可独立单测。
 */
/**
 * 并发与上限常量(对齐深度文档 §"硬天花板")。
 *
 * 计算策略:`maxAgentConcurrency` 在运行期一次决定:
 *   floor(min(16, max(2, cores - 2)))
 * 这是 Claude Code `XUO` 的等价表达式,只是名字写全。
 */
export declare class WorkflowConcurrencyConstants {
    /** 单次 run 允许同时在跑的 agent 数 */
    static readonly MAX_AGENT_CONCURRENCY: number;
    /** parallel/pipeline 的 items 数硬上限 */
    static readonly MAX_BATCH_SIZE = 50;
    /** 一次 run 允许的 agent 总数硬天花板(对应 `rTK`) */
    static readonly MAX_AGENTS_PER_RUN = 1000;
    /** runInContext 同步片超时(毫秒) */
    static readonly SCRIPT_SYNC_TIMEOUT_MS = 30000;
    /** stall watchdog 默认窗口(毫秒) */
    static readonly DEFAULT_STALL_MS = 180000;
    /** progress emitter 防抖窗口(毫秒) */
    static readonly PROGRESS_DEBOUNCE_MS = 16;
    /** inline 脚本最大字节数(512 KB) */
    static readonly MAX_INLINE_SCRIPT_BYTES: number;
}
/**
 * 一个简单的 n-槽信号量。
 *
 * 语义:
 * - `acquire()` 拿到一个槽,Promise resolve;槽满则排队。
 * - `release()` 释放一个槽,唤醒队头(若有)。
 * - `tryAcquire()` 立刻拿;拿不到返回 false(用于"超过预算就 drop"的场景)。
 *
 * 不可复用:每个 workflow 运行新建一个实例(放进 WorkflowExecution)。
 */
export declare class Semaphore {
    readonly capacity: number;
    private available;
    private readonly waiters;
    constructor(capacity: number);
    /** 当前可用槽数 */
    get availableSlots(): number;
    /** 当前排队等待数 */
    get queueLength(): number;
    /** 立刻拿一个槽,拿不到返回 false。不入队。 */
    tryAcquire(): boolean;
    /** 拿一个槽,槽满则排队。返回 release 函数(确保 release 一次,重复调用幂等)。 */
    acquire(): Promise<() => void>;
    /**
     * 唤醒所有等待者,典型用于 abort。每个 waiter 拿到 release 但因为 sema 已废弃,
     * 调用方应该自己感知 abort,这里只防止 hang。
     */
    drain(): void;
    private makeReleaseOnce;
}
