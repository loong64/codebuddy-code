/**
 * CLI 第一方出站认证与客户端标识 Header 注入拦截器。
 *
 * - 客户端标识三件套（X-Client-Version / X-Client-Platform / X-Client-Product）：
 *   对所有命中第一方 Origin 白名单的 RestOperations 请求按 absent-only 语义注入；
 *   若宿主已通过 CODEBUDDY_CUSTOM_HEADERS 注入或调用方已显式指定，绝不覆盖。
 * - 设备身份三件套（X-Device-Id / X-Channel-Device-Id / X-Device-Name）：
 *   仅在 /auth/state、/signin/.../login、/auth/sessions/report 三条路径且非宿主托管/非内存态下注入；
 *   非白名单或非上述路径显式剥离，防止重定向或 Axios config 复用时外泄。
 */
import { Application, ApplicationLifecycle, Logger } from '@celljs/core';
import { RestOperations } from '@celljs/http';
import { PrewarmActivationGate } from '../../workspace/authentication/lib/common/index.js';
import { ClientInfoProvider, ProductManager } from '../../workspace/product/lib/common/index.js';
import { CustomHeadersProvider } from './custom-headers-provider';
export declare class CliAuthHeaderInterceptor implements ApplicationLifecycle<Application> {
    protected readonly restOperations: RestOperations;
    protected readonly productManager: ProductManager;
    protected readonly clientInfoProvider?: ClientInfoProvider;
    protected readonly customHeadersProvider?: CustomHeadersProvider;
    protected readonly prewarmActivationGate?: PrewarmActivationGate;
    protected readonly logger?: Logger;
    private syncDynamicEndpointOverride;
    initialize(): void;
    protected shouldAttachDeviceHeaders(): boolean;
    protected resolveDeviceConfigDir(): string;
    private attachRedirectGuard;
    private injectClientIdentityHeaders;
    private injectDeviceReportHeaders;
    private readCustomHeaders;
    private isFirstPartyUrl;
}
export declare function isDeviceReportPath(url: string): boolean;
