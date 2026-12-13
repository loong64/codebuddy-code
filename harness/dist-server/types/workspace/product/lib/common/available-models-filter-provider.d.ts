import { Logger } from '@celljs/core';
import { ProductConfiguration, ProductProvider, ProductProviderContext } from './product-protocol.js';
/**
 * AvailableModels 过滤产品提供者。
 * 在所有配置加载完成后，根据 availableModels 配置过滤模型列表。
 * 使用最低优先级确保在最后处理。
 */
export declare class AvailableModelsFilterProvider implements ProductProvider {
    scope: 'runtime';
    priority: number;
    protected readonly logger: Logger;
    provide(ctx: ProductProviderContext): Promise<ProductConfiguration>;
}
