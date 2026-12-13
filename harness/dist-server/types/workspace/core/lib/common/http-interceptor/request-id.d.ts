/**
 * 就地为纯对象 headers 注入 X-Request-ID。
 * 适用于 axios `config.headers`、`Record<string, string>` 等键值对形态。
 */
export declare function injectRequestIdHeader(headers: Record<string, unknown>): void;
/**
 * 为 `fetch` 的 RequestInit 补上 X-Request-ID，返回新的 init（不修改入参）。
 * 用于绕过 RestOperations 的裸 `fetch` / 注入的 HTTP client。
 *
 * 仅处理 `Record<string, string>` 形态的 headers（本仓库裸 fetch 出口均如此）。
 * 若调用方使用 `Headers` 实例，请先转成普通对象再传入。
 */
export declare function withRequestIdHeaders(init?: RequestInit): RequestInit;
