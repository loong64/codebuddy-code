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
