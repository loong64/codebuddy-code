import { Logger } from '@celljs/core';
import { LanguageModel, ProductConfiguration, ProductManager, ProductProvider, ProductProviderContext } from '../../../product/lib/common/index.js';
import { EnterpriseCustomModelPolicyService } from './enterprise-custom-model-policy-types.js';
/**
 * 「企业成员个人自定义模型」过滤 provider。
 *
 * 优先级介于 CustomModelsProductProvider（`ENV + 1000`，注入本地模型）之后、
 * AvailableModelsFilterProvider（`DEFAULT + 10000`，按白名单收敛）之前，
 * 在策略不允许时把所有由 `models.json` 引入的本地自定义模型从 `ctx.current.models` 中剔除。
 *
 * 识别条件（双重匹配，避免误伤 OVERRIDE_MODE 替换内置模型的场景）：
 *   - `tags` 包含 `'custom'`（即 `MODEL_TAG_CUSTOM`）
 *   - 且 `id` 以 `CUSTOM_LOCAL_MODEL_PREFIX`（`'custom-local:'`）开头
 *
 * 不影响：
 *   - 内置模型；
 *   - 企业管理员通过 `/console/enterprises/{eid}/config/models` 下发的模型（不带 'custom' tag）；
 *   - 用户在 `models.json` 中通过 `url` 字段覆盖的同 id 内置模型（OVERRIDE_MODE，id 不带前缀）。
 */
export declare class EnterpriseCustomModelPolicyFilterProvider implements ProductProvider {
    /**
     * 介于 `ProductProviderPriority.ENV + 1000`（CustomModelsProductProvider）与
     * `ProductProviderPriority.DEFAULT + 10000`（AvailableModelsFilterProvider）之间，
     * 确保在自定义模型注入后、白名单过滤前执行。
     */
    priority: number;
    protected readonly policyService: EnterpriseCustomModelPolicyService;
    protected readonly productManager: ProductManager;
    protected readonly logger: Logger;
    /** 是否已注册过 onChanged 监听器（首次 provide 时懒注册，避免 constructor 期循环依赖）。 */
    protected listenerRegistered: boolean;
    /** 上一次 provide() 时观察到的 allowed 值，用于翻转检测（仅记录，sync 由 service 触发）。 */
    protected lastAllowed?: boolean;
    provide(ctx: ProductProviderContext): Promise<ProductConfiguration>;
    /**
     * 识别"由 models.json 引入的本地自定义模型"。
     * 双条件匹配：tags 含 'custom' AND id 带 'custom-local:' 前缀。
     * 这样可以避免误伤：
     *   - 企业管理员下发的 enterprise 模型（无 'custom' tag）；
     *   - OVERRIDE_MODE 替换内置模型的项（id 不带 'custom-local:' 前缀）。
     */
    protected isLocalCustomModel(model: LanguageModel): boolean;
    protected ensureListenerRegistered(): void;
    protected reportFilterApplied(removedCount: number): void;
}
