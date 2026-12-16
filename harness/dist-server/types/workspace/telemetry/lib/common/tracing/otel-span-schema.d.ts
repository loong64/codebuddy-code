/**
 * OTEL Span Schema — Single Source of Truth
 *
 * This file defines the canonical span names, attribute keys, and event names
 * that CodeBuddy Code exports via OpenTelemetry.
 *
 * Both the implementation code and the monitoring.md documentation MUST
 * reference this schema. The contract test (otel-span-schema.spec.ts)
 * ensures the real OTel SDK output matches these definitions exactly.
 *
 * When adding a new span attribute or event:
 * 1. Add it here first
 * 2. Implement in the hook code
 * 3. Update monitoring.md
 * 4. Run the contract test
 */
export declare const SPAN_NAME_INTERACTION = "codebuddy_code.interaction";
export declare const SPAN_NAME_TOOL = "codebuddy_code.tool";
export declare const SPAN_NAME_SUBAGENT = "codebuddy_code.subagent";
export declare const SPAN_NAME_TEAMMATE_BUSY = "codebuddy_code.teammate_busy";
export declare const SPAN_NAME_MCP_CALL = "codebuddy_code.mcp_call";
export declare const SPAN_NAME_CONTEXT_COMPACT = "codebuddy_code.context_compact";
export declare const SPAN_NAME_SESSION_REPLAY = "codebuddy_code.session_replay";
export declare const SPAN_NAME_MODEL_STREAM = "codebuddy_code.model_stream";
export declare const SPAN_NAME_USER_INPUT_WAIT = "codebuddy_code.user_input_wait";
export declare const ATTR_CONVERSATION_REQUEST_ID = "conversation.request.id";
export declare const ATTR_WORKBUDDY_SESSION_ID = "workbuddy.session.id";
export declare const ATTR_WORKBUDDY_PROJECT_ID = "workbuddy.project.id";
export declare const ATTR_WORKBUDDY_CONVERSATION_ID = "workbuddy.conversation.id";
export declare const ATTR_WORKBUDDY_UID = "workbuddy.uid";
export declare const ATTR_WORKBUDDY_PROMPT_REQUEST_ID = "workbuddy.prompt_request_id";
export declare const ATTR_WORKBUDDY_REQUEST_ID = "workbuddy.request_id";
export declare const ATTR_WORKBUDDY_MESSAGE_ID = "workbuddy.message_id";
export declare const ATTR_WORKBUDDY_SOURCE = "workbuddy.source";
export declare const ATTR_WORKBUDDY_MODE = "workbuddy.mode";
export declare const ATTR_WORKBUDDY_WELCOME_MODE = "workbuddy.welcome_mode";
export declare const ATTR_WORKBUDDY_MODEL = "workbuddy.model";
export declare const ATTR_WORKBUDDY_MODEL_IS_THINKING = "workbuddy.model_is_thinking";
export declare const ATTR_WORKBUDDY_REASONING_EFFORT = "workbuddy.reasoning_effort";
export declare const ATTR_WORKBUDDY_IS_PLAYGROUND = "workbuddy.is_playground";
export declare const ATTR_WORKBUDDY_COLOR_SCHEME = "workbuddy.color_scheme";
export declare const ATTR_WORKBUDDY_ARDOT_FILE_ACTION = "workbuddy.ardot_file_action";
export declare const ATTR_WORKBUDDY_EXPERT_ID = "workbuddy.expert_id";
export declare const ATTR_WORKBUDDY_HAS_EXPERT_META = "workbuddy.has_expert_meta";
export declare const ATTR_WORKBUDDY_CLIENT_SEND_TIME = "workbuddy.client_send_time";
export declare const ATTR_WORKBUDDY_CLIENT_TO_MAIN_MS = "workbuddy.client_to_main_ms";
export declare const ATTR_WORKBUDDY_STOP_REASON = "workbuddy.stop_reason";
export declare const ATTR_WORKBUDDY_STATUS = "workbuddy.status";
export declare const ATTR_WORKBUDDY_OK = "workbuddy.ok";
export declare const ATTR_WORKBUDDY_DURATION_MS = "workbuddy.duration_ms";
export declare const ATTR_WORKBUDDY_ERROR_NAME = "workbuddy.error_name";
export declare const ATTR_WORKBUDDY_ERROR_MESSAGE = "workbuddy.error_message";
export declare const ATTR_WORKBUDDY_OUTCOME = "workbuddy.outcome";
export declare const ATTR_WORKBUDDY_MESSAGE_CONTENT_LENGTH = "workbuddy.message_content_length";
export declare const ATTR_WORKBUDDY_MENTION_CONTEXTS = "workbuddy.mention_contexts";
export declare const SPAN_TYPE_INTERACTION = "interaction";
export declare const SPAN_TYPE_TOOL = "tool";
export declare const SPAN_TYPE_SUBAGENT = "subagent";
export declare const SPAN_TYPE_TEAMMATE_BUSY = "teammate_busy";
export declare const SPAN_TYPE_MCP_CALL = "mcp_call";
export declare const SPAN_TYPE_CONTEXT_COMPACT = "context_compact";
export declare const SPAN_TYPE_SESSION_REPLAY = "session_replay";
export declare const SPAN_TYPE_MODEL_STREAM = "model_stream";
export declare const SPAN_TYPE_MODEL_REQUEST = "model_request";
export declare const SPAN_TYPE_USER_INPUT_WAIT = "user_input_wait";
export declare const ATTR_STREAM_CHUNKS_RECEIVED = "stream.chunks.received";
export declare const ATTR_STREAM_CHUNKS_APPLIED = "stream.chunks.applied";
export declare const ATTR_STREAM_STATUS = "stream.status";
export declare const ATTR_STREAM_FIRST_CHUNK_AT_MS = "stream.first_chunk_at_ms";
export declare const EVENT_CHUNK_BATCH_RECEIVED = "chunk_batch_received";
export declare const EVENT_CHUNK_BATCH_APPLIED = "chunk_batch_applied";
export declare const EVENT_STALL_RECEIVED = "stall_received";
export declare const EVENT_STALL_APPLY = "stall_apply";
export declare const EVENT_STREAM_COMPLETED = "stream_completed";
export declare const EVENT_STREAM_FAILED = "stream_failed";
export declare const EVENT_DAEMON_PROMPT_FORWARD = "daemon.prompt.forward";
export declare const EVENT_DAEMON_PROMPT_FORWARD_FAILED = "daemon.prompt.forward.failed";
/** Always recorded on interaction spans */
export declare const INTERACTION_ATTRS: {
    readonly SPAN_TYPE: 'span.type';
    readonly CONVERSATION_ID: 'conversation.id';
    readonly CONVERSATION_AGENT: 'conversation.agent';
};
/** Recorded when prompt is present (length is always recorded; content gated by OTEL_LOG_USER_PROMPTS) */
export declare const INTERACTION_PROMPT_ATTRS: {
    readonly USER_PROMPT: 'user_prompt';
    readonly USER_PROMPT_LENGTH: 'user_prompt_length';
};
/**
 * Recorded on the root interaction span when the turn completes successfully
 * (length is always recorded; content gated by OTEL_LOG_USER_PROMPTS, same switch
 * as the user prompt — input/output are symmetric in sensitivity).
 * Mapped to output.value by GenAiSemanticSpanExporter (AGENT kind).
 */
export declare const INTERACTION_OUTPUT_ATTRS: {
    readonly ASSISTANT_OUTPUT: 'assistant_output';
    readonly ASSISTANT_OUTPUT_LENGTH: 'assistant_output_length';
};
/** Recorded only when conversation is cancelled */
export declare const INTERACTION_CANCEL_ATTRS: {
    readonly CONVERSATION_CANCELLED: 'conversation.cancelled';
};
/** Always recorded on subagent spans */
export declare const SUBAGENT_ATTRS: {
    readonly SPAN_TYPE: 'span.type';
    readonly CONVERSATION_ID: 'conversation.id';
    readonly AGENT_ID: 'agent_id';
    readonly AGENT_TYPE: 'agent_type';
};
export declare const TEAMMATE_BUSY_ATTRS: {
    readonly SPAN_TYPE: 'span.type';
    readonly TEAM_NAME: 'team_name';
    readonly TEAMMATE_NAME: 'teammate_name';
    readonly SESSION_ID: 'session_id';
};
export declare const CONTEXT_COMPACT_ATTRS: {
    readonly SPAN_TYPE: 'span.type';
    readonly COMPACTION_ID: 'compact.id';
    readonly REQUEST_ID: 'compact.request_id';
    readonly COMPACT_TYPE: 'compact.type';
    readonly COMPACT_STRATEGY: 'compact.strategy';
};
export declare const SESSION_REPLAY_ATTRS: {
    readonly SPAN_TYPE: 'span.type';
    readonly ACTIVE_ITEMS: 'active_items';
    readonly EVENTS: 'events';
};
export declare const MODEL_STREAM_ATTRS: {
    readonly SPAN_TYPE: 'span.type';
    readonly CHUNK_COUNT: 'chunk_count';
    readonly TOTAL_BYTES: 'total_bytes';
    readonly FIRST_TOKEN_MS: 'first_token_ms';
};
/**
 * 模型流内三类内容的解码区间（#220489）。
 *
 * `*_start_ms` 是首次出现的偏移，`*_duration_ms` 是首次到最后一次的间隔；
 * 两个起点都以「本次请求发出」为 0（与 `first_token_ms` 同源），不是 span 的开始时间。
 * 区间之间可以重叠（思考与正文可能交错），因此不能相加当成总耗时。
 * 该类内容未出现时两个字段一起省略，不写 0。
 */
export declare const MODEL_STREAM_DECODE_ATTRS: {
    readonly THINK_START_MS: 'wb.model.decode.think_start_ms';
    readonly THINK_DURATION_MS: 'wb.model.decode.think_duration_ms';
    readonly TEXT_START_MS: 'wb.model.decode.text_start_ms';
    readonly TEXT_DURATION_MS: 'wb.model.decode.text_duration_ms';
    readonly TOOL_GEN_START_MS: 'wb.model.decode.tool_gen_start_ms';
    readonly TOOL_GEN_DURATION_MS: 'wb.model.decode.tool_gen_duration_ms';
};
/** 流异常中断的稳定分类，用于 `wb.model.stream_disconnected` 的 `wb.stream.reason`。 */
export declare const MODEL_STREAM_DISCONNECT_REASONS: {
    /** 未收到 finish_reason 就关闭/出错，且不是用户主动停止，也不是超时。 */
    readonly INTERRUPTED: 'interrupted';
    /** 读到一半失败（axios/socket error）。 */
    readonly STREAM_ERROR: 'stream_error';
    /** 首 token 或流内静默超时。 */
    readonly TIMEOUT: 'timeout';
    /** 上游在流内下发模型错误帧。 */
    readonly MODEL_ERROR: 'model_error';
};
export type ModelStreamDisconnectReason = (typeof MODEL_STREAM_DISCONNECT_REASONS)[keyof typeof MODEL_STREAM_DISCONNECT_REASONS];
/** 空流被判定作废时的原因，用于 `wb.model.empty_stream` 的 `wb.stream.empty_kind`。 */
export declare const MODEL_STREAM_EMPTY_KINDS: {
    /** 只有占位/心跳帧，没有任何内容。 */
    readonly NO_TOKEN: 'no_token';
    /** 只有思考，没有正文或工具调用，无法承载最终输出。 */
    readonly REASONING_ONLY: 'reasoning_only';
    /** 收到 chunk 但全是占位帧就断开。 */
    readonly PLACEHOLDER: 'placeholder';
};
export type ModelStreamEmptyKind = (typeof MODEL_STREAM_EMPTY_KINDS)[keyof typeof MODEL_STREAM_EMPTY_KINDS];
export declare const MODEL_STREAM_EVENT_FIRST_TOKEN = "first_token_received";
export declare const MODEL_STREAM_EVENT_CHUNK_PROGRESS = "chunk_progress";
/** 流被异常中断（断流），每次流最多一次。带已收 chunk/字节，保留已观测的分段。 */
export declare const MODEL_STREAM_EVENT_DISCONNECTED = "wb.model.stream_disconnected";
/** 正常结束但没有有效输出、被判定作废。与断流分开，便于区分「上游没吐」和「连不上」。 */
export declare const MODEL_STREAM_EVENT_EMPTY = "wb.model.empty_stream";
/** Always recorded on user_input_wait spans */
export declare const USER_INPUT_WAIT_ATTRS: {
    readonly SPAN_TYPE: 'span.type';
    readonly TOOL_NAME: 'tool_name';
    readonly TOOL_CALL_ID: 'tool.call_id';
    readonly QUESTION_COUNT: 'question.count';
    readonly END_REASON: 'end_reason';
};
export declare const USER_INPUT_WAIT_END_REASONS: {
    readonly USER_DECISION: 'user_decision';
    readonly ABORT: 'abort';
    readonly CANCELLED: 'cancelled';
    readonly TIMEOUT: 'timeout';
    readonly ANSWER_TIMEOUT: 'answer_timeout';
    readonly PROMPT_IDLE: 'prompt_idle';
    readonly SUPERSEDED: 'superseded';
    readonly CONVERSATION_STOP: 'conversation_stop';
    readonly ERROR: 'error';
};
export type UserInputWaitEndReason = (typeof USER_INPUT_WAIT_END_REASONS)[keyof typeof USER_INPUT_WAIT_END_REASONS];
/** Always recorded on tool spans */
export declare const TOOL_BASE_ATTRS: {
    readonly SPAN_TYPE: 'span.type';
    readonly TOOL_NAME: 'tool_name';
    readonly TOOL_CALL_ID: 'tool.call_id';
};
/**
 * 工具调度与排队属性（#220489）。
 *
 * `QUEUE_WAIT_MS` 由 SDK 调度器在读入参前打点，只覆盖「已获准执行」这一段的等待：
 * 获批后重新入队时会再累计一次，审批本身的等待走 `user_input_wait`，两者不相加。
 * 拿不到真实排队时刻时省略，不写 0。
 */
export declare const TOOL_SCHEDULE_ATTRS: {
    readonly QUEUE_WAIT_MS: 'wb.tool.queue_wait_ms';
    readonly IS_CONCURRENCY_SAFE: 'wb.tool.is_concurrency_safe';
    readonly SEARCH_MODE: 'wb.tool.search.mode';
    readonly SEARCH_EFFECTIVE_MODE: 'wb.tool.search.effective_mode';
};
/** `gen_ai.operation.name` 在工具 Span 上的取值（OTel GenAI SemConv）。 */
export declare const GEN_AI_OPERATION_EXECUTE_TOOL = "execute_tool";
/** Recorded when OTEL_LOG_TOOL_DETAILS=1: tool input JSON */
export declare const TOOL_INPUT_ATTRS: {
    readonly TOOL_INPUT: 'tool_input';
    readonly TOOL_INPUT_TRUNCATED: 'tool_input_truncated';
    readonly TOOL_INPUT_ORIGINAL_LENGTH: 'tool_input_original_length';
};
/** Recorded when OTEL_LOG_TOOL_DETAILS=1: tool-specific detail attributes */
export declare const TOOL_DETAIL_ATTRS: {
    readonly FILE_PATH: 'file.path';
    readonly FILE_OFFSET: 'file.offset';
    readonly FILE_LIMIT: 'file.limit';
    readonly FILE_SIZE: 'file.size';
    readonly EDIT_COUNT: 'edit.count';
    readonly COMMAND: 'command';
    readonly COMMAND_TIMEOUT: 'command.timeout';
    readonly GLOB_PATTERN: 'glob.pattern';
    readonly GLOB_PATH: 'glob.path';
    readonly GREP_PATTERN: 'grep.pattern';
    readonly GREP_PATH: 'grep.path';
    readonly GREP_GLOB: 'grep.glob';
    readonly HTTP_URL: 'http.url';
    readonly SEARCH_QUERY: 'search.query';
    readonly AGENT_PROMPT: 'agent.prompt';
    readonly AGENT_TYPE: 'agent.type';
    readonly MCP_SERVER: 'mcp.server';
    readonly MCP_TOOL: 'mcp.tool';
    readonly MCP_INPUT: 'mcp.input';
    readonly QUESTION_COUNT: 'question.count';
};
/** Enterprise primary filtering; the shared Galileo spans remain untouched. */
export declare const MANAGED_PROMPT_ATTRS: Set<string>;
export declare const MANAGED_TOOL_DETAIL_ATTRS: Set<string>;
export declare const MANAGED_TOOL_CONTENT_ATTRS: Set<string>;
export declare const MANAGED_TOOL_CONTENT_EVENTS: Set<string>;
export declare const MANAGED_EXCEPTION_CONTENT_ATTRS: Set<string>;
/** Member-only sources (OTEL_SEMCONV=agentlens, inline OTEL_LOG_RAW_API_BODIES) never reach an enterprise primary. */
export declare const MANAGED_LOCAL_ONLY_ATTR_PREFIX = "llm.";
export declare const MANAGED_RAW_API_BODY_EVENTS: Set<string>;
export declare const TOOL_EVENT_INPUT = "tool_input";
export declare const TOOL_EVENT_RESULT = "tool_result";
export declare const TOOL_EVENT_ATTRS: {
    readonly CONTENT: 'content';
    readonly CONTENT_TRUNCATED: 'content_truncated';
    readonly CONTENT_ORIGINAL_LENGTH: 'content_original_length';
};
/** Tool input attribute truncation (~4KB, for OTEL_LOG_TOOL_DETAILS) */
export declare const TOOL_INPUT_MAX_SIZE = 4096;
/** Tool content event truncation (60KB, for OTEL_LOG_TOOL_CONTENT) */
export declare const TOOL_CONTENT_MAX_SIZE = 61440;
/** Truncation suffix appended when content exceeds max size */
export declare const TRUNCATION_SUFFIX = "\n\n[TRUNCATED - Content exceeds 60KB limit]";
/** 源头补丁写入的中性属性（`llm.*`）。exporter 再映射为 `gen_ai.*`。 */
export declare const LLM_SOURCE_ATTRS: {
    readonly SYSTEM: 'llm.system';
    readonly REQUEST_PARAMETERS: 'llm.request.parameters';
    readonly REQUEST_TEMPERATURE: 'llm.request.temperature';
    readonly REQUEST_TOP_P: 'llm.request.top_p';
    readonly REQUEST_MAX_TOKENS: 'llm.request.max_tokens';
    readonly INPUT_MESSAGES: 'llm.input.messages';
    readonly INPUT_TRUNCATED: 'llm.input.truncated';
    readonly PROMPT_COUNT: 'llm.prompt.count';
    readonly OUTPUT_CONTENT: 'llm.output.content';
    readonly OUTPUT_TRUNCATED: 'llm.output.truncated';
    readonly COMPLETION_0_ROLE: 'llm.completion.0.role';
    readonly COMPLETION_0_CONTENT: 'llm.completion.0.content';
    readonly USAGE_PROMPT_TOKENS: 'llm.usage.prompt_tokens';
    readonly USAGE_COMPLETION_TOKENS: 'llm.usage.completion_tokens';
    readonly USAGE_TOTAL_TOKENS: 'llm.usage.total_tokens';
    readonly USER_FIRST_TOKEN_MS: 'llm.user.first_token_ms';
};
/** 源头 messages / completion 各自的硬截断上限（32KB），避免超大 payload（见方案 §10.3）。 */
export declare const LLM_SOURCE_VALUE_MAX_SIZE = 32768;
/**
 * 逐条 prompt 索引展开时单条 content 的截断上限（8KB）。
 * 单条消息通常远小于整体 messages，8KB 足够覆盖绝大多数单条，
 * 又避免超长单条（如整份文件粘贴）撑爆单 span。
 */
export declare const LLM_SOURCE_PROMPT_VALUE_MAX_SIZE = 8192;
/**
 * 逐条 prompt 索引展开的最大条数上限。
 * 配合 provider 的 attributeCountLimit（提高到 512）使用：
 * 每条最多 role/content/tool_call_id + 数个 tool_calls 子字段，
 * 200 条足以覆盖极长对话，同时给其余 gen_ai.* / 原始属性留出配额。
 */
export declare const MAX_PROMPT_MESSAGES = 200;
export declare const GEN_AI_SPAN_KIND: {
    readonly CHAIN: 'CHAIN';
    readonly AGENT: 'AGENT';
    readonly LLM: 'LLM';
    readonly TOOL: 'TOOL';
    readonly TASK: 'TASK';
    readonly EMBEDDING: 'EMBEDDING';
    readonly RETRIEVER: 'RETRIEVER';
    readonly RERANKER: 'RERANKER';
};
export declare const GEN_AI_OPERATION_NAME: {
    readonly INVOKE_AGENT: 'INVOKE_AGENT';
    readonly CHAT: 'CHAT';
    readonly TASK: 'TASK';
};
export declare const GEN_AI_ATTRS: {
    readonly SPAN_KIND: 'gen_ai.span.kind';
    readonly OPERATION_NAME: 'gen_ai.operation.name';
    readonly SYSTEM: 'gen_ai.system';
    readonly MODEL_NAME: 'gen_ai.model_name';
    readonly REQUEST_MODEL: 'gen_ai.request.model';
    readonly RESPONSE_MODEL: 'gen_ai.response.model';
    readonly REQUEST_PARAMETERS: 'gen_ai.request.parameters';
    readonly REQUEST_MAX_TOKENS: 'gen_ai.request.max_tokens';
    readonly REQUEST_TEMPERATURE: 'gen_ai.request.temperature';
    readonly REQUEST_TOP_P: 'gen_ai.request.top_p';
    readonly REQUEST_IS_STREAM: 'gen_ai.request.is_stream';
    readonly RESPONSE_FINISH_REASON: 'gen_ai.response.finish_reason';
    readonly USAGE_INPUT_TOKENS: 'gen_ai.usage.input_tokens';
    readonly USAGE_OUTPUT_TOKENS: 'gen_ai.usage.output_tokens';
    readonly USAGE_TOTAL_TOKENS: 'gen_ai.usage.total_tokens';
    readonly USAGE_CACHE_CREATION_INPUT_TOKENS: 'gen_ai.usage.cache_creation.input_tokens';
    readonly USAGE_CACHE_READ_INPUT_TOKENS: 'gen_ai.usage.cache_read.input_tokens';
    readonly RESPONSE_TIME_TO_FIRST_TOKEN: 'gen_ai.response.time_to_first_token';
    readonly USER_TIME_TO_FIRST_TOKEN: 'gen_ai.user.time_to_first_token';
    readonly SESSION_ID: 'gen_ai.session.id';
    readonly USER_ID: 'gen_ai.user.id';
    readonly FRAMEWORK: 'gen_ai.framework';
    readonly BUSINESS_SCENARIO: 'gen_ai.business.scenario';
};
/** 源头（llm.*）逐条 prompt 索引 key 构造器。 */
export declare const LLM_PROMPT_KEYS: {
    readonly role: (i: number) => string;
    readonly content: (i: number) => string;
    readonly toolCallId: (i: number) => string;
    readonly toolCallCount: (i: number) => string;
    readonly toolCall: (i: number, j: number) => {
        id: string;
        name: string;
        arguments: string;
    };
};
/** 目标（gen_ai.*）逐条 prompt 索引 key 构造器（对齐 agentLens 文档字段）。 */
export declare const GEN_AI_PROMPT_KEYS: {
    readonly role: (i: number) => string;
    readonly content: (i: number) => string;
    readonly toolCallId: (i: number) => string;
    readonly toolCall: (i: number, j: number) => {
        id: string;
        name: string;
        arguments: string;
    };
};
export declare const GEN_AI_COMPLETION_ATTRS: {
    readonly COMPLETION_0_ROLE: 'gen_ai.completion.0.role';
    readonly COMPLETION_0_CONTENT: 'gen_ai.completion.0.content';
    readonly COMPLETION_0_REASONING_CONTENT: 'gen_ai.completion.0.reasoning_content';
};
export declare const GEN_AI_TOOL_ATTRS: {
    readonly NAME: 'tool.name';
    readonly DESCRIPTION: 'tool.description';
    readonly PARAMETERS: 'tool.parameters';
    readonly CALL_ID: 'tool.call.id';
};
export declare const GEN_AI_TOOL_EXT_ATTRS: {
    readonly SKILL_SOURCE: 'gen_ai.skill.source';
    readonly SKILL_NAME: 'gen_ai.skill.name';
    readonly SKILL_ID: 'gen_ai.skill.id';
    readonly SKILL_VERSION: 'gen_ai.skill.version';
    readonly MCP_SERVER_URL: 'gen_ai.mcp.server_url';
    readonly MCP_SERVER_NAME: 'gen_ai.mcp.server_name';
    readonly MCP_TOOL_NAME: 'gen_ai.mcp.tool_name';
    readonly MCP_TRANSPORT: 'gen_ai.mcp.transport';
};
export declare const GEN_AI_IO_ATTRS: {
    readonly INPUT_VALUE: 'input.value';
    readonly INPUT_MIME_TYPE: 'input.mime_type';
    readonly OUTPUT_VALUE: 'output.value';
    readonly OUTPUT_MIME_TYPE: 'output.mime_type';
};
