/**
 * 交互类问题工具（AskUserQuestion / ask_followup_question / pick_location 等）——
 * 前后端共享的单一真源（SoT）。
 *
 * 这些工具的 pending 是"等用户回答"的合法长态，不应被 prompt idle timeout / reclaim
 * 收尾逻辑强制改成 failed/cancelled。否则会落盘 tool_call_update(failed)，重连回放时
 * 前端把 AskUserQuestion 的 failed 收口为 cancelled，造成"对话页已取消"但 session 状态
 * 仍是 awaiting_input（侧栏"待确认"）的分歧（issue #62497 及其复发）。
 *
 * 消费方（都必须从本文件 import，禁止平行维护副本——历史上副本失同步曾导致 #62497 复发）：
 * - agent-cli: AcpBroadcastService.broadcastToolCallFailedForSession（reclaim 收尾广播）
 * - agent-ui: ACPMessageAccumulator.markPendingToolsAsFailed（preserveInteractiveQuestions）
 * - agent-ui: process-history.ts cancelAllPendingToolCalls（history replay 末轮兜底）
 * - agent-ui: colleagues-panel acp-chat-runtime normalizeTerminalToolNotification（#86876）
 *
 * 新增交互类问题工具时只需在 INTERACTIVE_QUESTION_TOOL_NAMES 加一行，三处自动生效。
 */
export declare const INTERACTIVE_QUESTION_TOOL_NAMES: ReadonlySet<string>;
/**
 * 将工具名归一化为用于匹配的短名（小写）。
 *
 * MCP 工具以 `mcp__<server>__<tool>` 全限定名注入（如 `mcp__connector-proxy__pick_location`），
 * 取末段 `__` 之后的裸名再小写；内置工具名（`AskUserQuestion`、`ask_followup_question` 等）
 * 不含 `__`，split 后末段仍是自身。这样无论工具以全限定名还是裸名出现都能命中集合。
 */
export declare function normalizeInteractiveToolName(name: string): string;
/**
 * 判断一个工具名是否为交互类问题工具。
 *
 * 接受 unknown 以兼容跨 SDK 边界的 payload（history replay 时 tool.name 可能缺失/非字符串）。
 * 内部先归一化（处理 MCP 全限定名）再查表，因此 `mcp__connector-proxy__pick_location`
 * 与 `pick_location` 都能命中。
 */
export declare function isInteractiveQuestionTool(toolName: unknown): boolean;
