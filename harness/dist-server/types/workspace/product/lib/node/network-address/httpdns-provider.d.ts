/**
 * 腾讯云移动解析 HTTPDNS（中国站 API，启动 IP 方式）。
 *
 * 1. `https://{启动IP}/conf?token=` 拉服务 IP（默认启动口 119.29.29.99 / 119.28.28.99）
 * 2. `https://{服务IP}/d?dn=&token=` 解析业务域名
 * 3. 服务 IP 全失败则重新 /conf；仍失败返回空数组，调用方用 LocalDNS
 *
 * 直连 IP，不走全局 fetch / PAC / 代理。HTTPS 按官方 `-k`。
 * 解析结果缓存 300s（60–600s），75% TTL 预刷新；服务 IP 列表按 /conf 的 ttl，
 * 上限 12h，切网清空。
 *
 * `WORKBUDDY_HTTPDNS_BACKEND=doh` 才回退 DNSPod 公共 DoH。
 */
export declare const HTTPDNS_TIMEOUT_MS = 300;
export declare const HTTPDNS_LOOKUP_BUDGET_MS = 600;
export declare const HTTPDNS_CACHE_TTL_MS = 300000;
export declare const HTTPDNS_CACHE_MIN_TTL_MS = 60000;
export declare const HTTPDNS_CACHE_MAX_TTL_MS = 600000;
export declare const HTTPDNS_SERVICE_IP_MAX_TTL_MS: number;
export declare const DEFAULT_DOH_IP = "1.12.12.12";
export declare const DEFAULT_DOH_SERVERNAME = "doh.pub";
export declare const DEFAULT_HTTPDNS_TOKEN = "719980335";
export declare const DEFAULT_ENTERPRISE_IP = "119.29.29.99";
export declare const DEFAULT_ENTERPRISE_PATH = "/d";
export declare const DEFAULT_HTTPDNS_CONF_PATH = "/conf";
export declare const DEFAULT_HTTPDNS_BOOTSTRAP_IPS: readonly ['119.29.29.99', '119.28.28.99'];
export declare const DEFAULT_HTTPDNS_SERVICE_IPS: readonly ['119.29.29.99', '119.28.28.99'];
export type HttpDnsBackend = 'tencent' | 'doh';
export interface HttpDnsRequest {
    protocol: 'http:' | 'https:';
    hostname: string;
    path: string;
    headers: Record<string, string>;
    servername?: string;
    rejectUnauthorized?: boolean;
    timeoutMs: number;
}
export type HttpDnsTransport = (request: HttpDnsRequest) => Promise<string>;
export interface LookupHttpDnsOptions {
    timeoutMs?: number;
    token?: string;
    endpoint?: string;
    bootstrapIps?: readonly string[];
    serviceIps?: readonly string[];
    backend?: HttpDnsBackend;
    transport?: HttpDnsTransport;
    skipCache?: boolean;
    now?: () => number;
}
export interface HttpDnsConfResult {
    ips: string[];
    ttlSec?: number;
}
export declare function defaultHttpDnsTransport(request: HttpDnsRequest): Promise<string>;
export declare function parseDohJsonAnswers(body: string): string[];
export declare function parseEnterpriseHttpDnsBody(body: string): string[];
export declare function parseHttpDnsConfBody(body: string): HttpDnsConfResult;
/**
 * 解析 hostname 的 A 记录。超时或失败返回空数组，调用方继续用 LocalDNS。
 */
export declare function lookupHttpDns(hostname: string, options?: LookupHttpDnsOptions): Promise<string[]>;
export declare function clearHttpDnsAnswerCache(): void;
export declare function resetHttpDnsCacheForTests(): void;
