import { Application, ApplicationLifecycle, Logger } from '@celljs/core';
import { RestOperations } from '@celljs/http';
import { ProductManager } from '../../../product/lib/common/index.js';
import { Notifier } from '../../../runtime/lib/common/index.js';
import { AuthenticationManager } from './authentication-protocol.js';
export declare class AuthenticationHttpInterceptor implements ApplicationLifecycle<Application> {
    protected readonly authenticationManager: AuthenticationManager;
    protected readonly restOperations: RestOperations;
    protected readonly notifier: Notifier;
    protected readonly logger: Logger;
    protected readonly productManager: ProductManager;
    initialize(): void;
    private checkToLogout;
    private extractPath;
    /**
     * 【issue-91861】业务 API 401 refresh 兜底。
     *
     * refreshSession() 内部已经有 refreshInFlight 去重锁 + 成功/失败共用的 30s
     * attempt 冷却 + UnauthorizedError 不再重试（authentication-manager.ts
     * scheduleRefreshSession）。因此这里可以并发调用而不会引发 refresh 风暴：
     *   - 并发 401 → 共用正在进行的刷新；完成后 30s 内不重复刷新
     *   - refresh 成功 → 下次请求自然拿到新 token；调用方自己发起的 401 请求 reject
     *     后是否 retry 由业务代码决定，interceptor 不代劳
     *   - refresh 失败 → 同样进入 30s 冷却，避免业务 API 401 把 refresh 打成连发
     */
    private tryRefreshOnBusinessApi401;
    /** 登出 / 续期白名单，见 authentication-refresh-bypass（ADR-005 / issue-65830）。 */
    private isLogoutWhitelistedPath;
    /**
     * 判断请求目标是否匹配产品 endpoint。
     *
     * 注意：ProductEndpointHttpInterceptor 会给所有经过 restOperations 的请求注入
     * baseURL = 产品 endpoint，因此 baseURL 不能作为可靠的判断依据。
     * 当 url 是完整的绝对 URL 时（自定义模型场景），应优先用 url 判断实际请求目标。
     *
     * 返回 true 表示匹配（即请求指向产品自身的服务端），false 表示不匹配（即请求指向外部服务）。
     */
    private isEndpointMatch;
}
