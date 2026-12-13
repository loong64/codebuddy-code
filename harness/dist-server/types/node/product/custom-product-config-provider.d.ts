import type { ProductConfiguration, ProductProviderContext } from '../../workspace/product/lib/common/index.js';
import { ProductProvider } from '../../workspace/product/lib/common/index.js';
export declare class CustomProductConfigProvider implements ProductProvider {
    priority: number;
    provide(ctx: ProductProviderContext): Promise<ProductConfiguration>;
}
