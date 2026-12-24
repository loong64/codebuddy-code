/**
 * WeCom AI Bot Media Handler
 *
 * Handles media download for WeCom AI Bot WebSocket messages.
 *
 * WeCom AI Bot message media fields:
 *   - image: { url: string; aeskey?: string }
 *   - voice: { url?: string; aeskey?: string }
 *   - file:  { url: string; aeskey?: string; filename?: string } (official FileContent omits filename; read from Content-Disposition)
 *   - video: { url: string; aeskey?: string }
 *
 * Download flow: validate URL (HTTPS + SSRF allowlist, hop-by-hop on redirects)
 *   -> stream with byte cap -> extract Content-Disposition filename
 *   -> detect image / decrypt AES-256-CBC -> infer extension/name -> save to temp dir
 */
import { type LookupFunction } from '../../../utils/network-address-utils';
export declare const MAX_WECOM_INBOUND_MEDIA_BYTES: number;
export interface DownloadWecomMediaOptions {
    preferredFilename?: string;
    maxBytes?: number;
    /**
     * Allow non-WeCom/internal HTTP(S) URLs strictly when produced by a local WeCom inbound hook
     * (e.g. IDC internal proxy/gateway rewrites). Unmodified URLs must leave this false.
     */
    allowHookUrl?: boolean;
    /** Optional HTTP headers injected by the local WeCom inbound hook (same-origin only). */
    headers?: Record<string, string>;
    /** Test hook for validating cross-origin redirect DNS answers. */
    resolveHost?: LookupFunction;
}
export declare function sanitizeMediaFilename(raw: string | undefined): string | undefined;
export declare function parseContentDispositionFilename(header: string | undefined): string | undefined;
export interface ValidateMediaUrlOptions {
    allowHookUrl?: boolean;
}
export declare function validateMediaUrl(url: string, options?: ValidateMediaUrlOptions): URL;
export declare function readResponseCapped(response: Response, maxBytes: number, limitMessage?: string): Promise<Buffer>;
export declare function sanitizeHttpHeaders(rawHeaders: unknown, fieldName?: string): Record<string, string> | undefined;
/**
 * Download a WeCom AI Bot media file to a local temp file.
 *
 * Strategy:
 *   1. Validate URL against HTTPS + port 443 + WeCom/COS SSRF allowlist (unless allowHookUrl is set by a local hook)
 *   2. For unrewritten URLs, always attach a DNS-pinning undici Agent (`FetchProxy` overrides with `ProxyAgent` if proxied;
 *      direct / fallback / ALL_PROXY / NO_PROXY requests keep the DNS pin)
 *   3. Re-validate every redirect hop and strip hook headers on cross-origin redirects
 *   4. Stream response up to size cap and surface HTTP 200 `{errcode}` envelopes explicitly
 *   5. Decrypt when aeskey is present (unless payload is an unencrypted raster image without an explicit non-image filename)
 *   6. Resolve original filename stem & extension (non-image explicit ext preserved -> image magic -> fallback/sniff)
 */
export declare function downloadWecomBotMedia(url: string, aeskey: string | undefined, extension: string, options?: DownloadWecomMediaOptions): Promise<string>;
