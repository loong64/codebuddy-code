/**
 * proxy/ — 代理契约（类型面）。
 *
 * 边界（CODEBUDDY）：wb-net 配置注入制——用户配置（settings.json / env）
 * 是宿主外部格式，**解析责任在各宿主装配层**（如 agent-cli 的
 * wb-net-proxy-inject），经 `configureProxy()` 推入中立 ProxySettings；
 * system 档 OS 探测/PAC 缓存在 C++ 引擎内自治（全切决策）；
 * 写入/应用留在宿主装配层。
 */
export type { ProxyAuth, ProxyAuthMethod, ProxyDecision, ProxyDecisionSource, ProxyExecutorCapabilities, ProxySettings, } from './proxy-contract.js';
