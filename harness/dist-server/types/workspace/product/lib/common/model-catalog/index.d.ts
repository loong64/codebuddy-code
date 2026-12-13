import { type ModelCapabilities, type ResolveModelCapabilitiesOptions } from '../../../../ai/lib/model-catalog/index.js';
export { __resetModelCatalogIndexesForTests, applyCapabilityOverrides, EXTENDED_THINKING_LEVELS, deriveReasoningCapabilities, getSupportedThinkingLevels, isOpenAIResponsesApi, parseHost, } from '../../../../ai/lib/model-catalog/index.js';
export type { CapabilityOverrides, DerivedReasoningCapabilities, ModelCapabilities, ModelCatalogCompat, ModelCatalogEntry, ModelThinkingLevel, ResolveModelCapabilitiesOptions, ThinkingCapableModel, ThinkingLevel, ThinkingLevelMap, } from '../../../../ai/lib/model-catalog/index.js';
export { MODEL_OVERLAYS, PROVIDER_OVERLAYS } from './overlays.js';
export type { ModelOverlay, ProviderOverlay } from './overlays.js';
export declare function resolveProviderForHost(requestHost: string | undefined): string | undefined;
export declare function resolveModelCapabilities(modelId: string, options?: ResolveModelCapabilitiesOptions): ModelCapabilities | undefined;
/**
 * Fields on a LanguageModel-shaped object that the catalog can fill in. Only
 * fields **missing** on the input are populated — user-configured values are
 * never overwritten. The model's own `provider` and `url` steer entry
 * selection the same way a request would.
 *
 * Maps:
 *   contextWindow                → maxInputTokens
 *   reasoning                    → supportsReasoning
 *   input                        → supportsImages (`input.includes('image')`, pi's vision gate)
 *   thinkingLevelMap             → thinkingLevelMap (pass-through)
 *   thinkingLevelMap (derived)   → reasoning.supportedEfforts, reasoning.canDisableThinking
 *
 * The derived reasoning fields follow pi's `getSupportedThinkingLevels`: levels
 * mapped to `null` are hidden, `xhigh` / `max` need an explicit mapping, and
 * `canDisableThinking` is only ever forced to `false` (when `off` is `null`);
 * the user's own `thinkingLevelMap` / `supportsReasoning` take precedence over
 * the catalog's when deriving.
 *
 * Catalog `maxTokens` describes the model's maximum output capability. It is
 * not a safe per-request default for custom endpoints because providers may
 * require input tokens plus requested output tokens to fit the context window.
 */
export declare function enrichLanguageModelFromCatalog<M extends {
    id: string;
    [k: string]: unknown;
}>(model: M): M;
