/**
 * §4.7 地址层：并行取候选 IP，按「请求是否成功」的顺序交给发送方逐个验证。
 *
 * 本模块只负责收集 / 排序 / 记住结果，不发业务请求。
 */
import type { FallbackAddressConfig } from './types.js';
export type UserProxyMode = 'none' | 'system' | 'manual';
export type AddressSkipReason = 'untrusted_host';
export interface AddressResolutionLookups {
    lookupLocal(hostname: string): Promise<string[]>;
    lookupHttp(hostname: string): Promise<string[]>;
    now(): number;
}
export interface CollectAddressInput {
    hostname: string;
    httpDns: 'disabled' | 'shadow' | 'active';
    fallback: FallbackAddressConfig;
    trustedHostnames: readonly string[];
    /** 有则按备站 hostname 决定是否挂兜底 IP；入口 / 主站池子不带 Anycast。 */
    trustedOrigins?: readonly string[];
    requestIsDirect: boolean;
}
export interface AddressCandidatePool {
    candidates: string[];
    local: string[];
    httpdns: string[];
    fallback: string[];
    skipped: boolean;
    skipReason?: AddressSkipReason;
}
export type AddressPinSource = 'local' | 'httpdns' | 'local+httpdns' | 'fallback' | 'unknown';
/**
 * HTTP 容灾第三步（IP 直连）和 DNS 容灾（LocalDNS 解析失败）共用：
 * 先钉 HTTPDNS；这些 IP 连不上或列表为空，再钉兜底。不钉 LocalDNS。
 */
export declare function selectDirectConnectCandidates(hostname: string, pool: Pick<AddressCandidatePool, 'httpdns' | 'fallback'>, now?: number): string[];
export declare function describeAddressPinSource(ip: string | undefined, pool: Pick<AddressCandidatePool, 'local' | 'httpdns' | 'fallback'>): AddressPinSource;
export declare function setUserProxyMode(mode: UserProxyMode): void;
export declare function getUserProxyMode(): UserProxyMode;
export declare function shouldSkipOriginFailover(): boolean;
export declare function shouldSkipAddressLayer(_requestIsDirect: boolean): {
    skip: boolean;
    reason?: AddressSkipReason;
};
export declare function orderAddressCandidates(hostname: string, addresses: readonly string[], now: number): string[];
export declare function rememberAddressSuccess(hostname: string, ip: string): void;
export declare function rememberAddressFailure(hostname: string, ip: string, now?: number): void;
export declare function isTencentCosObjectHost(hostname: string): boolean;
/**
 * 兜底 Anycast 只挂备站。主站 / 入口 LocalDNS + HTTP-DNS 耗尽后切备站，
 * 再走备站 LocalDNS → HTTP-DNS → 兜底 IP。
 */
export declare function shouldAttachFallbackIp(input: Pick<CollectAddressInput, 'hostname' | 'trustedHostnames' | 'trustedOrigins'>): boolean;
export declare function collectAddressCandidates(input: CollectAddressInput): Promise<AddressCandidatePool>;
export declare function setAddressResolutionLookupsForTests(next?: Partial<AddressResolutionLookups>): void;
export declare function resetAddressResolutionForTests(): void;
