/**
 * 模型网关透传扩展字段（`extra` / `retry_policy`）的统一类型与体积保险丝校验。
 *
 * 约定：
 * - 只放行普通 JSON 对象（非 null、非数组）；
 * - 不限制嵌套深度，允许业务下发推荐列表等常规嵌套结构；
 * - JSON 序列化后 UTF-8 字节数不超过 {@link GATEWAY_EXTRA_MAX_BYTES}（32KB 保险丝）；
 * - 非法或超限时整体丢弃，不做截断（截断会破坏 JSON 结构语义）。
 */
export declare const GATEWAY_EXTRA_MAX_BYTES: number;
export interface GatewayErrorPassthroughFields {
    displayMsg?: Record<string, string>;
    displayTips?: Record<string, string>;
    actions?: string[];
    retry_policy?: Record<string, unknown>;
    extra?: Record<string, unknown>;
}
export interface BoundedPlainObjectOptions {
    /** 是否允许空对象 `{}`。`extra` 默认不允许（视作无扩展字段）；`retry_policy` 允许以保持既有兼容。 */
    allowEmpty?: boolean;
    maxBytes?: number;
}
/**
 * 判断 `value` 是否为合法、体积在上限内的普通 JSON 对象（同时拦截循环引用）。
 */
export declare function isBoundedPlainObject(value: unknown, options?: BoundedPlainObjectOptions): value is Record<string, unknown>;
/**
 * 按固定层级从错误对象中提取白名单内的网关透传字段
 * （`displayMsg` / `displayTips` / `actions` / `retry_policy` / `extra`）。
 *
 * 与 `findRetryPolicy`、`ResultMessageUtils.extractStructuredErrorInfo` 同口径，
 * 按 `[root, root.data, root.error.data, root.error.error.data]` 顺序 first-wins 抽取；
 * 五个字段均缺失或非法时返回 `undefined`。
 */
export declare function extractGatewayPassthroughFields(source: unknown): GatewayErrorPassthroughFields | undefined;
//# sourceMappingURL=gateway-error-passthrough.d.ts.map