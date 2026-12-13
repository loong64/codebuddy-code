import type { ProxyExecutorCapabilities } from './proxy/proxy-contract.js';
/**
 * 引擎能力位 → 代理能力（纯映射，单测逐特征断言）。
 * 入参为 napi `engineCapabilities()`（wbnet_capability_t 位集）。
 */
export declare function mapEngineCapabilities(caps: number): ProxyExecutorCapabilities;
export declare function getCurlProxyCapabilities(): ProxyExecutorCapabilities;
