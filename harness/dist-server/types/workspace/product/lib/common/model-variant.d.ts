import type { LanguageModel, ModelVariantType } from './types/index.js';
export type ModelVariantSource = 'env-variant' | 'settings-project' | 'settings-user' | 'related-models' | 'inherit';
export interface ModelVariantInput {
    readonly models: readonly LanguageModel[];
    readonly primaryModelId: string;
    readonly variant: ModelVariantType;
    readonly envModelId?: string;
    readonly settingsModelId?: string;
    readonly settingsSource?: 'settings-project' | 'settings-user';
    readonly defaultRelatedModelId?: string;
    readonly isolateExplicitOverrides?: boolean;
}
export interface ModelVariantResolution {
    readonly model: LanguageModel;
    readonly modelId: string;
    readonly runtimeModelId: string;
    readonly source: ModelVariantSource;
}
export declare function findModelByIdNameOrAlias(models: readonly LanguageModel[], value: string): LanguageModel | undefined;
/** Shared CLI/Host variant precedence. Explicit overrides retain unknown IDs for gateway validation. */
export declare function resolveModelVariant(input: ModelVariantInput): ModelVariantResolution;
