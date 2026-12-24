import type { Logger } from '@celljs/core';
/** 参与调度判断的缓存字段。 */
export interface PolicyCacheHead {
    source: string;
    ownerKey?: string;
}
/**
 * 策略缓存内容变化通知：内容（不含 `fetchedAt`）变化或被清空时触发。
 * 供只读缓存的消费方（daemon 可订阅读）失效重读。
 */
export declare class PolicySnapshotSignal<S extends object> {
    protected readonly contentKeys: readonly (keyof S)[];
    protected readonly onListenerError: (err: unknown) => void;
    protected readonly listeners: Set<() => void>;
    constructor(contentKeys: readonly (keyof S)[], onListenerError: (err: unknown) => void);
    on(listener: () => void): () => void;
    notifyIfChanged(previous: S | undefined, next: S | undefined): void;
    /** 无条件通知：账号变化时 bypass 结果随之变化，即使缓存本身前后都为空。 */
    notify(): void;
    clear(): void;
}
export interface PolicyCacheSchedulerHost {
    /** 当前账号的归属键；未登录为 undefined。 */
    currentOwnerKey(): string | undefined;
    peekCache(): PolicyCacheHead | undefined;
    /** 当前账号需要向后端拉取策略（企业账号，且策略开关开启）。 */
    shouldFetch(): boolean;
    hasPendingFetch(ownerKey: string | undefined): boolean;
    /** 绕缓存拉取一次，结果由所有者自己写缓存。 */
    forceRefresh(): Promise<unknown>;
}
export interface PolicyCacheSchedulerOptions {
    tag: string;
    /** 延迟取 logger：服务字段初始化时 `@Autowired` 注入尚未完成。 */
    logger: () => Logger;
    refreshIntervalMs: number;
    degradedRetryMs: number;
}
/**
 * 策略缓存的拉取调度，与成员策略服务同款：启动 / 切到企业账号首拉、按 TTL 周期续期、
 * fail-open 后短 TTL 自重试。可订阅读只读缓存、不会懒触发 `getPolicy()`，新鲜度完全由这里维持。
 */
export declare class PolicyCacheScheduler {
    protected readonly host: PolicyCacheSchedulerHost;
    protected readonly options: PolicyCacheSchedulerOptions;
    protected refreshTimer?: ReturnType<typeof setInterval>;
    protected degradedRetryTimer?: ReturnType<typeof setTimeout>;
    constructor(host: PolicyCacheSchedulerHost, options: PolicyCacheSchedulerOptions);
    start(): void;
    dispose(): void;
    /** 在 microtask 上绕缓存拉取一次；当前账号已有进行中的拉取时复用。 */
    scheduleRefresh(): void;
    /** 写入 fail-open 后在短 TTL 到期时重试；期间换了账号或已恢复则放弃。 */
    scheduleDegradedRetry(ownerKey: string): void;
    clearDegradedRetry(): void;
    /** 只续期当前账号的 remote / stale-cache 缓存；fail-open 由降级重试驱动，bypass 不缓存。 */
    refreshTick(): void;
}
