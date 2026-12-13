/**
 * WbNetClient——统一网络出口编排层（全切决策：薄壳形态）。
 *
 * 策略（代理四层决策 / DNS 容灾 / H3 门控 / 竞速 / 降级反馈 / CA 刷新 /
 * 重试状态机）**全部在 C++ 引擎内闭环**（native/engine/src/client.cpp）；
 * TS 侧只做契约形态归一（HttpResponse）与超时默认值 merge。
 *
 * **client 是轻量无策略对象**：可每请求随手 new/丢弃——网络级状态全在
 * 引擎 scope（进程级单例）。代理/PAC 等设置经 wb-net 独立管理接口
 * （`configureProxy` / `setPac`，见 component.ts）。
 */
import type { HttpRequestConfig, HttpResponse, HttpStreamResponse, WbNetHttpService } from './contract.js';
/**
 * 构造期可变、交付期 readonly（响应值只读面）。
 * 引擎对接不经此接口注入：生产经 initWbNet 装配引擎（未 init 的请求
 * throw WBNET_NOT_INITIALIZED；native 加载失败在 init 期暴露为 FAILED）；
 * 测试用 vi.mock 模块边界拦截。
 */
export interface WbNetClientOptions {
    readonly now?: () => number;
    readonly defaults?: {
        /**
         * 整请求总超时默认值（缺省无总超时；请求 config `timeoutMs` 显式值优先）。
         * 入口 merge 进请求 config（含引擎内重试总预算）。
         */
        timeoutMs?: number;
        /**
         * 建连/读超时默认值（引擎消费——CURLOPT_CONNECTTIMEOUT / 低速超时）。
         * readTimeoutMs 未设时引擎兜底 300 秒低速超时。
         */
        connectTimeoutMs?: number;
        readTimeoutMs?: number;
        /**
         * 请求级强制代理默认值（诊断客户端消费——"测试连接"腿的每个请求
         * 固定走被测代理）。请求 config 显式值优先。
         */
        forceProxyUrl?: string;
    };
}
export declare class WbNetClient implements WbNetHttpService {
    private readonly options;
    constructor(options?: WbNetClientOptions);
    request(config: HttpRequestConfig): Promise<HttpResponse>;
    requestStream(config: HttpRequestConfig): Promise<HttpStreamResponse>;
    /** client 级默认值 merge（请求 config 显式值优先；缺省原样透传）。 */
    private withDefaultTimeout;
    /**
     * 最终失败日志（info；错误码合流点——URL 只取 hostname，日志不携带
     * query 等敏感部分）。
     */
    private logFinalFailure;
    /**
     * 引擎装配检查（严格契约）：引擎必须已装配（initWbNet 成功）——未 init
     * throw WBNET_NOT_INITIALIZED（原样穿透，调用方可捕获降级）。
     */
    private requireAssembledShim;
}
