import { ProductMerger, ProductMergeStrategy } from './product-protocol.js';
import { ProductConfiguration } from './types/index.js';
export declare class DefaultProductMerger implements ProductMerger {
    protected readonly productMergeStrategies: ProductMergeStrategy[];
    merge(...products: ProductConfiguration[]): Promise<ProductConfiguration>;
}
