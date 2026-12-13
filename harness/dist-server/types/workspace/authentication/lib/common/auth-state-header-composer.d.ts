/**
 * `auth/state` 请求额外 header 组装器（Issue #146973）。
 *
 * 原 94672 把这段逻辑直接写在 `ExternalLinkAuthenticationProvider` 里，导致平行的
 * `AccountScopedExternalLinkAuthenticationProvider` 走到自己的 `fetchAuthState` 时
 * 不会携带任何 extra header（WorkBuddy 实际使用的就是 account-scoped 变体）。
 *
 * 本类把「调 provider / 兜底 / 日志」抽成独立可注入 Component，两个 provider 平行
 * `@Autowired` 持有同一份实例，各自 `fetchAuthState` 内调用 {@link compose} 得到相同
 * 的 headers，不走继承、不动基类。
 *
 * 职责：
 * - `compose()`：调 `AuthStateHeaderProvider.provide()` 拿 `auth/state` 业务头
 *   （qimei36 / 渠道号 / 设备 id 列表），未绑定 → 返回空；业务头含义对本类不可见，原样透传。
 * - `composeDeviceRisk()`：只出设备指纹两件套，**同步**、无 IO，
 *   供 auth/state 这类「可以不等待」的出口使用。
 * - `composeDeviceRiskWithin()`：同一份数据的有界等待版本，供需求明确要求**必传**的
 *   `/auth/token` 与 `/auth/token/refresh` 使用——冷启动时首采未落定，同步读只会拿到
 *   空快照，这两个出口不能漏指纹。
 * 与上面的 provider 严格分离，避免把 qimei resolver 的等待带进登录轮询。
 * - 两条路径都吞掉 provider 异常并返回空（**绝不阻断登录**）。
 */
import { Logger } from '@celljs/core';
import { AuthStateHeaderProvider } from './authentication-protocol.js';
import { DeviceRiskHeaderProvider } from './device-risk-header-provider.js';
export declare class AuthStateHeaderComposer {
    protected readonly logger: Logger;
    protected readonly authStateHeaderProvider?: AuthStateHeaderProvider;
    /**
     * 设备指纹数据源。与上面的 provider 严格分离：
     * 设备指纹必须同步取，而上面的 provider 可能等待 qimei / 应用宝 resolver。
     */
    protected readonly deviceRiskHeaderProvider?: DeviceRiskHeaderProvider;
    compose(): Promise<Record<string, string>>;
    /**
     * 设备指纹头（`X-Device-Token` / `X-Device-Token-Error`），供 token 签发、
     * token 刷新、`auth/state` 三处认证请求使用。
     *
     * **同步**实现，与 {@link compose} 的区别：
     * - 不 await 任何东西：token 轮询每 1s 调用一次，await 原生采集会把 SDK 拖进
     *   登录关键路径；
     * - 只产出设备指纹两件套，不夹带 qimei / 渠道号等业务头；
     * - 未绑定 provider 或 provider 抛错时返回 `{}`，请求头与接入前逐字节一致。
     */
    composeDeviceRisk(): Record<string, string>;
    /**
     * 设备指纹头的有界等待版本。
     *
     * 需求明确要求 `/auth/token` 与 `/auth/token/refresh` 必传指纹，而冷启动时首采是
     * 异步的、同步读只能拿到空快照。因此这两个出口允许最多等 `timeoutMs`：
     * - 首采已落定（成功或失败）→ provider 内 immediate 命中，零等待；
     * - 采集不可用（平台不支持 / 未配置 / 加载失败）→ 立即返回，不等待；
     * - 超时 → 返回空对象，绝不阻断登录。
     */
    composeDeviceRiskWithin(timeoutMs: number): Promise<Record<string, string>>;
}
