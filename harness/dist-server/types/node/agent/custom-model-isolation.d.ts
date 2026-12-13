import { type LanguageModel } from '../../workspace/product/lib/common/index.js';
export type LocalCustomModelLike = Pick<LanguageModel, 'id' | 'modelType' | 'tags' | 'url' | 'trustLevel'>;
/**
 * Whether `model` is a user-configured local/external custom model (e.g. `custom-local:*`
 * or a `models.json` entry with `tags: ['custom']` / `trustLevel: 'custom'` + `url`)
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
