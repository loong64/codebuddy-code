/**
 * MCP 工具调用遥测（`mcp_tool_call`）。
 *
 * 字段名必须是 `/v2/report` 落库表 `otel.events` 的真实列名（定宽表，未知字段会导致
 * JSONEachRow 整行被拒，见 craft.ts `ToolCallLoopTelemetry` 注释）。因此插件侧的业务
 * 遥测（目前仅 workbuddy-sheetagent 插件，MCP server 名 `sheetagent`）复用 `type` / `reason` / `count` / `total` /
 * `finishReason` / `source` 这几个通用列承载，语义映射见 agent-cli `mcp-sheetagent-telemetry.ts`。
 * 非 sheetagent 工具这些字段保持原值（`type` / `source` 为空串，其余不写）。
 */
export interface McpToolCallTelemetry {
    id: string;
    name: string;
    toolName: string;
    toolArgs: string;
    /**
     * 工具调用是否成功。
     * 口径：sheetagent 工具（mcp__sheetagent__*）为“未抛异常 且 isError !== true 且插件上报的业务 status
     * 为 ok 或缺失”（soft_fail / hard_fail / timeout / blocked 均记失败）；其他工具仅看是否抛异常。
     */
    toolCallSuccessful: boolean;
    /** 通用列。sheetagent 承载插件上报的业务状态 status（ok / soft_fail / hard_fail / timeout / blocked）。 */
    type: string;
    /** 通用列。sheetagent 承载插件平台 platform（desktop / workbuddy / cloud_agent，白名单）；其他工具为空串。 */
    source: string;
    requestId: string;
    messageId: string;
    /** 本次 MCP 网络往返耗时（ms），不含 hook 开销；可选以保持向后兼容 */
    durationMs?: number;
    /** 通用列 otel.events.reason。sheetagent 承载 error_type。 */
    reason?: string;
    /** 通用列 otel.events.count。sheetagent 承载 upstream_calls（上游调用次数）。 */
    count?: number;
    /** 通用列 otel.events.total。sheetagent 承载 upstream_retries（上游重试次数）。 */
    total?: number;
    /** 通用列 otel.events.finishReason。sheetagent 承载 result_flags（逗号分隔）。 */
    finishReason?: string;
    /** sheetagent 插件源码版本（plugin_version）。otel.events 无此列，只进数仓明细 message。 */
    pluginVersion?: string;
    /** sheetagent 承载 error_type（同 reason），对齐 chat_tool_action.toolErrorCodeKey。 */
    toolErrorCodeKey?: string;
    /** 会话 ID（session.id）。 */
    conversationId?: string;
    /** SDK 工具调用 ID，与 chat_tool_action.toolCallId 一对一关联。 */
    toolCallId?: string;
    /** 链路追踪 ID。 */
    traceId?: string;
    /** 根请求 ID：主 agent 本轮 requestId，subagent 继承。 */
    rootRequestId?: string;
    /** 父 agent conversationId；主 agent 等于自身 conversationId。 */
    parentConversationId?: string;
    /** 发起调用的 agent 名称，如 sheet-agent。 */
    agentName?: string;
    /** Agent 角色类型：main / subagent / team 等。 */
    agentType?: string;
    /** 上报时间（调用结束时刻，ms）；开始时间 = presentAt - durationMs。 */
    presentAt?: number;
}
export interface McpServerActionTelemetry {
    id: string;
    name: string;
    action: 'install' | 'uninstall';
    actionSuccessful: boolean;
    isOfficial: boolean;
}
export interface McpSettingsChangeTelemetry {
    installedServerCount: number;
    marketServerCount: number;
    customServerCount: number;
}
export interface McpGetPromptTelemetry {
    id: string;
    name: string;
    toolName: string;
    toolArgs: string;
    toolCallSuccessful: boolean;
}
export interface McpSelectPromptTelemetry {
    conversationId: string;
    mode: 'ask' | 'craft' | 'plan' | 'debug';
    requestModelId: string;
    requestModelName: string;
    actionAt: number;
    name: string;
    toolName: string;
    toolCallCount: number;
}
