/**
 * cn-saas 核心 API 信任根：两个入口 + 一个备站。
 *
 * 入口可能是官网 `www.workbuddy.cn`，也可能是 iOA / 未打 patch 客户端的
 * `copilot.tencent.com`。请求落在哪个入口，就从那个入口切备站，再走 IP。
 * 两个入口之间不互切，避免把会话写到另一张证书/Cookie 域上。
 */
export declare const CN_SAAS_CORE_API_PRIMARY_ORIGIN = "https://www.workbuddy.cn";
export declare const CN_SAAS_CORE_API_ALTERNATE_ORIGIN = "https://copilot.tencent.com";
export declare const CN_SAAS_CORE_API_BACKUP_ORIGIN = "https://wb.tencentbuddy.com";
export declare const CN_SAAS_CORE_API_FRONT_DOORS: readonly ["https://www.workbuddy.cn", "https://copilot.tencent.com"];
export declare const CN_SAAS_CORE_API_TRUSTED_ORIGINS: readonly ["https://www.workbuddy.cn", "https://copilot.tencent.com", "https://wb.tencentbuddy.com"];
export declare function resolveFailoverBackupOrigin(trustedOrigins: readonly string[]): string | undefined;
export declare function resolveFailoverBackupHostname(trustedOrigins: readonly string[]): string | undefined;
export declare function isFailoverFrontDoorOrigin(origin: string | undefined, trustedOrigins: readonly string[]): boolean;
export declare function resolveFailoverOriginReplay(currentOrigin: string | undefined, trustedOrigins: readonly string[]): string | undefined;
export declare function resolveRequestOrigin(url?: string, baseURL?: string): string | undefined;
/**
 * 登录页必须跟 auth/state 实际签发的 API **域名** 一致，不能改成钉住的 IP。
 * 主站 LocalDNS 失败会先钉 HTTP-DNS，仍待在主站域名；Chrome 自己解析，
 * 通常仍能打开。只有 API 已经切到备站时，才把页面改到备站。第三方 SSO 不动。
 */
export declare function alignLoginPageUrl(authUrl: string, apiOrigin: string | undefined, trustedOrigins?: readonly string[]): string;
export declare function resolveFailoverPair(originalOrigin: string, trustedOrigins: readonly string[]): string[];
