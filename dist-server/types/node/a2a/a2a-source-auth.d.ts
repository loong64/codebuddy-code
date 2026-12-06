/** 进程级发现源 {@link ENV_REMOTE_AGENTS_URL} 的凭据，和它由同一宿主一并下发。 */
export declare const ENV_REMOTE_AGENTS_TOKEN = "CODEBUDDY_REMOTE_AGENTS_TOKEN";
/** 写入会话发现源的凭据：空串清除。 */
export declare function setA2aSourceToken(sourceUrl: string, token: string): void;
/** 打 `target` 要带的凭据；target 不在任何发现源的 origin 上时为 undefined。 */
export declare function resolveA2aSourceToken(target: string): string | undefined;
/** 给发往发现源 origin 的请求补上 `Authorization: Bearer`；未传 `fetchImpl` 时调用时才取全局 fetch。 */
export declare function withA2aSourceAuth(fetchImpl?: typeof fetch): typeof fetch;
/** Exported for focused unit tests only. */
export declare function __resetA2aSourceTokensForTest(): void;
