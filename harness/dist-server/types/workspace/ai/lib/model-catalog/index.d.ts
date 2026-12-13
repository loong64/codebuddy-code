import { type ProviderOverlay } from './overlays.js';
import type { ModelCatalogCompat, ThinkingLevelMap } from './types.js';
export type { ModelCatalogCompat, ModelCatalogEntry, ModelThinkingLevel, ThinkingLevel, ThinkingLevelMap } from './types.js';
export { EXTENDED_THINKING_LEVELS, deriveReasoningCapabilities, getSupportedThinkingLevels } from './thinking-levels.js';
export type { DerivedReasoningCapabilities, ThinkingCapableModel } from './thinking-levels.js';
export { MODEL_OVERLAYS, PROVIDER_OVERLAYS } from './overlays.js';
export { findModelOverlay, findProviderOverlayForHost } from './overlays.js';
export type { ModelOverlay, ProviderOverlay } from './overlays.js';
/**
 * Capabilities of the catalog entry picked for a model id, after the local
 * overlays and (when the caller supplies them) the user's own overrides have
 * been layered on. Field semantics are pi's: `compat.*` values are passed
 * through verbatim and only the three request-shaping fields get pi's
 * defaults filled in for `openai-completions` entries (the generated data
 * already carries every non-default value, see
 * docs/tech-design/model-catalog-pi-dev-source.md §4.2 / §5).
 */
export interface ModelCapabilities {
    contextWindow?: number;
    maxTokens?: number;
    maxTokensField?: 'max_tokens' | 'max_completion_tokens';
    thinkingLevelMap?: ThinkingLevelMap;
    reasoning?: boolean;
    /** Input modalities of the catalog entry (pi `input`); undefined for provider-only records. */
    input?: ReadonlyArray<'text' | 'image'>;
    /**
     * Native API for the resolved provider entry, e.g. `openai-completions`
     * or `openai-responses`. Adapters can use this to detect models that are
     * natively responses-API but proxied through chat-completions.
     */
    api?: string;
    /**
     * Effective provider id of the endpoint being called: the caller's explicit
     * provider, else the provider whose host matches the request URL (catalog
     * or local overlay), else the provider of the picked catalog entry.
     */
    provider?: string;
    /** Provider of the catalog entry backing these capabilities; undefined when only a provider overlay matched. */
    catalogProvider?: string;
    /** `baseUrl` of the picked entry; may contain `{placeholders}` for account-scoped gateways. */
    baseUrl?: string;
    /**
     * How to render the thinking/reasoning toggle in the request body for this
     * provider's chat-completions API. Mirrors the upstream `thinkingFormat`
     * compat enum:
     *
     *   - `openai`              (default) top-level `reasoning_effort`
     *   - `openrouter`          nested `reasoning: { effort }`
     *   - `deepseek` / `together` / `zai` / `qwen` / `qwen-chat-template` / …
     *
     * Adapters consume this to translate the SDK-injected top-level
     * `reasoning_effort` into whichever shape the upstream actually accepts.
     */
    thinkingFormat?: string;
    /**
     * Whether the upstream accepts `reasoning_effort` at all. When false,
     * adapters should drop the field entirely (and any nested equivalents).
     */
    supportsReasoningEffort?: boolean;
    /**
     * Whether the provider requires every historical assistant message to
     * carry a `reasoning_content` field once thinking is engaged (DeepSeek V4+).
     */
    requiresReasoningContentOnAssistantMessages?: boolean;
    /**
     * Whether `tool` messages must include a `name` field (some legacy
     * OpenAI-compat APIs reject tool results without it).
     */
    requiresToolResultName?: boolean;
    /** Anthropic-style `cache_control` markers expected by an OpenAI-compatible endpoint. */
    cacheControlFormat?: 'anthropic';
    /** Whether the endpoint accepts an explicit `temperature`; false → drop the field. */
    supportsTemperature?: boolean;
    /** Merged `compat` (catalog ⊕ overlays ⊕ user) for rules that read fields not surfaced above. */
    compat?: Readonly<ModelCatalogCompat>;
}
/** Overrides layered on top of the catalog: local overlays and the user's `models.json`. */
export interface CapabilityOverrides {
    compat?: ModelCatalogCompat;
    /** Replaces the catalog map wholesale when set. */
    thinkingLevelMap?: ThinkingLevelMap;
}
/** Whether a pi `api` value speaks the OpenAI Responses wire protocol. */
export declare function isOpenAIResponsesApi(api: string | undefined): boolean;
/**
 * Parse the hostname (lower-cased) out of a URL string. Returns `undefined`
 * for missing or malformed input. Exported so callers in higher layers can
 * compute the host once and thread it into `resolveModelCapabilities` rather
 * than parsing twice.
 */
export declare function parseHost(url?: string): string | undefined;
/**
 * Provider whose published host matches the request host: local overlays
 * first (they describe hosts the catalog does not know), then an exact catalog
 * host, then the longest catalog host the request host is a sub-domain of.
 */
export declare function resolveProviderForHost(requestHost: string | undefined, providerOverlays?: Readonly<Record<string, ProviderOverlay>>): string | undefined;
/**
 * Layer `overrides` on top of `caps` (pi precedence: later wins per compat
 * field, `thinkingLevelMap` replaces wholesale) and re-derive the
 * request-shaping fields. Returns `undefined` when there is nothing on either
 * side, so a catalog-unknown model with no user overrides keeps behaving as
 * unknown; a catalog-unknown model **with** user `compat` / `thinkingLevelMap`
 * gets a record built from those alone (the #79843 §7.D path).
 */
export declare function applyCapabilityOverrides(caps: ModelCapabilities | undefined, overrides: CapabilityOverrides | undefined): ModelCapabilities | undefined;
export interface ResolveModelCapabilitiesOptions {
    providerOverlays?: Readonly<Record<string, ProviderOverlay>>;
    /** Final request URL; its host disambiguates ids offered by several providers and identifies overlay providers. */
    requestUrl?: string;
    /** Pre-parsed host of `requestUrl`, to avoid parsing twice. */
    requestHost?: string;
    /** Explicit provider id (catalog or overlay); wins over host matching and provider priority. */
    provider?: string;
    /**
     * The model is a user / enterprise endpoint (`custom-local:` / `custom:` /
     * `tags` / `trustLevel`), not a catalog-built-in one. When neither the
     * caller nor the request host confirms the endpoint, an id that merely
     * collides with a catalog entry must not lend that entry's provider-private
     * wire format to the request (see {@link stripUnconfirmedEntryProtocol}).
     */
    customEndpoint?: boolean;
}
/**
 * Resolve capabilities for a model id.
 *
 * Provider resolution, in order: `options.provider`, the provider whose host
 * matches the request URL ({@link resolveProviderForHost}), the family rule
 * for the id when a request host is known ({@link findModelFamilyFallback}),
 * the provider of the picked catalog entry. When the same id has several catalog entries the
 * winner is the one matching that provider, else the request host, else
 * {@link PROVIDER_PRIORITY}. Local overlays (provider, then model) are layered
 * on the entry.
 *
 * Returns `undefined` only when the id is not in the catalog (even after
 * stripping generic namespace prefixes) **and** no
 * provider could be determined — callers then fall back to their own
 * heuristics. A known provider with an unknown id yields a provider-only
 * record (no `api`, so no request-shaping defaults) carrying the provider
 * overlay compat.
 */
export declare function resolveModelCapabilities(modelId: string, options?: ResolveModelCapabilitiesOptions): ModelCapabilities | undefined;
/** Visible for tests — drops the in-process cache so a stub catalog can be loaded. */
export declare function __resetModelCatalogIndexesForTests(): void;
export { getModels } from './models.generated.js';
