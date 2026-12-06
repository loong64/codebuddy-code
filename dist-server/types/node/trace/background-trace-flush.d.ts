/** 登记一次后台 flush；传入的 promise 必须已自行处理 rejection。 */
export declare function trackBackgroundTraceFlush(flush: Promise<void>): void;
/** 等到当前及其结算时补发的后台 flush 全部结束；永不 reject。 */
export declare function waitForBackgroundTraceFlushes(): Promise<void>;
