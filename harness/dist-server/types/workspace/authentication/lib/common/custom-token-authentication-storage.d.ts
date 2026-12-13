import { Logger } from '@celljs/core';
import { AuthenticationType, ProductManager } from '../../../product/lib/common/index.js';
import { Subject } from 'rxjs';
import { AuthenticationStorage, AuthSession, Edition } from './authentication-protocol.js';
export declare const CustomTokenAuthenticationStorage: unique symbol;
export interface CustomTokenAuthenticationStorage extends AuthenticationStorage {
}
interface JWTInfo {
    userId?: string;
    nickname?: string;
    enterpriseId?: string;
    type?: Edition;
    domain?: string;
}
export declare class CustomTokenAuthenticationStorageImpl implements AuthenticationStorage, CustomTokenAuthenticationStorage {
    protected readonly productManager: ProductManager;
    protected readonly logger: Logger;
    storeSessionSubject: Subject<AuthSession | undefined>;
    protected getEnvironment(): NodeJS.ProcessEnv;
    priority(): Promise<number>;
    /**
     * Check if ACC_PRODUCT_CONFIG env vars contain custom-token authentication.
     * ACC_PRODUCT_CONFIG (V1) is excluded because EnvProductProvider strips its
     * `authentication` field for backward compatibility.
     */
    protected hasAccProductConfigCustomToken(): boolean;
    protected getAccProductConfigAuthentication(): {
        type?: AuthenticationType;
        attributes?: {
            token?: string;
        };
    } | undefined;
    /**
     * On Linux the host may spill the oversized product config to a file and expose only
     * ACC_PRODUCT_CONFIG_PATH (see workbuddy-product-config.ts). Kept as a dedicated async
     * helper so we never block the event loop on a disk read — `priority()` is already
     * async and falls back to the sync inline-env check above.
     *
     * common/ 会被 vscode chat-webview 的 webpack 打包。直接 `require('fs/promises')`
     * 会被 webpack 静态分析并试图解析该模块，在浏览器 target 下报
     * `Module not found: Can't resolve 'fs/promises'`。改用 `eval('require')` 拿到
     * 宿主 Node 的 require（与本仓库 wx-authentication-provider.ts 等处一致），
     * 让 webpack 无法静态识别这次 require；非 Node 运行时里 eval/require 抛出，走 catch 返回 false。
     */
    protected hasSpilledAccProductConfigCustomToken(): Promise<boolean>;
    store(session: AuthSession): Promise<void>;
    restore(): Promise<AuthSession | undefined>;
    clean(): Promise<void>;
    protected getUserId(): string;
    protected getUsername(): string;
    protected tryExtractUserIDFromJWTToken(token: string): JWTInfo | undefined;
    protected extractDomain(url: string): string | undefined;
}
export {};
