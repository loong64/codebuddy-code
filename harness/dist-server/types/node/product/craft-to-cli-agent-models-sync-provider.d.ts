import { Logger } from '@celljs/core';
import { type ProductConfiguration, ProductProvider, type ProductProviderContext } from '../../workspace/product/lib/common/index.js';
/**
 * 将 craft agent 的模型列表同步到 cli agent。
 *
 * 背景：WorkBuddy Desktop 的 product 配置中，默认 agent 是 craft，
 * 而 agent-cli 使用的默认 agent 是 cli。云端配置通常只给 craft 配置模型列表，
 * cli agent 可能缺少这些模型。此 provider 在 AgentModelResolver 之后运行，
 * 检测到 craft agent 存在时，将其 models 合并到 cli agent 中（去重）。
 */
export declare class CraftToCliAgentModelsSyncProvider implements ProductProvider {
    scope: 'runtime';
    priority: number;
    protected readonly logger: Logger;
    provide(ctx: ProductProviderContext): Promise<ProductConfiguration>;
}
