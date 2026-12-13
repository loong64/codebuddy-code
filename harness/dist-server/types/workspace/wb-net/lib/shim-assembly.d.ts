/**
 * 引擎 shim 装配层——C++ 引擎唯一加载点（全切决策：无开关、
 * 无降级；旧 TS 执行链已退役）。
 *
 * 职责：动态 require `wbnet_napi.node` → ABI 握手校验 → scope/client 创建
 * → napi 面包装（fetch/abort/配置推送/决策查询）。加载失败/失配直接 throw
 * （调用方归一 WBNET_EXECUTOR_UNAVAILABLE）。
 *
 * 引擎单例 ⇒ 单 client：wbnet_client_t 是无状态句柄（wbnet.h:371，策略/
 * 连接记忆全在 scope），executor 又是进程级唯一消费者——装配时创建一个、
 * 随进程存活，client 不出现在 API 面（napi external finalizer 兜底销毁）。
 */
/** 引擎完成结果（napi clientFetch 产物；v14 瘦身——观测聚合走
 * wbnet_scope_snapshot_metrics，result 只含调用方消费集）。 */
export interface EngineFetchResult {
    readonly status: number;
    readonly connErr: number;
    readonly headersJson: string;
    /** v22：本次请求经代理（引擎编排链代理决策命中；0 = 直连）。 */
    readonly viaProxy?: number;
    /** v24：重定向后最终 URL（不跟随 = 请求 URL；引擎未取到 = undefined）。 */
    readonly effectiveUrl?: string;
}
/** 观测聚合快照形态（shim 从 wbnet_host_metrics_t 结构体直编 JS
 * 对象；公共契约形态 = component.ts WbNetShadowSnapshot，此处为 shim 层
 * 结构镜像——component 无法反向 import 会成环）。 */
export interface WbNetShadowSnapshotShape {
    hosts: Record<string, {
        total: number;
        okRate: number;
        errors: Record<string, number>;
        /** HTTP 状态码分桶（ABI v23；0 = 无响应不分桶，3xx 不分桶）。 */
        http2xx: number;
        http4xx: number;
        http5xx: number;
        totalMsP50: number;
        totalMsP95: number;
        starttransferMsP95: number;
        dnsMsP95: number;
        connectionReuseRate: number;
    }>;
}
/** 引擎装配结果（fetch/abort 对齐 shim 冒烟验证的形态；scope 级配置/观测面）。 */
export interface WbNetEngineShim {
    readonly abiVersion: number;
    fetch(request: {
        url: string;
        method?: number;
        headers?: Array<{
            name: string;
            value: string;
        }>;
        timeoutMs?: number;
        connectTimeoutMs?: number;
        readTimeoutMs?: number;
        followRedirects?: boolean;
        resolve?: string[];
        forceDirect?: boolean;
        forceProxy?: string;
        retryPolicy?: {
            maxRetries: number;
            initialBackoffMs: number;
            maxBackoffMs: number;
            retryableMethods?: string[];
        };
        body?: Buffer;
    }, onChunk?: (chunk: Buffer) => void, onHeaders?: (event: {
        status: number;
        statusText: string;
        headersJson: string;
        effectiveUrl?: string;
    }) => void, onSubmitted?: (reqId: number) => void): Promise<EngineFetchResult>;
    abort(reqId: number): void;
    updateConfig(json: string): number;
    configureProxy(mode: 'manual' | 'system' | 'none', manual: {
        proxyUrl: string;
        username?: string;
        password?: string;
        noProxy?: string;
    } | null): number;
    /** 配置查询（raw 引擎形态——枚举保持 uint32，映射在装配层消费侧；
     * 完整配置含密码回传——读回面与写向面对等，展示层安全归宿主）。 */
    getProxy(): {
        mode: number;
        manual?: {
            proxyUrl: string;
            username?: string;
            password?: string;
            noProxy?: string;
        };
    };
    setPac(pac: ((url: string) => Promise<string> | string) | undefined): void;
    startFailOverSync(): number;
    /** 观测聚合快照（shim 从结构体直编 JS 对象——零 JSON 字符串中转）。 */
    snapshotMetrics(): WbNetShadowSnapshotShape;
    /** 能力探测直通（引擎自有契约位集；旧归档缺失 undefined——消费方须防御）。 */
    engineCapabilities?(): number;
}
/** 引擎 ABI 期望版本（与 wbnet-ffi/src/bindings.rs WBNET_ABI_VERSION 同源）。
 * v24：wbnet_headers_event_t 尾部追加 effective_url（头到达即重定向后最终
 * URL——升级链协议降级校验在响应头后即需输入；与 result.effective_url
 * 同源同值）。旧预编译引擎会被拒载，四平台 prebuilt 重编替换后才能再加载。 */
export declare const EXPECTED_ABI_VERSION = 25;
/** 反向映射（getProxy 的 raw 枚举 → 契约字符串；PROXY_MODE 镜像——
 * component.ts 消费 getProxy raw 形态时复用）。 */
export declare const PROXY_MODE_NAMES: Readonly<Record<number, 'manual' | 'system' | 'none'>>;
/**
 * 装配引擎 shim（唯一路径——无开关）。configDir 是引擎内部状态目录
 * （CA/降级快照/HttpDNS 池，`<configDir>/wbnet/`）；缺省由引擎自治降级。
 * 加载失败 / ABI 失配 throw（无降级链路）。
 *
 * VITEST 进程守卫（对齐硬纪律 12 的"测试进程不激活 native/FS 副作用"
 * 先例）：vitest fork worker 下 dlopen 引擎 .node 会 SIGSEGV/SIGABRT——
 * 直接 throw（调用方归一 EXECUTOR_UNAVAILABLE）。守卫刻意放本函数内而非
 * 装配层（client-defaults）：deep-path mock 替换本函数注入假引擎时守卫被
 * 连带替换（stub 语义所需），"init 成功路径"用例才能工作——只有本层能
 * 区分真加载（dlopen 危险）与假加载（stub 安全）。
 */
export declare function loadWbNetEngineShim(nodePath: string, configDir?: string): WbNetEngineShim;
