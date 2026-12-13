/**
 * 自定义模型调用埋点。
 *
 * 仅当判定为自定义模型（用户自带 vendor=user / tag=custom）时上报，
 * 走 ModelEventService → /llm/data/report。用于统计用户自带模型的使用情况与占比。
 *
 * 说明：
 * - `userId` / `userName` / `clientIp` 等由 ModelEventProcessor 兜底填充，但字段命名以本
 *   schema 为准，端侧能显式取到时优先显式传入。
 * - `model_provider` / `model_provider_region` / `model_provider_account_tag` / `user_type`
 *   / `team_name` 保留下划线命名，与后端表结构对齐。
 * - `billing` / `creditUsage` / `creditVersion` / `viaCopilotServer` 自定义模型场景不涉及，
 *   本 interface 不声明，一律不传（后端按缺省 0 处理）。
 */
export interface CustomModelUsageTelemetry {
    /** 事件场景：chat / craft / edit（本期只 chat/craft 主链路） */
    scene: string;
    /** 对话 ID = session.id */
    conversationId: string;
    /** 用户请求 ID = session.conversationRequestId */
    conversationRequestId: string;
    /** 模型调用 ID = session.messageId */
    conversationMessageId: string;
    /** 服务请求 ID */
    requestId: string;
    /** 流式响应首 chunk 的 id（chat.completion.chunk.id） */
    chunkId?: string;
    /** 模型名称（计量/展示）= model.id */
    model: string;
    /** 标准模型名称 = model.name */
    modelStandardName?: string;
    /** 模型提供商 = model.vendor */
    model_provider?: string;
    /** 模型提供商部署地域（自定义模型无此概念，传空串） */
    model_provider_region?: string;
    /** 模型提供商账号标签（自定义模型无此概念，传空串） */
    model_provider_account_tag?: string;
    /** 原始模型名称（未标准化前） */
    originModel?: string;
    /** 模型路由前的名称（如 auto） */
    showModel?: string;
    /** 是否自定义模型请求：本事件恒为 1 */
    isCustom: number;
    /** 状态码，0/业务成功码表示成功 */
    statusCode: number;
    /** 异常/错误信息 */
    msg?: string;
    /** 开始时间（毫秒时间戳字符串） */
    startTime?: string;
    /** 结束时间（毫秒时间戳字符串） */
    endTime?: string;
    /** 首 token 耗时（ms）= firstTokenAt - startTime */
    firstTokenDuration?: number;
    /** 总耗时（ms）= endTime - startTime */
    totalDuration?: number;
    /** 输入 token 总量 */
    promptTokens?: number;
    /** 输出 token 总量 */
    completionTokens?: number;
    /** token 总量 */
    totalTokens?: number;
    /** 输入缓存命中 token */
    promptCacheHitTokens?: number;
    /** 输入缓存未命中 token */
    promptCacheMissTokens?: number;
    /** 输入缓存写入 token */
    promptCacheWriteTokens?: number;
    /** 输出文本 token（多模态，本期传 0） */
    outputTextTokens?: number;
    /** 输出图片 token（图片接口，本期传 0） */
    outputImageTokens?: number;
    /** 生成图片张数（图片接口，本期传 0） */
    outputImageCounts?: number;
    /** 产品版本（端侧 extVersion） */
    productVersion?: string;
    /** 产品形态：saas / exclusive / hosted */
    productConfigType?: string;
    /** IDE 类型 */
    ideType?: string;
    /** IDE 名称 */
    ideName?: string;
    /** IDE 版本 */
    ideVersion?: string;
    /** 运行环境信息 */
    runEnv?: string;
    /** 调用接口名/接口类型 */
    interface?: string;
    /** 用户 ID（未登录可空，processor 兜底） */
    userId?: string;
    /** 用户名 */
    userName?: string;
    /** 用户类型 */
    user_type?: string;
    /** 企业 ID */
    enterpriseId?: string;
    /** 是否内领企业（1 是，0 否） */
    isInternalEnterprise?: number;
    /** 调用方团队名称 */
    team_name?: string;
    /** 客户端 IP（clientIp processor 自动填） */
    clientIp?: string;
}
