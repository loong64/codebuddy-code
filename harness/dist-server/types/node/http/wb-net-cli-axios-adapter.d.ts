/**
 * CLI 模型链 axios adapter（cli 开关）：axios 0.26 → `globalThis.fetch`。
 *
 * **为什么存在**：模型请求经 `model-provider.ts` 的 `axiosToFetchAdapter` 落到
 * `RestOperations`（axios 0.26，Node http adapter）——http adapter 直连
 * `node:http`，不经过被 wb-net 覆写的 `globalThis.fetch`，模型流量物理上
 * 进不了 wb-net。本 adapter 挂到 per-request `config.adapter` 上，把 axios
 * 请求翻译成 `globalThis.fetch` 调用（wb-net 开启时即 wb-net 传输）。
 *
 * **axios 0.26 adapter 契约**（lib/core/dispatchRequest.js）：
 * - adapter 收到 transformRequest 之后的 config（data 已序列化、headers 已扁平化）；
 * - 返回 `Promise<{status, statusText, headers, data, config}>`，transformResponse
 *   由 axios 在 adapter 返回后执行（stream 对象 passthrough）；
 * - reject 的 error 若带 `.response`，axios 会对其 data 跑 transformResponse；
 * - validateStatus 不通过时须自 settle（`createError` 形态：message/config/
 *   response/isAxiosError）——与内置 http adapter 的
 *   `Request failed with status code X` 逐字一致。
 *
 * **网络错误映射**：wb-net fetch 抛 `TypeError('fetch failed', { cause: WbNetError })`；
 * 旧栈容灾谓词（transport-retry / chat failover）读 Node errno 风格 `error.code`
 * ——这里把 WBNET_* 映射回等价 errno，保留 cause 链供诊断。
 *
 * **地址 pin 透传**：`config[WB_NET_RESOLVE_PIN_CONFIG_KEY]`（chat 地址 pin，
 * HttpProxyInterceptor wb-net 分支写入）→ fetch init.resolve（wb-net
 * CURLOPT_RESOLVE，C1 契约）。
 *
 * **开关语义**：本 adapter 仅由 `HttpProxyInterceptor` request 拦截器在
 * `shouldRouteWbNet() && shouldRouteCliWbNetUrl(targetUrl)` 命中后挂到
 * config 上（模型链与 RestOperations 通用请求统一在此收口——两条腿最终都
 * 落 `restOperations.request`，URL 在拦截器时点已定型）；未命中不挂，axios
 * 走内置 http adapter（旧链零变化，代理注入保留）。loopback 请求
 * （custom-local 本地模型）由 `globalThis.fetch` 覆写层的
 * `isLoopbackFetchRequest` 直通原生 fetch。
 */
/** axios 0.26 内部 config 形状（transformRequest 后；headers 已扁平化）。 */
interface LegacyAxiosConfig {
    url?: string;
    baseURL?: string;
    method?: string;
    headers?: Record<string, unknown>;
    data?: unknown;
    signal?: AbortSignal;
    responseType?: string;
    validateStatus?: ((status: number) => boolean) | null;
    timeout?: number;
    /** axios http adapter 经 follow-redirects 消费：0=不跟随，>0=跟随上限。 */
    maxRedirects?: number;
    /** Redirect hook invoked before following 3xx hops (supported in manual redirect loop). */
    beforeRedirect?: (options: {
        protocol: string;
        hostname: string;
        host: string;
        port: string;
        pathname: string;
        path: string;
        headers: Record<string, unknown>;
    }, responseDetails: {
        statusCode: number;
        headers: Record<string, string>;
    }) => void;
    /**
     * URL query 参数（对象形态）。axios 内置 http adapter 在 adapter 内部把
     * params 序列化拼进 URL——自定义 adapter 必须自己复刻（经
     * `appendQueryParams`），否则 params 物理丢失（云控 repos 仓库清单事故）。
     */
    params?: unknown;
    /** 自定义 params 序列化器（axios 0.26 config.paramsSerializer 契约）。 */
    paramsSerializer?: (params: unknown) => string;
}
/** chat 地址 pin 在 axios config 上的透传键（HttpProxyInterceptor 写，本 adapter 读）。 */
export declare const WB_NET_RESOLVE_PIN_CONFIG_KEY = "wbNetResolvePin";
/** 请求级强制直连在 axios config 上的透传键（HttpProxyInterceptor 写，本 adapter 读）——旧栈 `config.proxy=false` 的 wb-net 等价物。 */
export declare const WB_NET_FORCE_DIRECT_CONFIG_KEY = "wbNetForceDirect";
/**
 * axios 0.26 自定义 adapter：axios → globalThis.fetch（wb-net）。
 * 挂载点：`HttpProxyInterceptor` request 拦截器（RestOperations 全量收口，
 * 含模型链）——路由表命中才挂载。
 */
export declare function cliWbNetAxiosAdapter(config: LegacyAxiosConfig): Promise<Record<string, unknown>>;
export {};
