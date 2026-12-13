import { type LookupFunction } from '../utils/network-address-utils';
/** Use the same policy before a request and for the actual socket's DNS lookup. */
export declare function createMediaImageLookup(url: URL, resolve?: LookupFunction): LookupFunction;
/** Download image bytes without forwarding model API credentials to the storage host. */
export declare function downloadMediaImage(url: string, signal?: AbortSignal, maxBytes?: number): Promise<{
    buffer: Buffer;
    contentType: string | undefined;
}>;
/** 边读边计数，超过 maxBytes 立即中止，不先把整个响应体读进内存 */
export declare function readResponseBody(response: Response, maxBytes: number, label?: string): Promise<Buffer>;
