/**
 * 表示工艺请求的接口
 */
export interface CraftRequest {
    /** 代理版本 */
    agentVersion: string;
    /** 代理名称 */
    agentName: string;
    /** 模型 */
    model: string;
    /** 模型请求 */
    modelRequest: string;
    /** 模型响应 */
    modelResponse: string;
    /** 工作空间文件 */
    workSpaceFiles: string;
    /** 时间戳 */
    timestamp: number;
    /** 场景 */
    scene: string;
    /** 操作代码 */
    actionCode: string;
}
/**
 * Role of a model call, mirroring Claude Code's `x-claude-code-request-class`: main /
 * subagent / team agent loops, `compaction` summary calls, and `auxiliary` for other
 * one-shot helpers (title, WebFetch analysis, ...) on any Session.
 */
export type AgentType = 'main' | 'subagent' | 'team' | 'auxiliary' | 'compaction';
/**
 * Compaction class, with the values of Claude Code's `x-claude-code-compaction` /
 * `x-claude-code-context-compacted` headers.
 */
export type CompactionKind = 'manual' | 'auto' | 'reactive';
/**
 * Why the harness compacted (`blocking_limit` / `ptl` are Claude Code's terms):
 *
 * | trigger | kind | condition |
 * |---|---|---|
 * | `manual` | manual | `/compact` from any entry (TUI, IM, /server, typed command) |
 * | `pre_message_threshold` | auto | before a user message, tokens ≥ `tokenUsageThresholds.inputTokens.preMessage` |
 * | `cache_expired` | auto | before a user message, the used prompt cache is ≥ 1h old and tokens ≥ 50% of the budget |
 * | `model_switch` | auto | before a user message, a model switch is pending and tokens ≥ the new model's pre-message threshold; takes precedence over the other pre-message triggers |
 * | `emergency_threshold` | auto | before a model call, tokens ≥ `tokenUsageThresholds.inputTokens.emergency`; the call is sent, then interrupted |
 * | `blocking_limit` | auto | before a model call, tokens + max output would exceed the context budget; the call waits |
 * | `model_tool` | auto | the main model requested compaction through the Compact tool |
 * | `ptl` | reactive | the model rejected the prompt as too long |
 */
export type CompactionTrigger = 'plugin' | 'manual' | 'pre_message_threshold' | 'cache_expired' | 'model_switch' | 'emergency_threshold' | 'blocking_limit' | 'model_tool' | 'ptl';
export interface UserTaskFailedCreditRefundTelemetry {
    /** 用户 ID，对齐公共 userId 字段；业务侧显式传入，避免特定宿主未注入 UserinfoProvider 时缺失。 */
    userId: string;
    /** 会话 ID，对齐 chat_request_send.conversationId。 */
    conversationId: string;
    /** 当次实际调用 ID，对齐 chat_request_send.requestId。 */
    requestId: string;
    /** 用户一次输入的业务聚合根 ID。 */
    rootRequestId: string;
    /** 退费触发原因。 */
    reason: 'loop_detected' | 'abnormal_finish_reason';
}
/**
 * 工具调用循环的触发类型。
 *
 * - `consecutive_same_tool`：同一工具在单次请求内连续调用达到阈值（不区分入参）。
 * - `repeated_sequence`：连续工具调用构成周期性重复序列（如 AABAAB）。
 */
export type ToolCallLoopTriggerType = 'consecutive_same_tool' | 'repeated_sequence';
/**
 * 工具调用循环事件（loop_suspected / loop_continue / loop_auto_continue /
 * loop_jev_dismissed / loop_detected）的公共载荷。
 *
 * 看板口径，按事件码计数：
 * - 弹窗次数 = `loop_suspected`（只在弹窗展示时上报）
 * - 继续率 = `loop_continue / loop_suspected`
 * - 停止率 = `loop_detected / loop_suspected`
 * - 规则命中 = `loop_suspected + loop_auto_continue + loop_jev_dismissed`
 * - jev 放行率 = `loop_jev_dismissed / 规则命中`
 *
 * `loop_auto_continue` 与 `loop_jev_dismissed` 和 `loop_suspected` 互斥。
 * 一次弹窗先有 suspected，用户选择后再有 continue 或 detected，用 requestId 把展示和决策对齐。
 * 复核期间请求被取消不上报。
 *
 * `similarity` 在这些事件上是 jev 给出的「是循环」概率，不是代码相似度。没跑复核就不带这一列。
 *
 * 字段名必须是 `/v2/report` 落库表 `otel.events` 的真实列名：该表是 249 列定宽表，
 * 未知字段会导致 JSONEachRow 整行被拒（实测三个事件曾因 conversationRequestId /
 * triggerType / occurrences / patternLength 四个不存在的列而全部丢失）。因此这里
 * 用通用列承载业务语义，语义化名字只保留在 agent-cli 侧的 ToolCallLoopEvidence 里。
 */
export interface ToolCallLoopTelemetry {
    /** 用户 ID，与退费事件保持同源，避免特定宿主未注入 UserinfoProvider 时缺失。 */
    userId: string;
    /** 会话 ID，对齐 chat_request_send.conversationId。 */
    conversationId: string;
    /** 单次请求 ID，对齐 chat_request_send.requestId；弹窗展示与决策事件用它对齐。 */
    requestId: string;
    /** 用户一次输入的业务聚合根 ID，便于与退费事件按同一聚合键 join。 */
    rootRequestId: string;
    /** 触发类型（承载 ToolCallLoopTriggerType），用于按用户与触发类型分别统计。 */
    type: ToolCallLoopTriggerType;
    /** 触发时的工具名；重复序列取序列首个工具。 */
    toolName: string;
    /** 触发时命中的次数：连续同工具为调用次数，重复序列为模式重复轮数。 */
    count: number;
    /** 重复序列的周期长度；连续同工具为 1。 */
    total: number;
    /**
     * jev 复核给出的「是循环」概率。
     * 复用 otel.events 仅有的小数列 similarity：新增列会被 JSONEachRow 整行拒绝，
     * 其余数值列发送前会被收成整数。只有跑过复核的事件才带。
     */
    similarity?: number;
}
/**
 * cbc 作为底层 agent 上报的 chat_* 事件的公共字段（接口定义层，**不是**最外层全埋点公共字段）。
 */
export interface ChatTelemetryCommon {
    /** 会话 ID */
    conversationId: string;
    /** 请求 ID */
    requestId: string;
    /** 模型 ID */
    requestModelId: string;
    /** 模型名称 */
    requestModelName: string;
    /** 追踪 ID：同一次请求产生的各事件共享同一个值。`chat_tool_action` / `chat_message_status` 为必填，其余事件可选。 */
    traceId?: string;
    /**
     * 根请求 ID：主 agent 本轮的 requestId，subagent 继承此值。
     * 用于将一次用户消息触发的所有 agent 的上报聚合在一起。
     */
    rootRequestId?: string;
    /**
     * 父 agent 的 conversationId（即父 session.id）。
     * subagent/team 指向直接父级；主 agent 在请求级事件中等于自身 conversationId，在 message / tool 级事件中为空。
     */
    parentConversationId?: string;
    /** 渠道来源：发起来自 IM 渠道的会话携带渠道 ID，取值见 `docs/events/chat.md`「channel 枚举」。 */
    channel?: string;
}
/**
 * 聊天请求发送遥测数据接口
 */
export interface ChatRequestSendTelemetry extends ChatTelemetryCommon {
    /** 聊天模式 ask / craft / plan / expert；Buddy App 选中 mode 时改为该 mode 显示名称 */
    mode: string;
    /** Buddy App 选中的 scene 显示名称。复用 otel.events.scene，无选中时省略。 */
    scene?: string;
    /** 用户原始内容长度 */
    inputLength: number;
    /** 是否启用计划 */
    isPlan: boolean;
    /** 是否自动运行终端命令 */
    isAutoExecuteTerminal: boolean;
    /** 是否自动修改 */
    isAutoModify: boolean;
    /** Codebase 是否开启 */
    codebaseEnable: boolean;
    /** 是否开启 Max 模式（深度思考） */
    isMaxMode?: boolean;
    /** 上下文提及类型 */
    mentionContexts: string[];
    /** 知识库 id，是一个字符串数组 */
    knowledgeId: string[];
    /** 知识库 Name，是一个字符串数组 */
    knowledgeName: string[];
    /** codebase ID */
    codebaseId: string;
    /** 提及的上下文数量 */
    mentionContextCount: number;
    /** 使用的命令类型，枚举值：cr(代码审查)/fix(修复)/explain(解释)/tests(测试)/docs(文档) */
    command: string;
    /** 是否是自定义模型 */
    isCustomModel?: boolean;
    /** 自定义 agentId */
    customAgentId?: string;
    /** 自定义 agentName */
    customAgentName?: string;
    /** 专家 ID，mode 为 expert 时有值；推荐发送时为输入框里的专家 csv */
    expertId?: string;
    /** 输入过程 UUID，与推荐事件关联；未采纳推荐时也携带。 */
    inputAttemptId?: string;
    /** 本场次推荐 id，与 skill_recommend_* 四事件 JOIN */
    recommendId?: string;
    /** 发送时输入框里的技能 id（以及 Buddy mode/scene 绑定的技能 id），逗号分隔 */
    skillId?: string;
    /** 从推荐采纳且发送时仍选中的连接器目录 ID，多个以逗号分隔。 */
    connectorId?: string;
    /** 请求发送时间戳（毫秒） */
    presentAt?: number;
    /** 工作空间根目录 URI，供 VCS 事件处理器解析 Git 信息 */
    fileUri?: string;
    /**
     * 发出本次请求的 agent 类型名称，如 explore、general-purpose。
     * 主 agent 和 subagent 均有值。
     */
    agentName?: string;
    /**
     * Agent 角色类型：main = 主 agent，subagent = fork 子 agent，team = 团队成员 agent。
     * 用于区分同一次用户消息中不同角色的 agent 上报。
     */
    agentType?: AgentType;
    /** 发起场景 */
    source?: string;
}
/**
 * Chat 请求结束遥测数据接口（Issue #134500）。
 *
 * 对话终态（成功 / 失败 / 取消）时，UI 层由 `attachBusinessTelemetry` 的
 * `stateChange` 分支统一派单，通过 `wb.metrics.report` 走 WB SDK 发送，
 * 字段与 `chat_request_send` 复用 conversationId / requestId / source。
 */
export interface ChatResponseCompleteTelemetry {
    /** 会话 ID，对齐 `chat_request_send.conversationId` */
    conversationId: string;
    /**
     * 请求 ID，对齐 `chat_request_send.rootRequestId`（主 agent 本轮 requestId）。
     * 便于与 `chat_request_send` / `chat_request_response` JOIN。
     */
    requestId: string;
    /**
     * 产物类型统计，CSV 字符串（示例 `pdf:2,md:1`，对齐 PRD 示例 `diff:1,rule:2`）。
     *
     * key 为按文件扩展名归一的产物类型；无扩展名时按 workbuddy artifact `type`
     *（code / document / image / preview / data / file）保底。本轮无产物时为空字符串。
     */
    artifactType: string;
    /** 发起场景（本地 5 值之一：work / code / design / assistant_local / project_local），对齐 `chat_request_send.source` */
    source?: string;
}
/**
 * 用户 Prompt 摩擦情绪分析遥测数据接口
 */
export interface ChatPromptFrictionAnalysisTelemetry {
    /** 会话 ID，对齐 chat_request_send.conversationId */
    conversationId: string;
    /** 用户请求 ID，对齐 chat_request_send.requestId */
    requestId: string;
    /** 模型 ID，对齐 chat_request_send.requestModelId */
    requestModelId: string;
    /** 模型名称，对齐 chat_request_send.requestModelName */
    requestModelName: string;
    /** 请求发送时间戳（毫秒），对齐 chat_request_send.presentAt */
    presentAt: number;
    /** 用户原始可见输入 */
    userPrompt: string;
    /** 疑似导致本次摩擦的上一轮或前几轮 RequestID；多个用英文逗号分隔 */
    linkedPreviousRequestId?: string;
    /** 摩擦类型 */
    frictionType: string;
    /** 严重程度 */
    severity: 'high' | 'medium' | 'low';
    /** 命中的用户原文片段 */
    evidenceText: string;
    /** 关联到的模型 / 工具执行信号 */
    linkedExecutionSignal?: string;
    /** 初步归因 */
    rootCauseCandidate: string;
}
/**
 * 聊天请求响应遥测数据接口
 */
export interface ChatRequestResponseTelemetry extends ChatTelemetryCommon {
    /** 聊天模式，枚举值：ask / chat */
    mode: string;
    /** 工具调用次数 */
    toolCallCount: number;
    /** 输入 token 数量 */
    inputToken: number;
    /** 输出 token 数量 */
    outputToken: number;
    /** 总 token 消耗 */
    totalToken: number;
    /** 缓存命中的 token 数量 */
    cachedTokens: number;
    /** 缓存写入的 token 数量 */
    cachedWriteTokens: number;
    /** 输入公共部分的 token 数量，cachedMissTokens = inputToken - cachedTokens - cachedWriteTokens */
    cachedMissTokens: number;
    /** 业务定义是否成功 */
    isSuccessful: boolean;
    /** 错误代码 */
    messageErrorCode: string;
    /** 错误信息详情 */
    reason?: string;
    /** 完成原因，枚举值：stop / length / content-filter / tool-calls / error / other / unknown */
    finishReason?: string;
    /** 敏感词过滤时模型返回的内容 */
    contentFilterMessage?: string;
    /** 响应完成时间戳（毫秒） */
    presentAt?: number;
    /** 是否是自定义模型 */
    isCustomModel?: boolean;
    /** 专家 ID，mode 为 expert 时有值 */
    expertId?: string;
    /**
     * 发出本次请求的 agent 类型名称，如 general-purpose、explore。
     * 主 agent 和 subagent 均有值。
     */
    agentName?: string;
    /** Agent 角色类型：main / subagent / team。 */
    agentType?: AgentType;
    /**
     * 本轮请求的触发源（token 风暴专项 2026-11-12）：user（用户输入，缺省不传）/
     * incoming-mail（Agent Home 收件信触发）/ approval-mail（审批卡触发）/
     * wake-ticket（同事唤醒票触发）。用于归因「自激唤醒」型请求，
     * 解决此前 mode=ask/chat 无法区分是谁叫醒的。
     */
    runTriggerSource?: string;
    /** 一级错误分类：network / quota / model_service / auth / cancelled / internal */
    errorCategory?: string;
    /** 二级错误细分（19 子类）：network_timeout / quota_balance_exhausted / model_safety / ... */
    errorSubcategory?: string;
    /** 原始错误 message 前 200 字符（便于排查根因） */
    errorDetail?: string;
    /** 后端业务错误码原值（如 6001 / 14014），来自 ErrorUtils.extractBizCode */
    serverErrorCode?: string;
    /** HTTP 状态码（如 429 / 502 / 503） */
    httpStatusCode?: number;
    /** Node errno（如 ECONNRESET / ETIMEDOUT / ENOTFOUND） */
    nodeErrorCode?: string;
    /** 是否首 token 超时（StreamTimeoutError.isFirstTokenTimeout=true） */
    isFirstTokenTimeout?: boolean;
    /** 是否空流错误（EmptyStreamError，上游网关只发占位帧后关闭连接） */
    isEmptyStream?: boolean;
    /** 是否上下文超长错误（4 种 provider 文案：input length too long / prompt is too long / ...） */
    isInputLengthError?: boolean;
}
/**
 * 聊天消息发送遥测数据接口
 */
export interface ChatMessageSendTelemetry extends ChatTelemetryCommon {
    /** 模型调用 ID */
    messageId: string;
    /** 消息内容长度 */
    historyCount: number;
    /** 上下文是否被剪裁 */
    isContextTruncated: boolean;
    /** 当前 stepCount 数值 */
    currentStepCount: number;
    /**
     * Agent-loop model call number within this conversation. Unlike
     * `currentStepCount` it never resets (runs, compaction, resume); retries of
     * one call share the number.
     */
    totalStepCount?: number;
    /** Completed context compactions of this conversation when the call is sent; never resets. */
    compactionCount?: number;
    /** Compaction the call's context starts from (`cmp_*`, the JSONL boundary item id). */
    compactionId?: string;
    /** First call after a compaction: the compaction's class. */
    contextCompacted?: CompactionKind;
    /** Set with `contextCompacted`: why the harness compacted. */
    compactionTrigger?: CompactionTrigger;
    /** 是否是自定义模型 */
    isCustomModel?: boolean;
    /**
     * 模型调用发起时间戳（毫秒，Date.now()）。
     * 后端 TTFT 计算用：`chat_message_response.firstTokenAt - chat_message_send.presentAt`，
     * 按 messageId 关联即可拿到本次模型调用的首 token 延迟（不会被同一 request
     * 内前面的 message + 工具执行时间污染）。Issue #46366。
     */
    presentAt?: number;
    /** 专家 ID，mode 为 expert 时有值 */
    expertId?: string;
    /**
     * 发出本次请求的 agent 类型名称，如 explore、general-purpose。
     * 主 agent 和 subagent 均有值。
     */
    agentName?: string;
    /** Agent 角色类型：main / subagent / team。 */
    agentType?: AgentType;
}
/**
 * 聊天消息响应遥测数据接口
 */
export interface ChatMessageResponseTelemetry extends ChatTelemetryCommon {
    /** 模型调用 ID */
    messageId: string;
    /** Same value as the paired `chat_message_send.totalStepCount`. */
    totalStepCount?: number;
    /** 响应模型 ID */
    responseModelId: string;
    /** 输入 token 数量 */
    inputToken: number;
    /** 输出 token 数量 */
    outputToken: number;
    /** 总 token 消耗 */
    totalToken: number;
    /** 缓存命中的 token 数量 */
    cachedTokens: number;
    /** 缓存写入的 token 数量 */
    cachedWriteTokens: number;
    /** 输入公共部分的 token 数量，cachedMissTokens = promot_tokens - cached_tokens - cachedWriteTokens */
    cachedMissTokens: number;
    /** 业务定义是否成功（与 chat_request_response.isSuccessful 对齐，issue #46366） */
    isSuccessful: boolean;
    /** 错误代码 */
    messageErrorCode?: string;
    /** 完成原因 */
    finishReason?: string;
    /** 敏感词过滤时模型返回的内容 */
    contentFilterMessage?: string;
    /** 消息响应时间戳（毫秒） */
    presentAt?: number;
    /**
     * 首 token 到达本地时间戳（毫秒，Date.now()）。仅流式响应有值；非流式或失败时为空。
     * 由 model-provider 在 SSE 第一个 meaningful chunk 到达时写入 session.telemetry.firstTokenAt。
     *
     * 后端 TTFT 计算口径：`firstTokenAt - chat_message_send.presentAt`，按 messageId 关联。
     * 不要用 chat_request_send.presentAt 做差——一次 request 可能跨多轮 message，
     * 第二轮及以后会被前面 message 的耗时 + 工具执行时间污染。Issue #46366。
     */
    firstTokenAt?: number;
    /** 是否是自定义模型 */
    isCustomModel?: boolean;
    /** 专家 ID，mode 为 expert 时有值 */
    expertId?: string;
    /**
     * 发出本次请求的 agent 类型名称，如 general-purpose、explore。
     * 主 agent 和 subagent 均有值。
     */
    agentName?: string;
    /** Agent 角色类型：main / subagent / team。 */
    agentType?: AgentType;
}
/**
 * 聊天工具操作遥测数据接口
 */
export interface ChatToolActionTelemetry extends ChatTelemetryCommon {
    /** 消息 ID */
    messageId: string;
    /** 当前 stepCount 数值 */
    stepCount: number;
    /** Agent-loop step (`chat_message_send.totalStepCount`) whose response requested this tool call. */
    totalStepCount?: number;
    /** 工具 ID */
    toolCallId: string;
    /** 工具名称 */
    toolName: string;
    /** 工具错误码 key */
    toolErrorCodeKey?: string;
    /** 工具错误信息 */
    toolErrorMessage?: string;
    /** 工具执行是否成功 */
    toolCallSuccessful: boolean;
    /** 工具状态，可选值：success、failed、skipped、cancelled */
    toolStatus?: string;
    /** 工具错误代码 */
    toolErrorCode: unknown;
    /** 追踪 ID */
    traceId: string;
    /** 当前 tool 所属的 agent。subagent/main */
    type?: string;
    /** 当前 tool 所属的 agent 来源。 custom/buildIn */
    source?: string;
    /** 工具执行时间戳（毫秒） */
    presentAt?: number;
    /** 工具实际执行耗时（毫秒，不含审批等待与前后置钩子；未进入执行的终态省略） */
    cost?: number;
    /**
     * 发出本次请求的 agent 类型名称，如 general-purpose、explore。
     * 主 agent 和 subagent 均有值。
     */
    agentName?: string;
    /** Agent 角色类型：main / subagent / team。 */
    agentType?: AgentType;
}
/** WebSearch 结果遥测，与同次 chat_tool_action 共用请求关联及执行状态。 */
export interface ChatWebSearchActionTelemetry extends Omit<ChatToolActionTelemetry, 'source'> {
    /** 工具最终返回的结果数；失败、取消或无结果时为 0。 */
    count: number;
    /** WebSearch 执行模式；历史结果或未返回结构化结果时省略。 */
    mode?: 'lite' | 'deep';
    /** 结果顺序，从 1 开始；无结果时省略。 */
    position?: number;
    /** 搜索服务返回的站点名；未提供时省略。 */
    source?: string;
    /** 搜索结果标题，不是用户输入的搜索词。 */
    query?: string;
    /** 搜索结果链接。 */
    pageURL?: string;
    /** 搜索类型：text2text=网页搜索，text2image=文搜图。缺省视为 text2text。 */
    searchType?: 'text2text' | 'text2image';
}
/**
 * 聊天文件操作遥测数据接口
 */
export interface ChatFileActionTelemetry extends ChatTelemetryCommon {
    /** 消息 ID */
    messageId: string;
    /** 文件语言类型 */
    languageId: string;
    /** 是否为新创建的文件(仅 accept 时有效) */
    isNewFile: boolean;
    /** add 行数 */
    addLineCount: number;
    /** delete 行数 */
    removedLines: number;
    /** add 字符数 */
    addCharCount: number;
    /** delete 字符数 */
    deleteCharCount: number;
}
/** 调查问卷操作类型 */
type FEEDBACK_RATING = 'like' | 'dislike' | 'average' | 'dismiss';
/** 代码块操作类型 */
type CHAT_USER_ACTION_CODE_BLOCK = 'insert' | 'copy' | 'newFile' | 'terminal' | 'save' | 'apply' | 'applyAccept' | 'applyReject' | 'applyCancel' | 'applyCancelWithoutFile';
/** 文件变更操作类型（一个 message 可能有多个操作） */
type CHAT_USER_ACTION_FILE_CHANGE = 'accept' | 'undo' | 'accept_file' | 'undo_file' | 'accept_all' | 'undo_all' | 'stop' | 'resume';
/** 文件变更操作常量 */
export declare const ChatUserActionFileChange: {
    /** 单个 code block 接受 */
    readonly ACCEPT: 'accept';
    /** 单个 code block 拒绝 */
    readonly UNDO: 'undo';
    /** 单文件接受 */
    readonly ACCEPT_FILE: 'accept_file';
    /** 单文件拒绝 */
    readonly UNDO_FILE: 'undo_file';
    /** 批量接受 */
    readonly ACCEPT_ALL: 'accept_all';
    /** 批量拒绝 */
    readonly UNDO_ALL: 'undo_all';
    /** 停止 */
    readonly STOP: 'stop';
    /** 恢复 */
    readonly RESUME: 'resume';
};
/** 聊天用户操作所有操作类型 */
export type CHAT_USER_ACTION = FEEDBACK_RATING | 'delete' | 'share' | 'favor' | 'feedbackComment' | CHAT_USER_ACTION_CODE_BLOCK | CHAT_USER_ACTION_FILE_CHANGE;
/** 操作类型，根据不同场景区分 */
type CHAT_USER_ACTION_SCENE = 'userFeedback' | 'contentManage' | 'codeAction';
/**
 * 聊天用户操作遥测数据接口
 */
export interface ChatMessageStatusTelemetry extends ChatTelemetryCommon {
    /** 模型调用 ID */
    messageId: string;
    /** 错误代码 */
    messageErrorCode: string;
    /** 追踪 ID */
    traceId: string;
    /**
     * 发出本次请求的 agent 类型名称，如 general-purpose、explore。
     * 主 agent 和 subagent 均有值。
     */
    agentName?: string;
    /** Agent 角色类型：main / subagent / team。 */
    agentType?: AgentType;
    /** 一级错误分类：network / quota / model_service / auth / cancelled / internal */
    errorCategory?: string;
    /** 二级错误细分（19 子类） */
    errorSubcategory?: string;
    /** HTTP 状态码 */
    httpStatusCode?: number;
    /** Node errno */
    nodeErrorCode?: string;
}
export interface ChatUserActionTelemetry extends ChatTelemetryCommon {
    /** chat mode */
    mode: 'ask' | 'craft' | 'plan' | 'debug';
    /** 操作类型 */
    action: CHAT_USER_ACTION;
    /** 操作场景 */
    scene: CHAT_USER_ACTION_SCENE;
    /** 用户操作时间戳（毫秒） */
    actionAt?: number;
    /**
     * 点踩反馈选项 ID 列表
     * 仅当 action='dislike' 且 scene='userFeedback' 时有值
     * 例：['context_error', 'code_error', 'other']
     */
    feedbackOptions?: string[];
    /**
     * 操作原因（自由文本）
     * dislike 场景：当用户勾选 "其他" 选项并填写了具体内容时，承载该自定义原因
     * 复用 ClickHouse otel.events.reason 列存储
     */
    reason?: string;
}
/**
 * 聊天达到最大 Token 限制遥测数据接口
 */
export interface ChatMaxTokenReachedTelemetry extends ChatTelemetryCommon {
    /** 模型调用 ID */
    messageId: string;
    /** 响应模型 ID */
    responseModelId: string;
}
export {};
