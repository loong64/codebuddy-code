/**
 * 会话解析不出可用模型（#208424）。
 *
 * 触发面：agent 声明的 `models` 在 Product 的模型目录里全都解析不到（例如 Product
 * 下发的目录与 agent 的 models 声明不一致、选中的模型已被下线），
 * `AgentManager.computeModel` 没有任何候选模型可跑。
 *
 * 为什么要有这个类：原先这里抛的是裸 `Error('model not found for agent <name>')`，
 * 没有 category，ACP 错误模型只能把它归到 `internal_error`，宿主最终只拿到
 * 「The agent could not complete this request.」（前端 10000「服务出错了」），
 * 用户既看不到原因也无法自行修复（重新选模型）。
 *
 * `category` 走 `ResultMessageUtils.extractStructuredErrorInfo` 的顶层字段通道，
 * 由 `acp-error-model.inferCode` 映射成公共错误码 `model_unavailable`。
 */
export declare const AGENT_MODEL_UNAVAILABLE_CATEGORY = "model_unavailable";
export declare class AgentModelUnavailableError extends Error {
    readonly agentName: string;
    readonly requestedModelId?: string | undefined;
    /** Read by the ACP error model; keep the spelling stable, it is a wire-visible classification. */
    readonly category = "model_unavailable";
    constructor(agentName: string, requestedModelId?: string | undefined);
}
