/**
 * 代理契约（类型面）。
 *
 * 全切决策后 TS 侧只剩契约类型：代理四层决策（manual→PAC→system OS 探测→
 * direct）、PAC 规则串解析、NO_PROXY 求值、scheme 校验全部在 C++ 引擎
 * （native/engine/src/proxy/decision.cpp）。本文件仅承载：
 * - `ProxySettings`：`configureProxy` 入参（宿主装配层写入面）
 * - `ProxyDecision` / `ProxyAuth`：决策产出与凭据形状（观测/读回面）
 * - `ProxyExecutorCapabilities`：执行层能力查询契约（根面 getCurlProxyCapabilities 实现）
 *
 * wb-net 对**用户配置零感知**（settings.json / env 由宿主 init 注入 +
 * 写入点推送——格式解析在各宿主装配层，如 agent-cli 的 `wb-net-proxy-inject.ts`）。
 * 引擎是 proxy 配置 SSOT（v17）：写=`configureProxy`（纯透传，唯一校验在
 * 引擎；manual 模式 password 缺省=保留旧密码、显式空串=清空），读=
 * `getProxyConfig`；多实例跨进程同步在引擎内（语义比较 + 文件轮询）。
 */
/**
 * 代理认证（→ CURLOPT_PROXYUSERPWD + CURLOPT_PROXYAUTH CURLAUTH_ANY）。
 * 设置输入 / 决策产出 / 执行器能力共用的凭据形状。
 */
export interface ProxyAuth {
    readonly username: string;
    readonly password: string;
}
/** 决策来源标注（可观测 / 失败自愈语义：'system' 才允许清代理直连兜底）。 */
export type ProxyDecisionSource = 'config' | 'config-direct' | 'env' | 'system' | 'pac' | 'direct';
/**
 * 代理决策结果（tagged union）。
 *
 * PROXY 变体必带 `proxyUrl`——"PROXY 但无代理地址"的非法状态在编译期消灭
 * （旧防御代码 `decision.proxyUrl ?? ''` / `!direct && decision.proxyUrl`
 * 防的就是它）。`noProxy` 两个变体都可携带：PROXY 时是本事务旁路表，
 * DIRECT（noProxy 命中旁路）时仍要下发——管同一事务其他目标（重定向
 * hop）的旁路，非端点属性。
 */
export type ProxyDecision = {
    /** DIRECT = 直连（CURLOPT_PROXY 置空）。 */
    readonly mode: 'DIRECT';
    readonly source: ProxyDecisionSource;
    /** NO_PROXY 串（逗号分隔，→ CURLOPT_NOPROXY；旁路命中直连时仍随决策下发）。 */
    readonly noProxy?: string;
} | {
    /** PROXY = 走代理。 */
    readonly mode: 'PROXY';
    readonly source: ProxyDecisionSource;
    /** 代理地址（scheme://host:port，→ CURLOPT_PROXY）。 */
    readonly proxyUrl: string;
    readonly proxyAuth?: ProxyAuth;
    /** NO_PROXY 串（逗号分隔，→ CURLOPT_NOPROXY）。 */
    readonly noProxy?: string;
};
/** 代理配置（configureProxy 入参；初始化=变更，幂等合并）。 */
export interface ProxySettings {
    /**
     * 'manual' 需给 proxyUrl；'system' 跟随 OS 系统代理（引擎自治探测 +
     * TTL/SWR 缓存，体验对齐旧逻辑——OS 面板改代理 ~60s 自动跟上）；
     * 'none' 直连。settings.json / env 仍由宿主注入（wb-net 零配置文件感知）。
     */
    readonly mode: 'manual' | 'system' | 'none';
    /** manual 模式的代理地址（scheme://host:port）。 */
    readonly proxyUrl?: string;
    /** 代理认证（企业 NTLM/Kerberos 域代理等）。 */
    readonly proxyAuth?: ProxyAuth;
    /** NO_PROXY 串（逗号分隔）。 */
    readonly noProxy?: string;
    /**
     * 配置来源标注（宿主注入 manual/none 时填写，透传到 ProxyDecision.source
     * 供观测与失败自愈消费：'system' 才允许清代理直连兜底）。settings.json
     * 读得 → 'config'；env 读得 → 'env'。缺省按 'config' 处理。
     */
    readonly source?: 'config' | 'env' | 'system';
}
/** 代理认证方法。`CURLAUTH_ANY` 在执行器实际支持的范围内自动协商
 * （`ProxySettings.proxyAuth` → CURLOPT_PROXYUSERPWD）；
 * Kerberos/Negotiate 已知两形态均不可用（实测），
 * 能力查询会如实报告。
 */
export type ProxyAuthMethod = 'basic' | 'digest' | 'ntlm' | 'negotiate';
/**
 * 执行层（curl）代理能力——由执行器探测，随构建形态而变。
 *
 * **粒度按语义桶**（实测后定稿）：设置面只关心"有没有 SOCKS"，
 * 不需要逐 scheme 列举——curl 的 SOCKS4/4a/5/5h 是同一编译单元，构建级
 * 全有或全无（CMake 只有 `CURL_DISABLE_PROXY` 总开关，无按版本裁剪项）；
 * HTTP 代理为 curl 核心；HTTPS 代理随 `HTTPS-proxy` feature 位。
 *
 * **消费路径**：根面 `getCurlProxyCapabilities` 显式查询（曾经经模块级
 * getProxyCapabilities() 的测试隔离槽合并导出，该槽生产不可达已删——
 * 需 native 真相的消费方自行显式探测合并）。
 */
export interface ProxyExecutorCapabilities {
    /** HTTP 代理（curl 核心，恒支持；非 curl 执行器可能缺位）。 */
    readonly httpProxy: boolean;
    /** HTTPS 代理（curl feature 位 `HTTPS-proxy`，随构建形态漂移）。 */
    readonly httpsProxy: boolean;
    /** SOCKS 代理全族（socks4/4a/5/5h 同生同灭；握手回归锚防产物漂移）。 */
    readonly socks: boolean;
    /** 支持的代理认证方法（CURLAUTH_ANY 在此范围内协商）。 */
    readonly authMethods: readonly ProxyAuthMethod[];
}
