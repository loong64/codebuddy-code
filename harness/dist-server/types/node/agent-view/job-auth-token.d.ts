/** Upper bound for an injected personal token (covers JWT/OAuth/IAM tokens without permitting abuse). */
export declare const MAX_JOB_AUTH_TOKEN_LENGTH = 8192;
/**
 * Prefixes for CodeBuddy platform static API keys / opaque tokens routed via `CODEBUDDY_API_KEY`
 * (aligned with `CLIENT_API_KEY_PREFIXES` in `product/remote-config-access.ts`).
 * - `ck_`: Client API Key (requires `X-API-Key` + `Authorization: Bearer` headers)
 * - `pt_`: Phantom/Opaque Token (gateway API key / token recognition)
 */
export declare const STATIC_API_KEY_PREFIXES: readonly ["ck_", "pt_"];
export declare function isStaticApiKeyToken(token: string): boolean;
export type ParseJobAuthTokenResult = {
    ok: true;
    authToken: string | undefined;
} | {
    ok: false;
    message: string;
};
/**
 * Validate and normalize an optional job-level personal `authToken`.
 *
 * Error messages are intentionally fixed and never echo the caller's input.
 */
export declare function parseJobAuthToken(value: unknown): ParseJobAuthTokenResult;
/**
 * Build child-process environment overrides for a job-level personal credential.
 *
 * Routing rules:
 * - Platform static API keys (`ck_...` / `pt_...`): inject `CODEBUDDY_API_KEY` (without
 *   `CODEBUDDY_API_KEY_DISABLED=1`), and `forkBgSession` strips any inherited host
 *   `CODEBUDDY_AUTH_TOKEN` / `CODEBUDDY_API_KEY_DISABLED` so `X-API-Key` + `Authorization: Bearer`
 *   and `/v3/config` all work as expected.
 * - OAuth / JWT Bearer tokens (all other non-empty tokens): inject `CODEBUDDY_AUTH_TOKEN` +
 *   `CODEBUDDY_API_KEY_DISABLED=1`, and `forkBgSession` strips any inherited host
 *   `CODEBUDDY_API_KEY` so host API keys cannot overwrite Authorization / X-API-Key headers.
 *
 * Returns an empty object when omitted so default host authentication remains unchanged.
 */
export declare function buildJobAuthEnv(authToken: string | undefined): Record<string, string>;
