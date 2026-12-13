import { Logger } from '@celljs/core';
import { ProductConfiguration, ProductProvider, ProductProviderContext } from './product-protocol.js';
/**
 * 环境变量产品提供者。从插件安装所在环境变量中读取产品配置。
 */
export declare class DefaultProductProvider implements ProductProvider {
    priority: number;
    protected readonly logger: Logger;
    provide(ctx: ProductProviderContext): Promise<ProductConfiguration>;
}
