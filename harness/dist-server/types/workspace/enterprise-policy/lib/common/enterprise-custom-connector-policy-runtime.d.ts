/**
 * Enterprise Custom Connector Policy 的无状态运行时工具（issue #199076 P1/P2）。
 *
 * 本文件只放不依赖 `this` 状态、注入字段与副作用的纯函数 / 小工具，供共享 service 调用：
 * service 仍保留全部方法名、生命周期、缓存字段、监听器、telemetry 与三个 protected 钩子。
 * 不 import Node fs / Electron / workbuddy-server，也不暴露到 common/index.ts。
 *
 * 与同目录文件保持一致，包内相对 import 不写 `.js` 后缀。
 */
import { CustomConnectorPolicyFailMode, CustomConnectorPolicySnapshot, EnterpriseCustomConnectorPolicyError, PolicySource, UserCheckResp } from './enterprise-custom-connector-policy-types.js';
/** 策略变更监听器签名。 */
export type Listener = (snapshot: CustomConnectorPolicySnapshot) => void;
/** 只读取账号标识，避免 helper 依赖完整 AuthenticationManager。 */
export interface AccountLike {
    uid?: string;
    enterpriseId?: string;
}
/** session 订阅的最小接口，避免 helper 依赖 rxjs。 */
export interface AuthSessionSubscription {
    unsubscribe(): void;
}
type ConnectorPolicyScheduleRefreshPhase = 'swallowed' | 'microtask' | 'sync';
/** 统一格式化异常文本，保持 service 原有日志文案一致。 */
export declare function formatConnectorPolicyError(err: unknown): string;
/** 按快照来源返回内存 TTL：失败兜底用短 TTL，远端 / 盘上旧值用 connector 标准 TTL。 */
export declare function getConnectorPolicyCacheTtlMs(source: PolicySource): number;
/**
 * 判断快照是否超过对应 TTL；无 fetchedAt 视为已过期。
 * getTtl 可注入 service 的 protected 判定，保留子类 override 行为。
 */
export declare function isConnectorPolicySnapshotExpired(snapshot: CustomConnectorPolicySnapshot, getTtl?: (source: PolicySource) => number, now?: number): boolean;
/**
 * 判断 getPolicy 是否可以直接复用 TTL 内的同 owner 内存快照。
 * getTtl 可注入 service 的 protected 判定，避免拆分改变 TTL override 语义。
 */
export declare function shouldUseFreshConnectorPolicySnapshot(snapshot: CustomConnectorPolicySnapshot | undefined, ownerKey: string, forceRefresh: boolean | undefined, getTtl?: (source: PolicySource) => number, now?: number): snapshot is CustomConnectorPolicySnapshot;
/**
 * 从产品配置读取失败兜底模式：只接受字面量 `'closed'`，其余一律 `'open'`。
 * config 参数收窄为 unknown，避免 helper 依赖 ProductManager 或 ProductFeature enum。
 */
export declare function resolveConnectorPolicyFailMode(config: unknown): CustomConnectorPolicyFailMode;
/** 按 failMode 收敛 fetch 失败后的非可信快照；open 保持原样，closed 强制 deny。 */
export declare function applyConnectorPolicyFailMode(snapshot: CustomConnectorPolicySnapshot, failMode: CustomConnectorPolicyFailMode): CustomConnectorPolicySnapshot;
/** 仅采信 hook 返回的 remote 且 ownerKey 严格匹配的盘上快照。 */
export declare function isTrustedPersistedConnectorPolicySnapshot(persisted: CustomConnectorPolicySnapshot | undefined, ownerKey: string): persisted is CustomConnectorPolicySnapshot;
/** 把可信盘上 remote 快照降级为 stale-cache；保留真实时间戳，形状非法时用 now 兜底。 */
export declare function createPersistedStaleConnectorPolicySnapshot(persisted: CustomConnectorPolicySnapshot, ownerKey: string, now?: number): CustomConnectorPolicySnapshot;
/** 构造同步门控的 fail-closed deny 快照；ownerKey 缺省时保持原对象形状不补字段。 */
export declare function createFailClosedConnectorPolicySnapshot(ownerKey?: string): CustomConnectorPolicySnapshot;
/** 构造 bypass 快照：未登录 / 个人账号无企业策略概念，按 allowed=true 放行。 */
export declare function createBypassConnectorPolicySnapshot(source: 'bypass-anonymous' | 'bypass-personal'): CustomConnectorPolicySnapshot;
/** 构造 fetch 成功后的 remote 快照；INVALID_MODE 时强制按禁止处理。 */
export declare function createRemoteConnectorPolicySnapshot(resp: UserCheckResp, ownerKey: string, fetchedAt: number): CustomConnectorPolicySnapshot;
/** 构造 fetch 失败后复用同 owner 缓存的 stale-cache 快照，并重置时间戳避免死循环。 */
export declare function createStaleConnectorPolicySnapshot(cached: CustomConnectorPolicySnapshot, fetchedAt: number): CustomConnectorPolicySnapshot;
/** 构造 fetch 失败且无同 owner 缓存时的默认 fail-open 快照。 */
export declare function createFailOpenConnectorPolicySnapshot(ownerKey: string, fetchedAt: number): CustomConnectorPolicySnapshot;
/** 计算账号维度的缓存 ownerKey；企业账号带 enterpriseId，个人账号用 uid 兜底。 */
export declare function computeConnectorPolicyOwnerKey(account: AccountLike | undefined): string | undefined;
/** 判断同 owner 的 in-flight fetch 是否仍可复用，避免并发重复请求。 */
export declare function hasInFlightConnectorPolicyFetch(pendingFetch: Promise<CustomConnectorPolicySnapshot> | undefined, pendingFetchOwnerKey: string | undefined, ownerKey: string | undefined): boolean;
/** 判断内存快照是否属于当前 owner，供 refresh 失败分支决定是否降级为 stale-cache。 */
export declare function hasSameOwnerConnectorPolicySnapshot(snapshot: CustomConnectorPolicySnapshot | undefined, ownerKey: string): snapshot is CustomConnectorPolicySnapshot;
/** 判断 fetch 异常是否为 HTTP 401，供 refresh 走 bypass-anonymous 短路。 */
export declare function isUnauthorizedConnectorPolicyError(err: unknown): boolean;
/** 组装 user-check 相对路径；baseURL 与鉴权 header 仍由 HTTP 拦截器注入。 */
export declare function buildConnectorPolicyUserCheckPath(enterpriseId: string): string;
/** 判断 HTTP 响应是否属于非 2xx / 空 data，供 fetchFromServer 统一抛错。 */
export declare function isUnexpectedConnectorPolicyResponse(status: number, data: unknown): boolean;
/** 构造缺少 enterpriseId 的内部错误，语义等同 HTTP 401。 */
export declare function createMissingEnterpriseConnectorPolicyError(): EnterpriseCustomConnectorPolicyError;
/** 构造非预期 HTTP 状态的内部错误，保留 status 供 refresh 分类。 */
export declare function createUnexpectedConnectorPolicyResponseError(status: number): EnterpriseCustomConnectorPolicyError;
/** 从异常对象中提取 HTTP status，兼容不同 HTTP 客户端的错误形状。 */
export declare function getConnectorPolicyHttpStatus(err: unknown): number | undefined;
/** 把底层 HTTP / 网络异常包装成 service 内部统一错误类型。 */
export declare function wrapConnectorPolicyFetchError(err: unknown): EnterpriseCustomConnectorPolicyError;
/** 解析 user-check 响应体：优先 `{ code, data }` 信封，兼容裸返 `UserCheckResp`。 */
export declare function parseConnectorPolicyUserCheckBody(body: unknown, assertShape: (value: unknown) => UserCheckResp): UserCheckResp;
/** 校验 user-check body 的强契约 `allowed`；`mode` / `policy_mode` 字段名归一化。 */
export declare function assertConnectorPolicyUserCheckShape(value: unknown): UserCheckResp;
/** 判断是否需要通知 listener：首次拿到结果或 allowed 真翻转时通知。 */
export declare function shouldNotifyConnectorPolicyFlip(previousAllowed: boolean | undefined, nextAllowed: boolean): boolean;
/** 默认盘上读取 hook：共享 service 无宿主盘实现，始终返回 undefined。 */
export declare function readNoPersistedConnectorPolicySnapshot(ownerKey: string): CustomConnectorPolicySnapshot | undefined;
/** 默认盘上写入 hook：共享 service 不落盘，保持无副作用。 */
export declare function persistNoConnectorPolicySnapshot(snapshot: CustomConnectorPolicySnapshot): void;
/** 默认盘上清理 hook：共享 service 无宿主盘实现，保持无副作用。 */
export declare function clearNoPersistedConnectorPolicySnapshot(ownerKey: string): void;
/** 格式化账号切换调试日志，保持 service 原有文案。 */
export declare function formatConnectorPolicyOwnerKeyChangeLog(lastOwnerKey: string | undefined, nextOwnerKey: string | undefined): string;
/** 判断是否应为企业账号调度启动 / 登录后的主动强刷。 */
export declare function shouldScheduleConnectorPolicyStartupRefresh(account: AccountLike | undefined): boolean;
/** 格式化 failMode 配置读取失败的降级日志，保持 service 原有文案。 */
export declare function formatConnectorPolicyGetFailModeFallback(err: unknown): string;
/** 格式化 scheduleRefresh 三个 catch 分支的日志，保持 service 原有文案。 */
export declare function formatConnectorPolicyScheduleRefreshError(err: unknown, phase: ConnectorPolicyScheduleRefreshPhase): string;
/** 格式化 check telemetry 事件，保持 service 原有结构化输出。 */
export declare function formatConnectorPolicyCheckEvent(snapshot: CustomConnectorPolicySnapshot, durationMs: number): string;
/** 格式化 fail-open telemetry 事件，保持 service 原有结构化输出。 */
export declare function formatConnectorPolicyFailOpenEvent(err: unknown): string;
/** 格式化 INVALID_MODE telemetry 事件，保持 service 原有结构化输出。 */
export declare function formatConnectorPolicyInvalidModeEvent(snapshot: CustomConnectorPolicySnapshot): string;
export {};
