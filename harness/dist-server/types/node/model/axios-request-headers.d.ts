/**
 * Axios 0.26 (used by @celljs/http RestOperations) normally runs
 * `defaults.transformRequest[0]` to normalize `Accept` and `Content-Type` to
 * Title-Case BEFORE `dispatchRequest` performs a case-sensitive
 * `utils.merge(headers.common, headers[method], headers)`.
 *
 * Setting a custom `axiosConfig.transformRequest` replaces axios's default
 * transformer, so lowercase headers (e.g. `content-type` / `accept` from
 * OpenAI SDK `Headers`) no longer overwrite `post['Content-Type']`
 * (`application/x-www-form-urlencoded`) or `common['Accept']`
 * (`application/json, text/plain, *\/*`). Fetch-based adapters that pass
 * `config.headers` to `new Headers(...)` then join duplicate-case keys with
 * `", "` (`application/x-www-form-urlencoded, application/json`), breaking
 * third-party OpenAI-compatible endpoints (DeepSeek 415, GLM HTTP 200 500).
 */
export type AxiosRequestTransformer = (data: any, headers?: any) => any;
/**
 * Deduplicate top-level request headers case-insensitively (last-write-wins)
 * and align their casing with axios 0.26 default buckets (`common` / method
 * buckets, plus `Accept` and `Content-Type`) without mutating those buckets.
 *
 * Safe no-op for axios 1.x `AxiosHeaders` instances, which are already
 * case-insensitive.
 */
export declare function normalizeAxiosRequestHeaders(headers: unknown): void;
/**
 * Append a custom `transformRequest` callback while guaranteeing that
 * `normalizeAxiosRequestHeaders` always runs once as the final step.
 */
export declare function appendAxiosTransformRequest(axiosConfig: {
    transformRequest?: AxiosRequestTransformer | AxiosRequestTransformer[];
}, transform: AxiosRequestTransformer): void;
