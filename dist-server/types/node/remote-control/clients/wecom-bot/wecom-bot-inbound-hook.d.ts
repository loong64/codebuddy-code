/**
 * WeCom AI Bot Inbound Raw-Message Hook Runner
 *
 * Allows operators (e.g. IDC deployments without direct internet egress) and host SDK
 * callers to inspect or rewrite raw `aibot_msg_callback` payloads BEFORE media URLs
 * enter extraction and `downloadWecomBotMedia()`.
 *
 * Supported transports (via env `CODEBUDDY_WECOM_INBOUND_HOOK[_INSTANCE]`,
 * `instances.json` / `global.json`, or `WecomBotConnectionOptions.inboundHook`):
 *   1. Programmatic JS callback function
 *   2. Shell command (`command`) receiving JSON context on stdin and writing JSON on stdout
 *   3. HTTP endpoint (`http`) receiving JSON POST body and returning JSON response
 *   4. Local JS/ESM/CJS module (`module`) exporting a hook handler function
 *
 * Failure policy: ALWAYS fail-closed. Hook execution errors, timeouts, non-2xx HTTP
 * status codes, non-zero exit codes, or invalid JSON responses reject cleanly so
 * unrewritten external URLs are never fetched blindly.
 */
import { type WecomBotInboundHook, type WecomBotInboundHookContext, type WecomBotInboundHookFn, type WecomBotInboundHookSpec, type WecomBotMsgCallback } from './wecom-bot-types';
export declare const DEFAULT_WECOM_INBOUND_HOOK_TIMEOUT_MS = 10000;
export interface WecomMediaRequestOverride {
    allowHookUrl: boolean;
    headers?: Record<string, string>;
}
export interface ExecutedWecomInboundHook {
    body: WecomBotMsgCallback['body'];
    mediaOverrides: WeakMap<object, WecomMediaRequestOverride>;
}
export interface ResolveWecomInboundHookOptions {
    instanceId?: string;
    programmaticHook?: WecomBotInboundHook;
    instanceHook?: unknown;
    globalHook?: unknown;
}
export interface WecomInboundHookLogger {
    info?: (msg: string) => void;
    warn?: (msg: string) => void;
}
/**
 * Parse a programmatic callback, spec object, JSON string, or shorthand env string into a
 * normalized runnable hook. Empty strings / undefined return undefined; malformed specs throw.
 */
export declare function parseWecomInboundHookSpec(raw: unknown): WecomBotInboundHookFn | WecomBotInboundHookSpec | undefined;
/**
 * Non-throwing check used on synchronous frame receipt to decide whether the caller
 * must await `mediaJob` even for text-looking callbacks. Malformed configs still return
 * true so validation errors fail closed inside the async turn pipeline.
 */
export declare function hasConfiguredWecomInboundHook(options?: ResolveWecomInboundHookOptions): boolean;
/**
 * Resolve the effective hook by precedence:
 *   programmatic > instance env > instances.json > global env > global.json
 */
export declare function resolveWecomInboundHook(options?: ResolveWecomInboundHookOptions): WecomBotInboundHookFn | WecomBotInboundHookSpec | undefined;
/**
 * Execute the configured inbound hook on the raw `aibot_msg_callback` body and compute
 * tamper-proof per-media-slot overrides (cannot be forged via inbound JSON properties).
 */
export declare function executeWecomInboundHook(hook: WecomBotInboundHookFn | WecomBotInboundHookSpec, context: WecomBotInboundHookContext, logger?: WecomInboundHookLogger): Promise<ExecutedWecomInboundHook>;
