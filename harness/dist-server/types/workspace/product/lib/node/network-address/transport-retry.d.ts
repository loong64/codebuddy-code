/**
 * HTTP 容灾与 DNS 容灾分开分类。
 *
 * HTTP：有传输/网关问题时先切备站，备站仍失败再换 IP。
 * DNS：LocalDNS 解析失败只升 HTTP-DNS，不先切 origin。
 * 这两个函数只回答「能不能切 / 能不能换」，先后顺序由拦截器按错误类型保证。
 */
export declare const CONNECT_RETRYABLE_CODES: Set<string>;
/** 握手或记录层损坏：路径/节点相关，换 IP 或换域名常能恢复。 */
export declare const TLS_RECORD_RETRYABLE_CODES: Set<string>;
/** 钉 IP 后 SNI 与该节点证书 SAN 对不上；下一跳或备站证书通常不同。 */
export declare const CERT_PIN_RETRYABLE_CODES: Set<string>;
/** 证书校验失败。换 IP / 换域名仍值得试（坏 VIP、被劫持的解析）。 */
export declare const CERT_FATAL_CODES: Set<string>;
export declare function readTransportErrorCode(error: unknown): string | undefined;
export declare function readTransportErrorMessage(error: unknown): string;
export declare function readTransportHttpStatus(error: unknown): number | undefined;
/** A local ClientRequest protocol mismatch cannot be repaired by another address/origin. */
export declare function isInvalidProtocolError(error: unknown): boolean;
/** An illegal header value is rejected while the ClientRequest is built; every address/origin gets the same header. */
export declare function isInvalidHeaderCharError(error: unknown): boolean;
export declare function isGatewayOriginReplayableStatus(status: number | undefined): boolean;
export declare function isTlsRecordRetryableCode(code: string | undefined): boolean;
export declare function isFatalCertificateFailure(error: unknown): boolean;
/** LocalDNS / getaddrinfo 失败。走 HTTP-DNS，不先切备站。 */
export declare function isDnsResolutionFailure(error: unknown): boolean;
/** 同 origin 换下一个候选 IP。已有 HTTP 状态则不再走地址层。 */
export declare function isAddressWalkRetryable(error: unknown): boolean;
/** 连接/读超时。主站把共享 deadline 吃光后仍应给备站一次独立预算。 */
export declare function isTimeoutTransportFailure(error: unknown): boolean;
export declare function isOriginReplayRetryable(error: unknown): boolean;
