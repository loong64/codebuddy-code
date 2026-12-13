/**
 * HTTP 明文请求拦截三态配置 → Center HttpInterceptRule[] 翻译。
 *
 * 工作机制：bash 命令在沙箱内执行时，明文 HTTP 出站连接被 LocalProxy 拦截。
 * Center 侧 `handle_plain_http` 按 `SetHttpIntercept` rules 表判定三态，并把
 * 结果写进 `DecisionRecord`（reason='http_intercept' + action）：
 * - `ask`   → Center 拦死（403 + scheme='http' 记录），TS 侧 orchestrator
 *   弹窗让用户决策（投影为 `http_intercept_ask`）。
 * - `deny` → Center 拦死，TS 维持失败不弹窗（投影为 `http_intercept_block`）。
 *
 * TS 侧 post-exec 决策完全服从 Center 的 reason/action 枚举，不回查
 * httpIntercept 配置、不重算远程/本地三态、不二次豁免白名单——白名单规则
 * 已由本模块在 rules 表前置 allow，Center 根本不会为白名单 host 产
 * ask/deny 记录。
 */
import type { HttpInterceptRuleItem } from './center-protocol.generated.js';
/** HTTP 明文请求拦截策略三态，值域对齐 Center 的 `RuleAction`。 */
export type HttpInterceptPolicy = 'deny' | 'ask' | 'allow';
/**
 * HTTP 明文请求拦截三态用户配置：远程链接 / 本地链接各一态。
 *
 * 命名区别于 `@genie/sandbox-cli` 生成协议里的同名 `HttpInterceptConfig`
 * （Center wire 格式 `{rules: HttpInterceptRuleItem[]}`）：本类型是用户在安全
 * 中心配置的三态，运行时由 `buildHttpInterceptRules` 翻译成 wire 格式下发。
 */
export interface HttpInterceptPolicyConfig {
    /** 远程链接（公网）拦截策略，默认 'ask' */
    remote: HttpInterceptPolicy;
    /** 本地链接（loopback）拦截策略，默认 'allow' */
    local: HttpInterceptPolicy;
}
/** 默认 HTTP 明文请求拦截策略：远程默认询问、本地默认放行。 */
export declare const DEFAULT_HTTP_INTERCEPT_CONFIG: HttpInterceptPolicyConfig;
/**
 * 本地段枚举，对齐 `network-policy.ts` 的 `isLoopbackHost` 判定口径（仅 loopback），
 * 由 http-policy.spec.ts 的对齐用例锁定。
 *
 * Center 侧 `handle_plain_http` 按 rules 顺序匹配 target（支持域名/IP/CIDR/`*`），
 * 故把这些本地段以 `action=<local 态>` 前置于 `*` 兜底之前，使 loopback 走
 * local 策略、其余走 remote 策略。Center 不内置 local/remote 语义，完全由
 * 这张表表达。target 不自动覆盖子域，故 `localhost` 之外还须带 `*.localhost`
 * （isLoopbackHost 把 `foo.localhost` 判为 loopback）。
 *
 * 「本地」口径 = 仅 loopback（产品决策：局域网/链路本地不算本地）：
 * - hostname `localhost` 及其子域（`*.localhost`）
 * - IPv4 loopback `127.0.0.0/8`
 * - IPv6 loopback `::1`
 *
 * **不包含**局域网私有段（10/172.16/192.168）、链路本地（169.254，含云元数据
 * 169.254.169.254）、ULA（fc00::/7）等——这些按远程策略处理（默认 ask→弹窗，
 * 堵 SSRF）。
 */
export declare const LOCAL_HTTP_INTERCEPT_TARGETS: readonly string[];
/** buildHttpInterceptRules 的输入：SandboxConfig 的网络子集。 */
export interface HttpInterceptRulesInput {
    /** 宿主选择的缺省策略，用于补齐缺失或非法字段。 */
    defaults: HttpInterceptPolicyConfig;
    /** 用户三态配置。 */
    httpIntercept?: HttpInterceptPolicyConfig;
    /**
     * 有序网络规则中的 allow 规则域名，命中则 Center 侧也放行（前置 allow 规则）。
     * 否则白名单 host 会被本地段/兜底 deny 拦死，命令已 403 失败时 TS 侧无从豁免。
     */
    allowedDomains?: string[];
}
/**
 * 三态校验：remote/local 逐字段校验合法性，非法或缺失回退默认（见
 * {@link DEFAULT_HTTP_INTERCEPT_CONFIG}）。
 *
 * agent-cli 侧的兜底防线：server（pickHttpInterceptFromSettings）与 UI
 * （normalizeSandboxRules）两层已校验，但 loadConfig 直接 spread 原始
 * settings，手改 settings.json 可把非法值带进来。非法 action 下发 Center
 * 会被拒（fail-closed 拒整份配置），静默失败后 Center 无规则 fail-open，
 * 明文 HTTP 反而全放行——故在翻译入口先归一。
 *
 * server / UI / 本模块三处都转调本函数，三态值域只此一处定义。
 *
 * `raw` 取 unknown：调用方分别来自 settings.json、IPC payload 和 UI state，
 * 都可能是非对象。`defaults` 供 server 按产品默认覆盖兜底值。
 */
export declare function normalizeHttpInterceptConfig(raw: unknown, defaults?: HttpInterceptPolicyConfig): HttpInterceptPolicyConfig;
/**
 * 把 HTTP 拦截三态配置翻译成 Center 的 `HttpInterceptRule[]`，供
 * `SetHttpIntercept` 全量下发。
 *
 * rules 顺序（Center 按序取第一条命中）：
 *   1. 会话级放行 host（精确 allow，优先级最高——用户弹窗选过「本次会话放行」的 host）
 *   2. allow 网络规则（展开通配后 allow，确保 Center 不拦白名单 host）
 *   3. 本地段 CIDR（action = local 态；local='allow' 同样显式下发 allow，
 *      否则本地地址会被兜底 `*` 捕获，见函数内注释）
 *   4. 兜底 `*`（action = remote 态）
 *
 * remote='allow' 且无会话级/白名单前置项时无 `*` 兜底：Center fail-open，
 * 远程明文 HTTP 放行；本地段规则全 allow 时等价于全放行。
 *
 * @param config 网络配置子集（httpIntercept + allowedDomains）
 * @param sessionAllowHosts 会话级放行 host 集合（由弹窗 allow_session 维护）
 */
export declare function buildHttpInterceptRules(config: HttpInterceptRulesInput, sessionAllowHosts?: ReadonlySet<string>): HttpInterceptRuleItem[];
/** 宿主持有的会话授权；Center 只接收合成后的有效规则。 */
export declare class HttpSessionGrants {
    private readonly sessions;
    add(sessionId: string, host: string): void;
    clear(sessionId: string): boolean;
    merge(rules: readonly HttpInterceptRuleItem[]): HttpInterceptRuleItem[];
}
