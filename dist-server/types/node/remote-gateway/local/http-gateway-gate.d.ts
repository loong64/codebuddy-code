/**
 * Process-level env gate controlling whether the embedded HTTP Gateway & ACP HTTP
 * endpoints are exposed.
 *
 * Security (Black-R-232): every CBC process boots CellJS's loopback HTTP server on a
 * kernel-assigned port for internal `/internal/*` dispatch. Leaving external REST
 * (`/api/v1/*`), Web UI, and `/api/v1/acp` endpoints open when `sandbox-proxy`
 * runs CBC in a cloud sandbox allows unauthenticated access if the loopback port is
 * forwarded. Setting `CODEBUDDY_ENABLE_HTTP_GATEWAY=0` (or `false` / `no` / `off`)
 * closes the external surface (404) while keeping `/internal/*` and OAuth callbacks
 * reachable (protected by ephemeral in-memory auth unless `CODEBUDDY_GATEWAY_AUTH=none`).
 */
export declare const ENV_ENABLE_HTTP_GATEWAY = "CODEBUDDY_ENABLE_HTTP_GATEWAY";
/**
 * Reset the startup latch for unit tests.
 */
export declare function resetHttpGatewayStartupGateForTest(env?: NodeJS.ProcessEnv): void;
/**
 * Whether `CODEBUDDY_ENABLE_HTTP_GATEWAY` explicitly disables the HTTP Gateway
 * (`0` / `false` / `no` / `off`).
 *
 * When inspecting the live process environment (default `env` omitted), this
 * remains `true` if the process was launched with the gateway disabled.
 */
export declare function isHttpGatewayDisabled(env?: NodeJS.ProcessEnv): boolean;
/**
 * Whether the embedded HTTP Gateway, ACP HTTP, and WebSocket surfaces are enabled.
 * Defaults to `true` unless explicitly disabled via `CODEBUDDY_ENABLE_HTTP_GATEWAY=0`.
 */
export declare function isHttpGatewayEnabled(env?: NodeJS.ProcessEnv): boolean;
/**
 * Paths required for in-process CLI loopback dispatch and local OAuth/hook
 * callbacks even when the external HTTP Gateway surface is disabled.
 */
export declare function isInternalLoopbackPath(url: string): boolean;
