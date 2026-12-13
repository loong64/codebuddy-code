import { Logger } from '@celljs/core';
import { Agent, LanguageModel, ProductConfiguration, ProductProvider, ProductProviderContext } from './product-protocol.js';
/**
 * Agent Model Resolver Provider.
 *
 * Runs after all model sources and agent configs are loaded.
 * For each agent, resolves the complete model list by:
 *   1. Expanding agent.models (ID/name lookup)
 *   2. Auto-appending custom / chat-tagged models
 *
 * The resolved model IDs are written back to agent.models (via SmartMerge),
 * so downstream consumers can read agent.models directly.
 *
 * ModelVariantType values (e.g. 'lite', 'builtin-lite', 'reasoning') in agent.models
 * are preserved as-is — they are resolved at runtime by AgentManager.
 */
export declare class AgentModelResolverProvider implements ProductProvider {
    scope: 'runtime';
    priority: number;
    protected readonly logger: Logger;
    provide(ctx: ProductProviderContext): Promise<ProductConfiguration>;
    /**
     * 日志安全出口（验收用例 011）：logger 故障 / 日志写盘失败（磁盘满、目录只读、
     * transport 异常等）不得中断模型解析主流程——provide() 的返回契约
     * （agents + SmartMerge）必须保住，日志丢失可接受（下轮 re-resolve 会重打）。
     * 注意：仅兜底日志链路；resolveAgentModels 的解析错误属于功能性缺陷，仍应正常抛出。
     */
    private safeLog;
    /**
     * Resolve the complete model list for a single agent.
     * Returns a partial Agent with only `name` and `models` set,
     * suitable for SmartMerge back into the full agent config.
     */
    protected resolveAgentModels(agent: Agent, allModels: LanguageModel[]): Pick<Agent, 'name' | 'description' | 'models'>;
    /**
     * Find a model by ID or name.
     */
    protected findModel(models: LanguageModel[], idOrName: string): LanguageModel | undefined;
}
