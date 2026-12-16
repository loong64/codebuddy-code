import { type LanguageModel } from '../types/language-model.js';
/** The model config fields the custom-model predicates read. */
export interface CustomModelConfigMarkers {
    readonly trustLevel?: string;
    readonly tags?: ReadonlyArray<string>;
}
export interface ConfiguredCustomModelContext {
    modelId: string;
    modelConfig?: CustomModelConfigMarkers;
    /** Explicit host classification; avoids leaking host-only model prefixes into the wire body. */
    isCustomModel?: boolean;
}
export interface CustomModelRequestContext extends ConfiguredCustomModelContext {
    /** Original request model id, which keeps the `custom-local:` prefix stripped from `modelId`. */
    requestModelId?: string;
}
export declare function isConfiguredCustomModelContext(context: ConfiguredCustomModelContext): boolean;
export declare function isCustomModelRequestContext(context: CustomModelRequestContext): boolean;
/**
 * agent-cli's per-request custom-model classification (internal headers,
 * private-data policy, tool stripping, telemetry). Unlike the context
 * predicates above it also counts server-hosted `custom:` enterprise models;
 * the two definitions differ on purpose and must not be merged.
 */
export declare function isCustomModelRequest(modelId?: string, modelConfig?: CustomModelConfigMarkers & {
    readonly id?: string;
}): boolean;
/**
 * Whether a model belongs to the user or their enterprise rather than the
 * product catalog: enterprise models, models added through models.json, and
 * `custom:` / `custom-local:` ids. Scene variants such as `lite` resolve to
 * the main model itself for these models instead of a catalog default.
 * Unlike the request predicates above it counts enterprise models and ignores
 * `trustLevel`; keep the definitions separate.
 */
export declare function isCustomOrExternalModel(model: Pick<LanguageModel, 'id' | 'modelType' | 'tags'>): boolean;
export type LocalCustomModelLike = Pick<LanguageModel, 'id' | 'modelType' | 'tags' | 'url' | 'apiKey' | 'trustLevel'>;
/**
 * Whether `model` is a user-configured local/external custom model (e.g. `custom-local:*`
 * or a `models.json` entry marked as custom with its own URL or API key)
 * rather than a platform or enterprise gateway model.
 *
 * Server-hosted `custom:` models and `modelType === 'enterprise'` still route through
 * the product gateway and are intentionally excluded so local custom sessions cannot
 * cross back into gateway-billed models.
 */
export declare function isLocalCustomModel(model: LocalCustomModelLike | undefined): boolean;
/**
 * Whether `candidate` may be selected for a subagent, variant, skill, or command
 * running inside a session whose primary model is `primary`.
 *
 * When the session runs on a local custom model, only another local custom model is
 * compatible — preventing tool inputs, frontmatter declarations, or saved settings
 * from routing subagent traffic to official billing gateways.
 */
export declare function isModelCompatibleWithSessionPrimary(primary: LocalCustomModelLike | undefined, candidate: LocalCustomModelLike | undefined): boolean;
/**
 * Extract the trailing bare model segment from a local custom model ID
 * (e.g. `custom-local:vendor/kimi-k3-pro` -> `kimi-k3-pro`,
 * `custom-local:kimi-k3-pro` -> `kimi-k3-pro`).
 */
export declare function extractLocalCustomTrailingModelName(modelId: string | undefined): string | undefined;
export declare function matchesLocalCustomTrailingName(primary: LocalCustomModelLike | undefined, requested: string): boolean;
/** Prefer a local catalog entry for names also used by a gateway model. */
export declare function findLocalCustomModelByIdOrName(models: ReadonlyMap<string, LanguageModel>, requested: string, primary?: LanguageModel): LanguageModel | undefined;
