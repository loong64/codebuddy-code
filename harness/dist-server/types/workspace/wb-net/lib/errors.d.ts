/**
 * 连接层错误两层映射的中立层（解耦纪律）。
 *
 * 两层结构：
 * 1. CURLcode → ConnectionErrCode：执行器侧薄翻译（`executor/curl-error-map.ts`，
 *    policy/ 禁止 import）。
 * 2. ConnectionErrCode → WBNET_* err.code：本文件，策略层中立。
 *
 * `err.code` + `err.detail` 两段式。WBNET_* 为诊断码：
 * 用于上层重试 / 降级 / SSE 重连决策与结构化日志，不进 WorkBuddy ErrorBanner、
 * 无 i18n 文案。
 */
/**
 * 连接层错误中立区间（事件源语义）。
 *
 * 策略层（policy/）只认识本类型；'aborted'（本地取消）与 'network_changed'
 * （切网撤消）不计入降级失败。
 */
export type ConnectionErrCode = 'dns' | 'connect' | 'tls' | 'proxy' | 'timeout' | 'parse' | 'reset' | 'aborted' | 'redirect_unreplayable' | 'redirect_blocked' | 'network_changed';
/** WBNET_* 错误码全集。 */
export declare const WBNET_ERROR_CODES: readonly ['WBNET_DNS_ERROR', 'WBNET_CONNECT_ERROR', 'WBNET_TLS_ERROR', 'WBNET_PROXY_ERROR', 'WBNET_TIMEOUT_ERROR', 'WBNET_PARSE_ERROR', 'WBNET_RESET_ERROR', 'WBNET_ABORTED', 'WBNET_REDIRECT_UNREPLAYABLE_ERROR', 'WBNET_REDIRECT_BLOCKED_ERROR', 'WBNET_NETWORK_CHANGED', 'WBNET_UNKNOWN_ERROR', 'WBNET_EXECUTOR_UNAVAILABLE', 'WBNET_NOT_INITIALIZED'];
export type WbNetErrorCode = typeof WBNET_ERROR_CODES[number];
/** `err.detail` 结构（诊断信息；策略层只读 `connectionErr`）。 */
export interface WbNetErrorDetail {
    /** 中立区间；WBNET_UNKNOWN_ERROR / WBNET_EXECUTOR_UNAVAILABLE 时可缺省。 */
    readonly connectionErr?: ConnectionErrCode;
    /** 执行器原始错误码（如 CURLcode）——诊断用，策略层不读。 */
    readonly curlCode?: number;
    readonly host?: string;
    /** 本次请求经代理（引擎代理决策命中；v22 回抛）。代理开了但没开代理进程时
     *  curl 报的是连代理端口被拒（connect 区间）——单看 connErr 分不出「代理挂了」
     *  与「目标不可达」，本位是区分两者的唯一信号。缺省 = 未知（旧引擎）。 */
    readonly viaProxy?: boolean;
    readonly cause?: unknown;
}
/** 统一网络模块连接错误。 */
export declare class WbNetError extends Error {
    readonly code: WbNetErrorCode;
    readonly detail: WbNetErrorDetail;
    constructor(code: WbNetErrorCode, message: string, detail?: WbNetErrorDetail);
}
/** 区间 → WBNET_*（两层映射的第二层，策略层中立部分）。 */
export declare function connectionErrToWbNetCode(err: ConnectionErrCode): WbNetErrorCode;
/**
 * WBNET_* → 区间（反向映射，client 编排用：捕获执行器错误后取回中立区间喂策略层）。
 * 非区间码（UNKNOWN / EXECUTOR_UNAVAILABLE）返回 undefined。
 */
export declare function wbNetCodeToConnectionErr(code: WbNetErrorCode): ConnectionErrCode | undefined;
/** 判定错误是否为 WbNetError（比 instanceof 更防御跨 duplicate bundle 场景）。 */
export declare function isWbNetError(error: unknown): error is WbNetError;
