/**
 * @genie/wb-net — 统一网络模块 TS 层（全切决策 + 死码清理
 * 策略/HttpDNS/CA/持久化/灾备轮询/重试/竞速全部内化 C++ 引擎，
 * TS 侧只保留装配、契约归一与观测消费面）。
 *
 * 结构：
 * - `contract.ts`/`errors.ts`/`log.ts`：统一出口契约、错误两层映射、日志通道。
 * - `config.ts`：云控参数热更管线（解析/归一，权威态在引擎——TS 镜像
 *   store 已随死面清理删除）。
 * - `policy/`：云控参数键/解析（params；策略状态机在引擎，fixture 对拍资产
 *   在 policy/__fixtures__/）。
 * - `client.ts`：轻量编排门面（无策略对象，直调 engine-executor）。
 * - `component.ts`/`shim-assembly.ts`/`client-defaults.ts`：装配与引擎 shim。
 * - `engine-executor.ts`：引擎执行适配（普通模块函数——引擎单例 ⇒ shim 内
 *   单 client；port/工厂/executor 子路径已随死面清理删除）。
 * - `proxy-capabilities.ts`：引擎代理能力探测（读已装配 shim，零 native 加载）。
 * - `crash-guard.ts`：批次开关 crash 守卫（宿主进程关切）。
 */
export * from './contract.js';
export * from './errors.js';
export * from './log.js';
export * from './config.js';
export * from './policy/index.js';
export * from './client.js';
export * from './component.js';
export * from './client-defaults.js';
export * from './proxy/index.js';
export { getCurlProxyCapabilities, mapEngineCapabilities } from './proxy-capabilities.js';
export { resetCrashGuardForTests } from './crash-guard.js';
export type { CrashGuardRole } from './crash-guard.js';
export type { WbNetNetworkEvent } from './shim-assembly.js';
