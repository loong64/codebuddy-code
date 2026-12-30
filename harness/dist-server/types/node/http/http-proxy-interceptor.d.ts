import { Application, ApplicationLifecycle, Logger } from '@celljs/core';
import { RestOperations } from '@celljs/http';
import { ProductManager } from '../../workspace/product/lib/common/index.js';
import { HttpProxyAgent } from 'http-proxy-agent';
import { HttpsProxyAgent } from 'https-proxy-agent';
import { ConsoleManager } from '../console';
import { GalileoService } from '../galileo/galileo-protocol';
import { CertificateManager } from './certificate-manager';
import { HttpProxyProvider } from './http-proxy-protocol';
/**
 * CLI 侧 HTTP 代理拦截器。
 *
 * 使用 ProxyResolver 按优先级链自治解析代理（配置文件 > env > OS > 直连），
 * 不再依赖主进程 spawn 时注入的静态环境变量。
 *
 * 失败自愈：检测到代理相关错误时清除 OS 缓存重新解析，用新代理重试一次。
 */
export declare class HttpProxyInterceptor implements ApplicationLifecycle<Application> {
    protected readonly hostProxy?: HttpProxyProvider;
    protected readonly productManager: ProductManager;
    protected readonly restOperations: RestOperations;
    protected readonly certificateManager: CertificateManager;
    protected readonly consoleManager: ConsoleManager;
    protected logger: Logger;
    protected readonly galileo?: GalileoService;
    /** 代理 Agent 缓存，按 proxyUrl + version 做 key */
    agentCache: Map<string, {
        http?: HttpProxyAgent<string>;
        https?: HttpsProxyAgent<string>;
    }>;
    private loggedInvalidProtocol;
    /**
     * 自治式代理解析器。settingsPath 显式注入，确保 WORKBUDDY_CONFIG_DIR 被尊重，
     * 不依赖 ProxyResolver 内部默认值（见 ProxyResolver class JSDoc 顶部 invariant）。
     *
     * #57186：当 daemon 注入 `WORKBUDDY_PAC_RPC_*` env 时（WorkBuddy Desktop 路径），
     * 自动启用 L0 PAC 反查 hook，per-request 走 daemon→main 的 Chromium PAC 引擎，
     * 完整识别企业 PAC 脚本的 per-URL 决策。env 缺失（独立 cbc CLI / 单测 / headless）
     * 时 hook 为 undefined，行为退化为 L1-L4 自治链，向后完全兼容。
     */
    private proxyResolver;
    /**
     * keep-alive 参数，对抗中间 LB/NAT 的 TCP idle timeout。
     * 背景：2026-04-25 偶发 502 socket hang up。
     */
    private static readonly KEEP_ALIVE_OPTS;
    private defaultHttpsAgent?;
    /**
     * configuration 变更订阅句柄。当前拦截器为单例、生命周期与进程一致，泄漏风险低；
     * 显式持有以便 onStop 注销，避免后续若改为按会话/按窗口实例化时订阅泄漏、
     * 在旧实例上重复 disableTlsVerification 打日志（评审 #69542）。
     */
    private tlsConfigSub?;
    private getDefaultHttpsAgent;
    private getCABundle;
    private getSSLOptions;
    /**
     * 命中 DisableTlsVerification 时幂等地设置 NODE_TLS_REJECT_UNAUTHORIZED='0'。
     * 加 env 守卫，避免在每次 configuration 变更时重复设置与重复打日志。
     */
    private applyTlsVerificationFromConfig;
    /** 进程停止时注销 configuration 订阅，释放 applyTlsVerificationFromConfig 闭包（评审 #69542）。 */
    onStop(): void;
    private applyConfigFallbackAddress;
    initialize(): Promise<void>;
    private finishChatSuccess;
    private attachChatAddressLayer;
    private wrapDefaultAdapterForCancelConfig;
    /**
     * 本跳是否走 wb-net。请求拦截器按当前 URL 挂上或摘掉 adapter，
     * 响应侧读到的就是这一跳的判定，不继承上一跳。
     */
    private isWbNetRouted;
    /** 本跳命中路由表：挂 wb-net adapter，卸掉上一跳旧栈的 agent 与代理来源。 */
    private attachWbNetTransport;
    /**
     * 本跳未命中：摘掉上一跳的 wb-net adapter 与 resolve pin。
     * 只摘自己挂的 adapter，调用方自定义 adapter 保留。
     * 不摘的话 axios 仍用 wb-net adapter，下方旧栈写入的 httpsAgent 全部无效。
     */
    private detachWbNetTransport;
    private clearWbNetPin;
    /**
     * cli 开关统一路由判定（RestOperations 全量收口）：模型链与其余 CellJS
     * 服务请求共用同一 gate——`WBNET_CLI=1` 且全局 fetch 已被
     * wb-net 接管（install 成功；CrashGuard 禁用 / daemon 内嵌运行时为 false）。
     * 引擎粘性降级到原生 fetch 后同样返回 false：adapter 再挂着会跳过旧代理
     * 注入，请求既不走 wb-net 也不走旧栈。
     * **装配门**（引擎加载/安装成功与否）；per-request 走不走 wb-net 另经
     * `shouldRouteCliWbNetUrl(targetUrl)` 判路由表（：空表 = 旧逻辑）。
     */
    private shouldRouteWbNet;
    /** 解析本次请求目标 URL（与 handleWbNetRoutedRequest 同式——拦截器阶段 baseURL 可能未注入）。 */
    private resolveTargetUrl;
    /**
     * cli 开关（wb-net 路由的模型请求）的 request 拦截器分支：
     * 传输/代理/CA 已全部由 wb-net 接管（cliWbNetAxiosAdapter →
     * globalThis.fetch → wb-net 决策链 + tryRefreshCa），跳过 ProxyResolver
     * 解析与 agent 注入（避免与 wb-net 决策链双份 PAC 反查），保留埋点起表
     * 与 chat 地址层（pin 经 WB_NET_RESOLVE_PIN_CONFIG_KEY 透传 →
     * wb-net CURLOPT_RESOLVE）。
     */
    private handleWbNetRoutedRequest;
    /**
     * chat 地址 pin 的 wb-net 实现：host:port:ip 写入
     * WB_NET_RESOLVE_PIN_CONFIG_KEY（cliWbNetAxiosAdapter → fetch init.resolve →
     * wb-net CURLOPT_RESOLVE）。对齐 applyPinnedAddress 的 https.Agent DNS
     * lookup 语义（Host/SNI/证书校验仍按原域名）。
     * 同时置 WB_NET_FORCE_DIRECT_CONFIG_KEY（→ fetch init.forceDirect →
     * wb-net 跳过代理决策直连）——对齐 applyPinnedAddress 的另一半语义
     * `config.proxy = false`：钉 IP ⇒ 直连。走代理时 CURLOPT_RESOLVE 对
     * CONNECT 隧道无意义（域名由代理端解析），pin 必须伴随禁代理才生效。
     */
    private applyWbNetResolvePin;
    private replayChatAddress;
    /**
     * 钉 IP 按路由落点（与 attachChatAddressLayer 的分支语义一致）：
     * wb-net 路由 → resolve pin（WB_NET_RESOLVE_PIN_CONFIG_KEY → CURLOPT_RESOLVE，
     * 挂 Node https.Agent 对 cliWbNetAxiosAdapter 无效）；旧路由 → pinned
     * https.Agent（原逻辑零修改）。
     */
    private applyChatAddressPinForRoute;
    private continueChatAddressReplay;
    /**
     * 网关在错误体里下发 `retry_policy.retry === false` 时，备站与钉 IP 重放都不再发起。
     *
     * 只对会触发重放的 HTTP 状态（408/502/503/504）读错误体，其余错误不引入额外等待。
     * 读取结果按响应缓存，模型层请求级判定复用同一份，流只消费一次。读取期间请求被取消时
     * 同样不重放；读不到（超时 / 超限 / 流出错）按无策略处理，照常重放。
     */
    private isChatReplayBlockedByRetryPolicy;
    /** 钉 IP 直连不能再被请求拦截器挂回代理，并把 IP 留给后续上报。 */
    private notePinnedChatAttempt;
    /**
     * 聊天、图片、视频都上报 wb.api.request，source 按路径区分。
     * 钉住的 IP 只回落到聊天补全；工具请求不借用聊天那一跳的 pin，也不改写聊天域名记忆。
     */
    private reportObservedChatApi;
    private resolveChatTargetUrl;
    /**
     * 读取本次请求地址层钉住的 IP，供 wb.api.request 的 pin 维度使用。
     * Chat 钉 IP 状态在 CHAT_ADDRESS_SLOT_KEY 上（candidates[index]）；
     * config.fetch 的最终兜底钉 IP 直接记录在 CONFIG_FETCH_FALLBACK_ADDRESS_KEY。
     * 两者都没有时返回 undefined（维度归 none，即域名/代理解析路径）。
     */
    private readChatPinnedAddress;
    private replayChatOrigin;
    /** RestOperations 与 ChatAddressConfig 分属两套 Axios 类型，只在发送边界收窄一次。 */
    private restRequest;
    /**
     * TLS 叶证书失败：从 OS 证书库同步一次。
     * 手动 Whistle/Charles 走 source=config/env，不能走关校验的 system 分支。
     * 指纹变了则清 agent 后重试当前请求；未变或 dump 失败则返回 undefined，交给后续逻辑。
     */
    private retryAfterOsCaRefresh;
    /** TLS 证书验证失败（代理可达但 CA 不受信） */
    private isTlsCertError;
    /**
     * CA 刷新自愈路径专用的 TLS 错误判定：{@link isTlsCertError} 的超集。
     *
     * 额外覆盖 `UNABLE_TO_GET_ISSUER_CERT_LOCALLY`——MITM 代理根不在本地信任库时
     * OpenSSL 的典型报错（链上找不到受信签发者）。#127262 场景（装根/换根后发
     * 消息失败）若命中此码，此前因不在 isTlsCertError 清单内而永不触发 OS CA
     * 刷新，自愈链路整体失效，只能重启进程。
     *
     * 只用于无安全副作用的 CA 刷新重试（{@link retryAfterOsCaRefresh}）；
     * `disableTlsVerification` 等关校验降级分支继续使用 isTlsCertError，
     * 不扩大进程级关闭证书校验的触发面。
     */
    private isTlsTrustChainError;
    /** 连接级错误（代理不可达） */
    private isConnectionError;
}
