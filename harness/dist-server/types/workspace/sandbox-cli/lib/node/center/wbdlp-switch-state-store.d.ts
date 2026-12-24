/**
 * WbDlp 场景开关状态读取器（Agent 与 Server 共享实现）。
 *
 * 背景：开关行存于 `<configDir>/security/<uid>/wbdlp.sqlite` 的 `b_Common_v2`
 * （key `WbDlp.switch.state`，JSON `{gatewayOn, promptOn}`）。历史实现由 Agent 与
 * Server 各自用同步 `node:sqlite` 读库并各自缓存 30 秒：策略下发改库后最长 30 秒
 * 才生效，且锁竞争时同步等锁最多 1 秒会卡死 Node 事件循环。
 *
 * 本模块统一读取口径：
 *  - 读库放到独立 worker 线程（异步），主线程永不因打开/查询/等锁阻塞；
 *  - 命中内存缓存直接返回；文件变化（fs.watch + 兜底异步 stat 轮询）主动失效并
 *    后台刷新，策略落库后各端都能在秒级感知，不再依赖 30 秒 TTL；
 *  - SQLITE_BUSY 时保留上次已确认的激活态（禁止 fail-open 解锁）；非锁失败写短
 *    负缓存，避免缺库用户高频读库。
 */
/** 正缓存兜底有效期（毫秒）：文件变化监听会提前失效；无变化时避免高频读库。 */
export declare const WB_SWITCH_STORE_TTL_MS = 30000;
/** 缺库/非锁失败的负缓存有效期（毫秒）。 */
export declare const WB_SWITCH_STORE_NEGATIVE_TTL_MS = 10000;
/** SQLITE_BUSY 期间保留激活态时使用的短退避（毫秒）：避免锁竞争期间高频触发读库。 */
export declare const WB_SWITCH_STORE_BUSY_TTL_MS = 1000;
export interface WbdlpSwitchRow {
    gatewayOn: boolean;
    promptOn: boolean;
}
export interface WbdlpSwitchReadResult {
    enforced: boolean;
    /** 当前已读取到的开关行（busy 保留旧态时为上次成功读取的行）。 */
    row?: WbdlpSwitchRow;
    /** 本次调用是否实际触发/加入了异步读库（false = 命中内存缓存）。 */
    refreshed: boolean;
    /** 本次（或加入的刷新）失败原因；命中缓存/成功时为 undefined。 */
    unavailableReason?: string;
    /** 是否遇到 SQLITE_BUSY 且沿用了上次已确认的激活态。 */
    busyHeld: boolean;
}
export type WbdlpSwitchRowReader = (dbPath: string) => Promise<WbdlpSwitchRow>;
export interface WbdlpSwitchStateStoreLogger {
    info?(message: string): void;
    warn?(message: string): void;
    debug?(message: string): void;
}
export interface WbdlpSwitchStateStoreOptions {
    /** 读库实现；默认在独立 worker 线程内读取（测试可注入）。 */
    readRow?: WbdlpSwitchRowReader;
    now?: () => number;
    /** 是否开启文件变化监听（默认开启；测试可关闭）。 */
    enableWatch?: boolean;
    /** 兜底异步 stat 轮询间隔（毫秒）。 */
    pollIntervalMs?: number;
    ttlMs?: number;
    negativeTtlMs?: number;
    busyTtlMs?: number;
    logger?: WbdlpSwitchStateStoreLogger;
}
export interface WbdlpSwitchStateStore {
    /** 读取开关状态：命中缓存直接返回；过期/首次时异步读库（不阻塞事件循环）。 */
    read(dbPath: string): Promise<WbdlpSwitchReadResult>;
    /** 主动失效缓存并后台刷新（文件变化时调用；不传 dbPath 则失效全部条目）。 */
    invalidate(dbPath?: string): void;
    dispose(): void;
}
export declare function isSqliteBusyError(error: unknown): boolean;
/**
 * 判断读库异常是否属于「明确的策略库文件或开关行缺失」（区别于锁竞争、库损坏或瞬时 I/O 失败）。
 * 只有明确缺失时，才允许清除上次已确认的企业强制激活态。
 */
export declare function isMissingWbdlpSwitchStateError(dbPath: string, error: unknown): boolean;
/**
 * 默认读取实现：在独立 worker 线程内用 node:sqlite 读开关行。
 * SQLITE_BUSY 等锁只发生在 worker 线程，主线程事件循环不被阻塞。
 */
export declare function readWbdlpSwitchRowInWorker(dbPath: string): Promise<WbdlpSwitchRow>;
export declare function createWbdlpSwitchStateStore(options?: WbdlpSwitchStateStoreOptions): WbdlpSwitchStateStore;
