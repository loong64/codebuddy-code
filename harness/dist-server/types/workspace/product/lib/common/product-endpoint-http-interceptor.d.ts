import { Application, ApplicationLifecycle } from '@celljs/core';
import { RestOperations } from '@celljs/http';
/** Requests needed to build the first Product snapshot must not wait on that snapshot or its dependent auth refresh. */
export declare function isProductConfigurationRequest(url?: string): boolean;
/**
 * Endpoint override hook：允许外部（如 workbuddy-server dev-env provider）在 HTTP
 * interceptor 层面强制覆盖 baseURL。
 *
 * 解决的问题：ProductManager.doSync() 尚未完成时，getEndpoint() / waitConfiguration()
 * 可能返回旧缓存的 production endpoint；而 DevEnvEndpointProductProvider 只在 doSync
 * 链路中生效，对 sync 完成前发出的请求无能为力（如登录后立刻触发的 enterprise policy fetch）。
 *
 * 此 hook 作为最后一道防线：interceptor 注入 baseURL 后，再给 override 一次机会覆盖。
 * 默认 noop（返回 undefined = 不覆盖），由 workbuddy-server 通过
 * `setProductEndpointOverride` 注入 dev-env resolver。
 */
/**
 * 子进程通过此 env 变量继承 daemon 主进程的 dev endpoint override。
 * daemon 在 spawn 子进程时写入此 env，子进程启动时在 initialize() 中读取并自动设置 override。
 */
export declare const WORKBUDDY_DEV_ENDPOINT_OVERRIDE_ENV = "WORKBUDDY_DEV_ENDPOINT_OVERRIDE";
export interface ProductEndpointOverride {
    /** 返回覆盖的 endpoint，undefined 表示不覆盖。 */
    resolve(): string | undefined;
}
export declare function setProductEndpointOverride(override: ProductEndpointOverride): void;
export declare function getProductEndpointOverride(): ProductEndpointOverride;
export declare class ProductEndpointHttpInterceptor implements ApplicationLifecycle<Application> {
    protected readonly restOperations: RestOperations;
    initialize(): void;
}
