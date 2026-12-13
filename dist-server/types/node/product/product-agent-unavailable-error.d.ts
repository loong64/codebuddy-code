/**
 * Product 里一个 agent 都没有（#208424）。
 *
 * 触发面：宿主下发的 Product 把可用 agent 列表清空（例如按功能开关裁掉了全部
 * agent），`captureQueryProduct` 找不到任何一个可用的 agent，连会话目录都建不出来。
 *
 * 为什么要有这个类：原先抛的是裸 `TypeError('query product requires at least one agent')`，
 * 没有分类，`session/new` 只能以 `-32603`「Internal error」收场——宿主与用户看不出
 * 是「会话没有可用 agent」，也没法区分是自己的配置问题还是服务端故障。
 *
 * `category` 走 `ResultMessageUtils.extractStructuredErrorInfo` 的顶层字段通道，
 * 由 `acp-error-model.inferCode` 映射成公共错误码。
 */
export declare const PRODUCT_AGENT_UNAVAILABLE_CATEGORY = "agent_unavailable";
export declare class ProductAgentUnavailableError extends TypeError {
    /** Read by the ACP error model; keep the spelling stable, it is a wire-visible classification. */
    readonly category = "agent_unavailable";
    constructor(message?: string);
}
