/**
 * 把候选 IP 钉到 Node Agent 的 lookup 上，URL hostname 保持不变，
 * 以便 SNI / Host / 证书校验仍按原域名进行。禁止 rejectUnauthorized=false。
 */
import http from 'node:http';
import https from 'node:https';
import { type LookupFunction } from 'node:net';
export interface AddressPinRequestConfig {
    proxy?: false | unknown;
    httpAgent?: unknown;
    httpsAgent?: unknown;
}
export declare function setAddressPinCaResolver(resolver?: () => string[] | undefined): void;
export declare function setAddressPinCaResolverForTests(resolver?: () => string[] | undefined): void;
export declare function createPinnedHttpAgent(ip: string): http.Agent;
export declare function createPinnedHttpsAgent(ip: string): https.Agent;
export declare function applyPinnedAddress(config: AddressPinRequestConfig, targetUrl: string, ip: string): void;
export declare function readPinnedLookupAddress(agent: {
    lookup?: LookupFunction;
    options?: {
        lookup?: LookupFunction;
    };
} | undefined): string | undefined;
