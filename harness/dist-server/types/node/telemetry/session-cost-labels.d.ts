/**
 * Display identity of the root conversation in the `/cost` member breakdown.
 *
 * The shipped default main-agent preset is named `cli` (an implementation name
 * the user cannot relate to), so the cost report shows it as `main`. This is a
 * read-side mapping for the cost report only: persisted `providerData.agent`,
 * hook `agent_type` and ACP payloads keep the real run name. Mode presets
 * (`ptc`, `minimal`) and `--agent` names are kept as they are.
 */
export declare const MAIN_SESSION_LABEL = "main";
/** Model bucket for usage with no model attribution (`/cost` and the legacy cost service). */
export declare const UNKNOWN_MODEL_LABEL = "unknown";
export declare function normalizeMainSessionLabel(label: string | undefined): string | undefined;
/**
 * Minimal billing-field whitelist projection shared by disk persistence
 * (`AcpUsagePublisher`) and transcript ledger caching (`SessionCostService`).
 *
 * Keeps every scalar and nested cache-token alias consumed by `UsageUtils`
 * (`getCacheReadTokens` / `getCacheCreationTokens`) and `readReportedTokens`,
 * including DeepSeek/gateway `prompt_cache_hit_tokens` / `prompt_cache_write_tokens`
 * and openai-agents `inputTokensDetails` (array or single object), while stripping
 * large upstream metadata (`model_calls`, debug payloads, etc.).
 */
export declare function projectBillingUsage(raw: Record<string, unknown> | undefined, options?: {
    preserveQuotaModel?: boolean;
}): Record<string, unknown> | undefined;
