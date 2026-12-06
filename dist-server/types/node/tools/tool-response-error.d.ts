/**
 * PostToolUse `tool_response` 的执行结果判定与 MCP 错误提取：工具监控/埋点的唯一口径。
 *
 * 终态分三类（对齐 agent-cli-observability-design §9）：
 * - `error`：工具显式返回失败标记（顶层 / `_meta` 的 `is_error` / `isError`），或
 *   返回 `ToolResult.error`（经 `ToolManager.extractRawResponse` 归一化为 `is_error`）；
 * - `cancelled`：会话已主动中止且工具返回 `ToolResult.error`（归一化为 `is_cancelled`），
 *   既不记失败，也不记成功；
 * - `success`：其余正常完成结果。
 *
 * 同时处理 MCP 直连（content 块数组 + 非枚举 `_meta` / `structuredContent` /
 * `_error_diagnostic`）与 DeferExecuteTool 包装形态：
 * - 为 MCP 失败提供稳定数字错误码归一（10000-10099，对齐 agent-craft-core）与 `error_reason`；
 * - 对外部 MCP 诊断文本统一经 `mcpDiagnosticText` 脱敏后再按上报方上限截断。
 */
export type ToolResponseOutcome = 'success' | 'error' | 'cancelled';
export interface ToolErrorContextOptions {
    toolName?: string;
    targetToolName?: string;
    maxLength?: number;
    /** 调用方已知来源为 MCP 时显式声明，避免 toolName 缺失且无 structuredContent 时掉入非 MCP 兜底。 */
    isMcp?: boolean;
}
/** `mcp-server-manager` 在超大结果落盘前留下的原始失败诊断非枚举键。 */
export declare const MCP_ERROR_DIAGNOSTIC_PROP = "_error_diagnostic";
/** 判断该工具响应是否来自 MCP / 外部工具（决定是否走 MCP 码段归一与外部文本脱敏）。 */
export declare function isMcpToolResponse(response: unknown, options?: ToolErrorContextOptions): boolean;
/**
 * 顶层或 `_meta` 上是否带了明确的失败标记。
 *
 * 这里不能排除数组：MCP 的 tool_response 仍是 content block 数组，失败标记由
 * `mcp-server-manager` 作为非枚举 `is_error` / `_meta` 挂在数组上。
 */
export declare function isToolResponseError(toolResponse: unknown): boolean;
/**
 * 顶层或 `_meta` 上是否带了明确的用户取消标记（仅在非 error 时生效）。
 * 取消是独立终态：既不触发失败上报，也不能按成功上报。
 */
export declare function isToolResponseCancelled(toolResponse: unknown): boolean;
/** PostToolUse `tool_response` 的统一三态结果。 */
export declare function resolveToolResponseOutcome(toolResponse: unknown): ToolResponseOutcome;
/**
 * MCP content 块 / ToolResult content → 可读文本。
 *
 * 图片只保留 mime 占位，避免 base64 正文进入埋点；resource 优先正文，其次是 URI。
 */
export declare function toolContentText(value: unknown): string;
/**
 * 提取失败响应里的错误说明，供所有监控 hook / trace span 共用。
 *
 * 优先级：
 * 1. 超大 MCP 失败响应落盘前留存的 `_error_diagnostic`；
 * 2. 对象字段：`error` > `message` > `content` > `stderr`（跳过空白串；保持 REPL 简洁 `error` 优先于长 JSON `content`）；
 * 3. MCP 直连内容块数组：从块中提取文本（跳过图片 base64）；
 * 4. `structuredContent` 兜底（content 为空时）。
 */
export declare function extractToolResponseErrorMessage(toolResponse: unknown): unknown;
/** 字符串形态的原始错误诊断提取（无值返回空串，未脱敏、未截断）。 */
export declare function extractToolErrorMessage(response: unknown): string;
/**
 * 提取供埋点上报的诊断正文：MCP / 外部工具统一经 `mcpDiagnosticText` 脱敏，
 * 再按调用方上限截断；内置工具保留原语义并按上限截断。
 */
export declare function extractSanitizedToolErrorMessage(response: unknown, options?: ToolErrorContextOptions): string;
/**
 * 提取机器可读的细分错误原因（如 `tab_not_found`、`stale_tab`、`ref_not_absolute`），
 * 用于 Galileo `error_reason` 下钻和 MCP 错误码映射。
 */
export declare function extractToolErrorReason(response: unknown): string;
/**
 * 结构化错误码：
 * 1. 显式 `tool_error_code`（顶层 → `_meta`）；
 * 2. MCP 工具按 `structuredContent` / `_meta['sheetagent/telemetry']` / 工具语义映射到 `10000-10099`，
 *    无更细分类时兜底 `10006`（`McpToolExecutionError`），不再掉入 `99999`；
 * 3. 非 MCP 工具缺失时保持兜底 `99999`（`UnknownToolError`）。
 */
export declare function extractToolErrorCode(response: unknown, options?: ToolErrorContextOptions): string;
/** 错误码对应的枚举名；枚举里没有的码（如插件私有码）优先用响应自带的 tool_error_name。 */
export declare function extractToolErrorName(response: unknown, toolErrorCode: string): string;
/** 错误大类：顶层 error_type/errorType，缺失时用调用方给的兜底值。 */
export declare function extractToolErrorType(response: unknown, fallback?: string): string;
/**
 * 把 `ToolResult.error` 归一化进 hook 契约的 `tool_response`。
 *
 * - 响应是对象：补 `is_error`（取消态补 `is_cancelled`），已有 `error` 文案则保留工具自己的；
 * - 响应是字符串/标量：包成 `{ is_error | is_cancelled, error, content }`，原文留在 `content`；
 * - 响应是数组（如 MCP content blocks）：保持数组契约与 JSON 序列化形态不变，
 *   浅拷贝数组并保留 `_meta` 等非枚举属性，再以非枚举属性挂上 `is_error` / `is_cancelled` 与 `error`；
 * - 没有 `ToolResult.error`：原样返回。
 */
export declare function withToolResultError(rawResponse: unknown, error: unknown, options?: {
    cancelled?: boolean;
}): unknown;
/**
 * 当 `rawResponse` 已带失败标记（如 MCP 的 `{ is_error, tool_error_code }` 或 ReadTool / Bash
 * 沙箱失败），但正文留在 `ToolResult` 上时，在副本里补齐 `error` 字段并延续 shell 遥测映射，
 * 不修改调用方持有的对象。
 */
export declare function withToolErrorDiagnostic(rawResponse: unknown, toolResult: {
    content?: unknown;
    error?: unknown;
    renderer?: {
        type?: unknown;
        value?: unknown;
    };
    mcpMeta?: {
        structuredContent?: Record<string, unknown>;
        _meta?: Record<string, unknown>;
    };
} | undefined): unknown;
