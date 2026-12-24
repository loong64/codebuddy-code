import type { ClientInfo, ClientInfoProvider } from '../../../product/lib/common/index.js';
/**
 * 拼 `/auth/token` 与 `/auth/token/refresh` 需要的 ClientInfo 子集。
 */
export type AuthRequestUserAgentClientInfo = Pick<ClientInfo, 'applicationName' | 'productVersion' | 'platform' | 'platformVersion' | 'userAgentExtension'>;
/**
 * 拼认证请求 User-Agent。
 *
 * 口径对齐 WorkBuddy `buildWorkbuddyUserAgent` /
 * `WorkbuddyUserAgentHttpInterceptor`：
 *   `<applicationName>/<productVersion>[ <platform>/<platformVersion>][ <ext>]`
 *
 * 只用 ASCII 的 `applicationName`，不用可能含中文的 `productName`（会
 * `ERR_INVALID_CHAR`）。`applicationName === platform` 时用 Set 去重。
 *
 * @returns 拼好的 UA；没有任何可用片段时返回 `undefined`（调用方不写该头）。
 */
export declare function buildAuthRequestUserAgent(clientInfo?: AuthRequestUserAgentClientInfo | null): string | undefined;
/**
 * 解析 `/auth/token` 与 `/auth/token/refresh` 应带的 User-Agent 头。
 *
 * 这两个请求不能只靠 ApplicationLifecycle 里的 UA 拦截器：
 * AuthenticationManager 在 `@PostConstruct` 里就会 refresh，早于拦截器
 * `initialize()`，缺头时 axios Node adapter 会补 `axios/<version>`。
 *
 * 优先读 `clientInfo$` 同步快照，避免冷启动被 `get()` 内的
 * `waitConfiguration` 拖住；快照空再 await get()。取不到返回 `{}`，不阻断登录。
 */
export declare function resolveAuthRequestUserAgentHeaders(clientInfoProvider?: Pick<ClientInfoProvider, 'get' | 'clientInfo$'>): Promise<Record<string, string>>;
