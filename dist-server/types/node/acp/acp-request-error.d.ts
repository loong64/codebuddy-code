import { RequestError } from './acp-sdk-values';
/**
 * ACP JSON-RPC error codes used by this agent.
 *
 * The official SDK reserves a handful of standard values via `RequestError`
 * factory methods (`-32700` parse, `-32603` internal, `-32602` invalid params,
 * `-32000` auth required, `-32002` resource not found). The remaining codes in
 * the `-32099..-32000` range are free for application-defined semantics per the
 * JSON-RPC 2.0 spec, and we use them here to let the frontend pick a precise
 * user-facing message (network vs quota vs model-service vs generic internal).
 *
 * Keep these numbers stable — they are sent over the wire via `_meta`.
 */
export declare const AcpErrorCode: {
    /** Network-level failure (ECONNRESET, timeout, HTTP 5xx gateway). */
    readonly NetworkError: -32001;
    /** Internal error (request cancelled, unexpected state, etc.). */
    readonly InternalError: -32002;
    /** Rate limit / quota exhausted (HTTP 429 or known quota business codes). */
    readonly QuotaExceeded: -32003;
    /** Model service misbehavior (invalid response, malformed tool call, etc.). */
    readonly ModelServiceError: -32004;
    /** Prompt Too Long / context overflow. Retrying verbatim cannot succeed; the
     *  way out is compaction or trimming. Distinct from quota (waitable) and from
     *  refusal/content_filter (model declined) — clients key on category to offer
     *  a compact-and-retry action instead of a "model refused" message (#182253). */
    readonly ContextOverflow: -32005;
};
export declare function createAuthRequiredError(data?: Record<string, unknown>): RequestError;
/** 403 + 风控/权益类业务码：借用 HTTP 403 表达业务拒绝，不是登录态失效。 */
export declare function isRiskControlBizCode(bizCode: number | undefined): boolean;
/** 本地会话存储不可用。字符串稳定、可判定；数值码位等 #123949 SSOT 决策。 */
export declare const LOCAL_STORAGE_UNAVAILABLE = "local_storage_unavailable";
/**
 * 内部 loopback 失败（`POST /internal/agent` 的 500）在 axios 上只剩
 * "Request failed with status code 500"，真实原因在 `error.response.data` 的纯文本里。
 * 这里把它变成可展示的 details：单行、home 目录脱敏、按长度截断（#167498）。
 */
export declare function describeInternalRequestFailure(error: unknown): string | undefined;
/**
 * 会话初始化（new/load/resume 共用 initializeSession）失败时，把内部接口的真实原因
 * 带进 JSON-RPC `error.data.details`。非 RequestError 由 ACP SDK 归一会丢掉响应的
 * 结构，所以这里显式构造 RequestError；其它错误原样返回，避免扩大改动面（#167498）。
 */
export declare function toSessionInitError(error: unknown): unknown;
export declare function classifyErrorAsRequestError(error: unknown): RequestError;
/**
 * 本轮 prompt 是否已经进入「不可恢复的终态失败」——即继续跑下去只会继续失败、
 * 而团队成员继续调用模型只会继续消耗额度 / 积分。
 *
 * 判定范围刻意收窄（#23125）：
 * - `TERMINAL_LIMIT_CODES`：时 / 天窗口限频、模型积分池用完；
 * - 登录失效（category=auth 且非 HTTP 403）：后续所有平台模型请求都会失败。
 *
 * 不包含：
 * - `category=quota` 本身：模型过载（upstream 429）也会归到 quota，它是可恢复的；
 * - HTTP 403：`classifyErrorAsRequestError` 会把风控码之外的任意 403 归为 auth，
 *   其中包括「当前模型无权限」这类只影响 lead 所用模型的拒绝，不能据此停掉整个团队；
 * - content_filter / 短窗口限频：可自愈，停团队会误伤。
 */
export declare function isTerminalTeamFailure(stopReason: string | undefined, errorMessage: string | undefined, promptError?: RequestError): boolean;
