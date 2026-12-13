import type { AgentManager, SessionManager } from '../../../vendor/cbc-core/node/index.js';
import type { LanguageModel, ProductManager } from '../../../workspace/product/lib/common/index.js';
import type { CliRuntimeOptions } from '../../cli/cli-runtime-options';
import { type SettingsManager } from '../../settings/settings-protocol';
/**
 * Model lookup for stream-json session config (Issue #145200).
 *
 * The local product catalog can lag the caller's catalog (#127888: an enterprise
 * model list request dropped the endpoint prefix and the models went missing).
 * Callers therefore treat `undefined` (model not in the local catalog) as
 * "unknown" and keep the pre-#145200 behavior instead of rejecting or clearing.
 */
export interface SessionModelConfigDeps {
    readonly sessionManager: Pick<SessionManager, 'sessionSubject' | 'getOverrideModel'> & {
        getPendingModel?(sessionId: string): string | undefined;
    };
    readonly productManager?: Pick<ProductManager, 'waitConfiguration'>;
    readonly agentManager?: Pick<AgentManager, 'getInitializeMetadata'>;
    readonly settingsManager?: Pick<SettingsManager, 'get'>;
    readonly cliRuntimeOptions?: Pick<CliRuntimeOptions, 'get'>;
}
/**
 * Upper bound for waiting on an in-flight product sync when a model has no
 * `contextWindow` metadata yet. The disk cache published at startup can lack it
 * while the cloud config carries it; without waiting, a wake-up replay right
 * after initialize would reject a valid budget.
 */
export declare const CONTEXT_WINDOW_METADATA_WAIT_MS = 2000;
/** The model the given session will use next; mirrors the removed #127888 lookup order. */
export declare function resolveSessionModelId(deps: SessionModelConfigDeps, sessionId: string | undefined): Promise<string | undefined>;
/**
 * Resolve a model config from the product catalog.
 *
 * `contextWindowKnown` tells whether the budgets of the returned model can be
 * trusted: the model carries a `contextWindow` block, or a product sync finished
 * and the model still has none (a genuine single-budget model). When the model
 * has no block yet and `waitForBudgets` is set, wait (bounded) for any in-flight
 * sync so the cached first-level config does not stand in for the cloud config.
 * Callers that only need thinking capabilities pass `waitForBudgets: false` and
 * never wait. A timeout, no wait, or a model missing from the local catalog
 * leaves `contextWindowKnown` false.
 */
export declare function resolveModelConfig(productManager: SessionModelConfigDeps['productManager'], modelId: string | undefined, options: {
    waitForBudgets: boolean;
}): Promise<{
    model?: LanguageModel;
    contextWindowKnown: boolean;
}>;
