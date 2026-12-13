/**
 * Node 侧可选绑定：用本地 `failover.json` 做云控选路。
 * 浏览器 / 未绑定宿主保持 undefined，CloudProductManager 走原路径。
 */
export declare const NetworkFailoverRuntime: unique symbol;
/** Config 主备域名均失败后，发送层可选择钉住受信任备站 IP 做最后一次请求。 */
export interface ConfigFetchAttemptOptions {
    fallbackAddress?: string;
}
/** 仅供内部 RestOperations 拦截器消费，不会成为 HTTP header。 */
export declare const CONFIG_FETCH_FALLBACK_ADDRESS_KEY = "__workbuddyConfigFallbackAddress";
export declare const CONFIG_FETCH_FALLBACK_UNAVAILABLE_CODE = "ERR_WB_CONFIG_FALLBACK_ADDRESS_UNAVAILABLE";
/** 200 空包 / 无模型列表：对 executor 是可切备、可钉 IP 的失败，不能当成功返回 last-good。 */
export declare const CONFIG_FETCH_RETRYABLE_INVALID_CODE = "ERR_WB_CONFIG_RETRYABLE_INVALID";
export declare function createConfigRetryableInvalidError(): Error;
export declare function isConfigRetryableInvalidError(error: unknown): boolean;
export interface NetworkFailoverRuntime {
    isActiveConfigFailover(): boolean;
    executeConfigFetch<T>(execution: {
        originalOrigin: string;
        deadlineMs: number;
        send(origin: string, timeoutMs: number, options?: ConfigFetchAttemptOptions): Promise<T>;
    }): Promise<T>;
    /** Cross-process last /v3/config failure time; 0 when none. */
    readRemoteFailureAt?(): number;
    markRemoteFailure?(at?: number): void;
    clearRemoteFailure?(): void;
}
