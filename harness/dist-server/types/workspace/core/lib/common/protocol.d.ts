export declare const FilePathService: unique symbol;
export interface FilePathService {
    setCurrentUserId(userId: string): void;
    setIDEType(ideType: string): void;
    /** 用户根目录 */
    get homePath(): string;
    /** 系统临时目录 */
    get tmpdir(): string;
    /**
     * 用户相关数据的存储路径
     * @returns {string}
     */
    get userDataPath(): string;
    /**
     * 所有用户共享数据的存储路径
     * @returns {string}
     */
    get sharedDataPath(): string;
    /**
     * 编辑器级别缓存数据的存储路径
     * @returns {string}
     */
    get cachePath(): string;
    /**
     * 共享的缓存数据的存储路径，不区分编辑器
     * @returns {string}
     */
    get sharedCachePath(): string;
    /**
     * 编辑器级别日志的存储路径
     * @returns {string}
     */
    get logPath(): string;
    /**
     * 系统级别日志的存储路径
     * @returns {string}
     */
    get systemLogPath(): string;
}
export declare const TRACE_ID_HEADER = "X-Trace-ID";
export declare const REQUEST_ID_HEADER = "X-Request-ID";
export declare const ROOT_REQUEST_ID_HEADER = "X-Root-Request-ID";
/** 父会话 ID，子 Agent / team member 模型请求携带，主 Agent 不带 */
export declare const PARENT_CONVERSATION_ID_HEADER = "X-Parent-Conversation-ID";
/**
 * Role of the model call: main / subagent / team, `auxiliary` for one-shot helpers and
 * `compaction` for compaction summaries (Claude Code `x-claude-code-request-class`).
 */
export declare const AGENT_TYPE_HEADER = "X-Agent-Type";
/** Compaction calls: class of the compaction, manual / auto / reactive (Claude Code `x-claude-code-compaction`). */
export declare const COMPACTION_HEADER = "X-Compaction";
/** First agent-loop call after a compaction: its class (Claude Code `x-claude-code-context-compacted`). */
export declare const CONTEXT_COMPACTED_HEADER = "X-Context-Compacted";
export declare const CONVERSATION_ID_HEADER = "X-Conversation-ID";
export declare const SESSION_ID_HEADER = "X-Session-ID";
export declare const CONVERSATION_REQUEST_ID_HEADER = "X-Conversation-Request-ID";
export declare const CONVERSATION_MESSAGE_ID_HEADER = "X-Conversation-Message-ID";
export declare const AGENT_INTENT = "X-Agent-Intent";
/**
 * 发起本次 LLM 请求的运行形态：local-agent（本地对话）/ cloud-agent（云端对话）/
 * agent-agent（A2A）；缺省或非法值统一为 other。
 */
export declare const AGENT_RUNTIME = "X-Agent-Runtime";
export declare const AGENT_RUNTIMES: readonly ['local-agent', 'cloud-agent', 'agent-agent'];
export type AgentRuntime = typeof AGENT_RUNTIMES[number] | 'other';
/** 发起 LLM 请求的 Agent core 实现引擎，当前值为agent-cli，后续rust版本为agent-rs */
export declare const AGENT_CORE_HEADER = "X-Agent-Core";
/** 发起本次请求的功能模块，与遥测 featureModule 使用相同口径。 */
export declare const FEATURE_MODULE_HEADER = "X-Feature-Module";
export declare const PRODUCT = "X-Product";
export declare const IDE_TYPE_HEADER = "X-IDE-Type";
export declare const IDE_NAME_HEADER = "X-IDE-Name";
export declare const IDE_VERSION_HEADER = "X-IDE-Version";
/**
 * 来源渠道类型（IM 渠道等固定枚举），随本轮 prompt 的 `telemetryClientInfo.channel`
 * 透传到模型请求，供网关按渠道归因。复用 bgago / lamp-core 既有的渠道类型头语义，
 * 与 `X-IDE-*` 同属内部遥测头，跳过内部头时一并清理。
 */
export declare const CHANNEL_TYPE_HEADER = "X-Channel-Type";
export declare const API_KEY_HEADER = "X-API-Key";
export declare const PRODUCT_VERSION_HEADER = "X-Product-Version";
/**
 * 客户端标识三件套（Issue #162388）。WorkBuddy Desktop 经
 * `CODEBUDDY_CUSTOM_HEADERS` 透传给 CLI 子进程，由 CustomHeadersProvider 注入平台请求。
 *
 * 与 `X-IDE-*` 同属 copilot 内部遥测头：打到第三方 / 自定义模型端点时必须随
 * `CODEBUDDY_SKIP_INTERNAL_HEADERS` 一并清理（见 agent-cli `model-provider.ts`
 * 的 `SKIPPABLE_INTERNAL_HEADERS`）。
 */
export declare const CLIENT_VERSION_HEADER = "X-Client-Version";
export declare const CLIENT_PLATFORM_HEADER = "X-Client-Platform";
export declare const CLIENT_PRODUCT_HEADER = "X-Client-Product";
export declare const USER_ID_HEADER = "X-User-Id";
/**
 * 「帮助优化模型」用户偏好（PRD #44599）
 *
 * 值的含义（注意语义是反的）：
 *   'true'  — 隐私数据，**不允许**用于模型优化
 *             （即用户在「设置 → 系统设置 → 帮助优化模型」**关闭**了开关）
 *   'false' — 非隐私数据，**允许**用于模型优化
 *             （即用户在「设置 → 系统设置 → 帮助优化模型」**开启**了开关）
 *
 * 由前端 agent-ui 在每个请求上注入；服务端据此决定是否将该请求纳入训练数据采集。
 */
export declare const PRIVATE_DATA_HEADER = "X-Private-Data";
/**
 * 自定义模型数据标签。自定义模型（用户自带 vendor=user / tag=custom）发起请求时携带，
 * 值为 'customTokenPlan'，供后端识别这是走自定义模型链路的请求。
 */
export declare const DATA_TAG_HEADER = "X-Data-Tag";
export declare const MODEL_ID_HEADER = "X-Model-ID";
export declare const AGENT_PURPOSE = "X-Agent-Purpose";
