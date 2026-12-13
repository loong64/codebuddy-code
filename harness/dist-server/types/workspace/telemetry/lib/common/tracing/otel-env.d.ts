/**
 * 解析 OpenTelemetry 标准环境变量与 CodeBuddy/Claude Code 兼容的启用开关。
 *
 * 设计原则：
 * - 纯函数、无副作用，便于单测。
 * - 仅覆盖 traces。metrics / logs 暂不支持，避免引入额外依赖。
 * - 优先级：企业托管配置（setManagedOtelConfig 注入）> env > product 配置。
 *   托管时读取函数直接返回下发值，本机同名环境变量与 OTel SDK 自读变量
 *   （经 withManagedSdkEnvShield）均被忽略；未托管时 env 高于 product 配置，
 *   只要 env 中显式启用（CODEBUDDY_CODE_ENABLE_TELEMETRY=1 等），
 *   依然会按 env 的 endpoint / headers 进行上报。
 *
 * 兼容的环境变量（参考 OTel 规范 + Claude Code 行为）：
 * - 启用开关：CODEBUDDY_CODE_ENABLE_TELEMETRY、CLAUDE_CODE_ENABLE_TELEMETRY
 * - Exporter 选择：OTEL_TRACES_EXPORTER（otlp | console | none，默认 otlp）
 * - Endpoint：OTEL_EXPORTER_OTLP_TRACES_ENDPOINT > OTEL_EXPORTER_OTLP_ENDPOINT
 *   后者按 OTel 规范追加 `/v1/traces`
 * - Headers：OTEL_EXPORTER_OTLP_TRACES_HEADERS > OTEL_EXPORTER_OTLP_HEADERS
 *   格式 `k1=v1,k2=v2`，value 支持 URL 编码
 * - Protocol：OTEL_EXPORTER_OTLP_TRACES_PROTOCOL > OTEL_EXPORTER_OTLP_PROTOCOL
 *   仅支持 `http/protobuf`，其他值会被忽略并发出警告
 * - Resource：OTEL_SERVICE_NAME、OTEL_RESOURCE_ATTRIBUTES（`k1=v1,k2=v2`）
 */
import type { ManagedOtelConfig } from '../../../../product/lib/common/index.js';
export declare function setManagedOtelConfig(config: ManagedOtelConfig | undefined, invalidateScope?: boolean): void;
export declare function getManagedOtelConfig(): ManagedOtelConfig | undefined;
/** Local revision also invalidates credentials when identity changes with the same server version. */
export declare function getManagedOtelRevision(): number;
export declare function getManagedOtelKey(): string;
export declare function isTracingDisabledByUser(): boolean;
export declare function withManagedSdkEnvShield<T>(fn: () => T): T;
/** OTel 规范中支持的 traces protocol 取值。MVP 仅落地 http/protobuf。 */
export type OtelTracesProtocol = 'http/protobuf';
export type OtelTracesExporter = 'otlp' | 'console' | 'none';
/**
 * 语义约定总闸（本方案唯一新增开关，见 docs/agentlens-genai-semconv/README.md）。
 * - `codebuddy`（默认/缺省）：不做任何 gen_ai 映射、源头不写任何 `llm.*`，行为与现状完全一致。
 * - `agentlens`：启用 agentLens/智研 LLM 监控语义（exporter 追加 `gen_ai.*`，源头写中性 `llm.*`）。
 */
export type OtelSemconv = 'codebuddy' | 'agentlens';
export interface OtelTraceEnv {
    /** env 是否显式启用了 telemetry（与 DISABLE_TELEMETRY 取反组合后才是最终值） */
    enabledByEnv: boolean;
    /** 用户在 env 中显式选择的 exporter。未设置时为 undefined，调用方可决定回退。 */
    exporter?: OtelTracesExporter;
    /** OTLP traces 完整上报地址（已处理 `/v1/traces` 追加）。未设置时为 undefined。 */
    endpoint?: string;
    /** 解析后的 headers。未设置时为 undefined。 */
    headers?: Record<string, string>;
    /** 显式声明的 OTLP traces 协议。未设置或不支持时为 undefined。 */
    protocol?: OtelTracesProtocol;
    /** 用户指定的 service name，覆盖默认。 */
    serviceName?: string;
    /** 解析自 OTEL_RESOURCE_ATTRIBUTES 的资源属性。 */
    resourceAttributes?: Record<string, string>;
    /** opt-in: 记录用户 prompt 到 span */
    logUserPrompts: boolean;
    /** opt-in: 记录工具参数（路径、命令等）到 span */
    logToolDetails: boolean;
    /** opt-in: 记录工具输入输出全文到 span */
    logToolContent: boolean;
    /** opt-in: 记录完整 API 请求/响应体（任一模式，见 readRawApiBodiesMode） */
    logRawApiBodies: boolean;
    /** 语义约定总闸：codebuddy（默认，关）| agentlens（开）。 */
    semconv: OtelSemconv;
    /** 解析过程中需要给上层透出的告警，便于打 logger.warn。 */
    warnings: string[];
}
export declare function isTelemetryDisabled(value?: string | undefined): boolean;
/**
 * 解析 `k1=v1,k2=v2` 形式的 KV 列表，value 部分支持 URL 编码。
 * 容错：忽略空段、忽略缺少 `=` 的段，前后空白裁剪。
 */
export declare function parseKeyValueList(raw: string | undefined): Record<string, string> | undefined;
/**
 * Logging opt-in flags for controlling what sensitive data is recorded in spans.
 * All flags default to false (no sensitive data recorded).
 *
 * Environment variables:
 * - OTEL_LOG_USER_PROMPTS=1: record user prompts in root span
 * - OTEL_LOG_TOOL_DETAILS=1: record tool parameters (paths, commands, queries)
 * - OTEL_LOG_TOOL_CONTENT=1: record full tool input/output (truncated at 60KB)
 * - OTEL_LOG_RAW_API_BODIES=1: record full API request/response bodies as span events;
 *   `file:<dir>` writes them to files instead (see readRawApiBodiesMode)
 */
export interface OtelLoggingFlags {
    logUserPrompts: boolean;
    logToolDetails: boolean;
    logToolContent: boolean;
    logRawApiBodies: boolean;
}
/**
 * 读取 OTEL_LOG_* 系列环境变量，返回各开关状态。
 * 独立导出便于 hooks 直接消费，无需引入整个 OtelTraceEnv。
 */
export declare function readOtelLoggingFlags(env?: NodeJS.ProcessEnv): OtelLoggingFlags;
/** The legacy opt-in values are independent of an enterprise primary policy. */
export declare function readLocalOtelLoggingFlags(env?: NodeJS.ProcessEnv): OtelLoggingFlags;
/**
 * Galileo 视图 span 开关。
 * 只要伽利略未被显式禁用就启用——hooks 能执行说明 tracer 已初始化成功。
 *
 * 伽利略 SDK 状态由 GalileoService 通过进程级标志同步：
 *   - DISABLE_GALILEO=1 → 伽利略 SDK 不初始化 → 视图 span 不创建
 *   - GALILEO_ENABLE='false' → galileo.enable != true → 视图 span 不创建
 *   - 其他情况 → 视图 span 创建
 */
export declare function readGalileoViewSpanEnabled(env?: NodeJS.ProcessEnv, rootSpanRecording?: boolean): boolean;
/**
 * 归一 OTEL_SEMCONV。默认（缺省/未知值）为 `codebuddy`（关）。
 * `agentlens` 归一为 `agentlens`（开）。
 */
export declare function readSemconv(env?: NodeJS.ProcessEnv): OtelSemconv;
/** The member's own OTEL_SEMCONV, independent of an enterprise primary policy. */
export declare function readLocalSemconv(env?: NodeJS.ProcessEnv): OtelSemconv;
/** 语义总闸是否开启（agentlens）。 */
export declare function isSemconvEnabled(semconv: OtelSemconv): boolean;
/**
 * 源头（model-provider / hooks）是否应写中性 `llm.*` 属性。
 * 关闭（默认 codebuddy）时源头零写入，热路径零额外开销。
 * 供 agent-cli 侧直接消费，无需引入整个 OtelTraceEnv。
 */
export declare function shouldEmitGenAiSourceAttrs(env?: NodeJS.ProcessEnv): boolean;
/** Galileo 双报路径：业务 span 建在 Galileo 全局 provider 上，同时交给 Galileo 与企业 primary。 */
export declare function isGalileoDualReportPath(env?: NodeJS.ProcessEnv): boolean;
/**
 * Galileo 路径上成员设置了 DISABLE_TELEMETRY、但企业托管开启：
 * 与 main 一样不向 Galileo 产生业务 span，企业托管优先，改由独立 provider 只发往企业。
 */
export declare function isEnterpriseOnlyTracing(env?: NodeJS.ProcessEnv): boolean;
/** Source-side `llm.*` follows the member's setting on the Galileo path; elsewhere the managed rules apply. */
export declare function shouldEmitSharedGenAiSourceAttrs(env?: NodeJS.ProcessEnv): boolean;
/** OTEL_LOG_RAW_API_BODIES（记录完整 API 请求/响应体）是否开启，任一模式都算。 */
export declare function shouldLogRawApiBodies(env?: NodeJS.ProcessEnv): boolean;
/**
 * OTEL_LOG_RAW_API_BODIES modes, same as Claude Code: `file:<dir>` writes bodies to files
 * under `<dir>`; any other truthy value records them inline as span events.
 */
export type RawApiBodiesMode = {
    mode: 'file';
    dir: string;
} | {
    mode: 'inline';
} | {
    mode: 'disabled';
};
export declare function readRawApiBodiesMode(env?: NodeJS.ProcessEnv): RawApiBodiesMode;
/** Raw-body events on shared spans: the member's mode on the Galileo path, the managed rules elsewhere. */
export declare function readSharedRawApiBodiesMode(env?: NodeJS.ProcessEnv): RawApiBodiesMode;
/** The member's own OTEL_LOG_RAW_API_BODIES, independent of an enterprise primary policy. */
export declare function readLocalRawApiBodiesMode(env?: NodeJS.ProcessEnv): RawApiBodiesMode;
/**
 * 读取并解析 OTel 相关环境变量。
 * 注：`DISABLE_TELEMETRY` 由调用方在最外层判断，本函数不参与禁用语义。
 */
export declare function readOtelTraceEnv(env?: NodeJS.ProcessEnv): OtelTraceEnv;
