/**
 * 统一网络出口契约（wb-net 自有，零业务依赖）。
 *
 * **契约所有权**：统一出口全套类型的 SSOT 在 wb-net（网络基础设施层）。
 * workbuddy-core 的 `infra/runtime-context/common/http-v2.ts` 是纯 re-export
 * 适配层（RuntimeContext 消费面名字不变，消费方零改动）。
 * 依赖方向：workbuddy-core / agent-cli（业务宿主）──▶ wb-net ──▶（零外部
 * 依赖：node 内建 + C++ 引擎 napi 绑定）。代理配置由宿主 init 注入 +
 * 写入点推送（解析在各宿主装配层，如 agent-cli 的 `wb-net-proxy-inject.ts`），
 * wb-net 零环境感知。
 *
 * 命名：wb-net 自有契约不带版本号——对 wb-net 而言这是
 * 它唯一的出口接口，无 "V2" 可言；`HttpV2*` 是 workbuddy-core 适配层
 * （RuntimeHttpService 相对 V1）的视角。演进时按破坏性变更走 major +
 * 迁移指南，不在名字上叠加版本标记。
 *
 * 补齐旧 RuntimeHttpService（axios 风格五方法）缺失的四类语义：
 * - timeout：`timeoutMs` 整请求预算（含重试总预算）
 * - abort：`signal`（AbortSignal，与 fetch 同语义）
 * - 流式：`requestStream` 返回 handle（响应头到达即 resolve），body/events 挂其上
 * - 重试：`retryPolicy`（语义由执行器落地；类型此处定稿）
 */
/** HTTP 方法全集（补 HEAD/OPTIONS：SSE 探测 / CORS 预检需要）。 */
export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'HEAD' | 'OPTIONS';
/**
 * 请求体：string / 二进制 / 上传流。
 * multipart 上传由执行器按 headers 组装，不在此建模。
 */
export type HttpRequestBody = string | ArrayBuffer | Uint8Array | ReadableStream<Uint8Array>;
/**
 * 重试策略（client 编排链消费：`request()` 整请求重试；流式路径不重试——
 * 响应头到达即交付，重试窗口只剩头前失败，由执行器 error 直接表达）。
 * 语义：仅 retryableMethods ∪ 幂等集重试、指数退避、`timeoutMs` 为重试总预算
 * （退避等待计入）；传输层区间（dns/connect/tls/timeout/reset）可重试，
 * proxy/parse 不盲重试、aborted 永不。
 */
export interface HttpRetryPolicy {
    readonly maxRetries: number;
    readonly initialBackoffMs: number;
    readonly maxBackoffMs: number;
    /** 允许重试的方法集；缺省为幂等集 GET/HEAD/OPTIONS/PUT/DELETE。 */
    readonly retryableMethods?: readonly HttpMethod[];
}
export interface HttpRequestConfig {
    readonly url: string;
    readonly method: HttpMethod;
    readonly headers?: Readonly<Record<string, string>>;
    readonly body?: HttpRequestBody;
    /**
     * 上传进度回调（执行器 XFERINFOFUNCTION 上行侧；COS 直传等大 body 场景）。
     * 必须在请求 config 提供：`request()` / `requestStream()` resolve 时响应头
     * 已到、上传已完成或进行中——挂响应对象上订阅不到事件（axios 同款位置）。
     * `total` 为 0 表示未知（chunked 上传无 Content-Length）。
     * 下载进度不设回调：`requestStream` 迭代 body 自行计数即得。
     */
    readonly onUploadProgress?: (sent: number, total: number) => void;
    /** 整请求超时（含重试总预算）；缺省用 client 默认值。 */
    readonly timeoutMs?: number;
    /** 建连超时（毫秒）；缺省用 client 默认值（执行器消费：CURLOPT_CONNECTTIMEOUT）。 */
    readonly connectTimeoutMs?: number;
    /**
     * 读空闲超时（毫秒）——持续低于 1 B/s 视为空闲断流（SSE 语义：事件间空闲超时，
     * 心跳不断流；执行器消费：curl 低速超时，秒级粒度向上取整）。
     * 缺省用 client 默认值；调用方与 client 都未设时，引擎兜底 300 秒。
     */
    readonly readTimeoutMs?: number;
    readonly signal?: AbortSignal;
    readonly retryPolicy?: HttpRetryPolicy;
    /**
     * 是否跟随重定向（3xx + Location）。缺省 **false**（curl 原生默认；与
     * fetch/axios 的缺省 follow 不同——刻意保守：重定向涉及鉴权头是否跨域
     * 重发的安全决策，归调用方显式声明）。true 时 maxRedirects 生效。
     */
    readonly followRedirects?: boolean;
    /** 跟随重定向的最大跳数；缺省 10（对齐 fetch/浏览器惯例）。 */
    readonly maxRedirects?: number;
    /**
     * 请求级 DNS pin：`"host:port:ip"` 列表（CURLOPT_RESOLVE 口径，支持
     * `[::1]:port:ip` 括号 IPv6 形态）。命中 host 的解析短路到指定 IP，
     * TLS SNI/证书校验仍按原 host——对齐旧栈 https.Agent 自定义 DNS lookup
     * 语义（CLI chat 地址 pin 在 wb-net 上的等价实现）。
     */
    readonly resolve?: readonly string[];
    /**
     * 请求级强制直连：跳过代理决策链（PAC/settings/env/OS 全链），本请求
     * 不设代理控制项（curl 无 CURLOPT_PROXY 即直连）。对齐旧栈 axios
     * `config.proxy = false` 语义（CLI chat 地址 pin 的"钉 IP ⇒
     * 直连"在 wb-net 上的等价实现——由上层容灾链显式置位，wb-net 不做
     * 业务容灾决策）。观测口径 direct=true；带 resolve pin 时 DNS 容灾
     * 让位（pin 权威，避免编排链 resolveEntries 覆盖请求级 pin）。
     */
    readonly forceDirect?: boolean;
    /**
     * 请求级强制代理（诊断腿专用——"测试连接"走被测代理）：非空 = 跳过
     * 代理决策链，本请求固定走该代理（scheme://host:port），压过 scope
     * 配置与进程 env。与 forceDirect 互斥（forceDirect 优先）。诊断单发
     * 语义：不参与 noProxy（被测代理是唯一语义）。
     */
    readonly forceProxyUrl?: string;
}
/** `request()` 语义：完整缓冲响应（非流式场景）。 */
export interface HttpResponse {
    readonly status: number;
    readonly statusText: string;
    readonly headers: Readonly<Record<string, string>>;
    readonly body: ArrayBuffer;
    /**
     * 重定向后最终 URL（fetch `Response.url` 语义；不跟随 = 请求 URL）。
     * undefined = 引擎/旧形态未提供——消费方须自行兜底（如回退请求 URL）。
     */
    readonly url?: string;
    text(): string;
    json<T = unknown>(): T;
}
/** 流式字节块（下载 / 透传 / SSE 源数据）。 */
export interface HttpChunk {
    readonly data: Uint8Array;
}
/**
 * 流结束双码（SSEClient `OnComplete(status_code, error_code)` 语义）：
 * 200 + 传输中断（reset）与 200 + 干净收尾可区分，是 SSE 重连决策的输入。
 */
export interface HttpStreamCompletion {
    readonly statusCode: number;
    /** WBNET_* 错误码；null = 干净收尾。 */
    readonly errorCode: string | null;
}
/**
 * `requestStream()` 语义：响应头到达即 resolve，返回**纯字节流** handle。
 * completion 为流收尾双码（必须 await 或 catch，避免悬挂 promise）。
 *
 * SSE 等内容层解析不在传输契约内——传输契约只认字节与完成双码，
 * `text/event-stream` 是 Content-Type 语义，归内容层。
 */
export interface HttpStreamResponse {
    readonly status: number;
    readonly statusText: string;
    readonly headers: Readonly<Record<string, string>>;
    /**
     * 重定向后最终 URL（fetch `Response.url` 语义；不跟随 = 请求 URL；
     * 头到达即定型——与 undici/Chromium 一致）。undefined = 引擎/旧形态
     * 未提供——消费方须自行兜底（如回退请求 URL）。
     */
    readonly url?: string;
    /** 原始字节流（下载进度 / 透传 / SSE 源数据）。 */
    readonly body: AsyncIterable<HttpChunk>;
    readonly completion: Promise<HttpStreamCompletion>;
}
/**
 * 统一网络出口接口（wb-net 唯一出口契约）。
 *
 * 与最初设计示意（`requestStream(...) → AsyncIterable<Chunk>`）的
 * 一处刻意偏离：返回 handle 而非裸 AsyncIterable——status/headers 与
 * OnComplete 双码需要承载位（`res.events` / `res.body` 挂在 res 上
 * 本身即 handle 形态）。
 */
export interface WbNetHttpService {
    request(config: HttpRequestConfig): Promise<HttpResponse>;
    requestStream(config: HttpRequestConfig): Promise<HttpStreamResponse>;
}
