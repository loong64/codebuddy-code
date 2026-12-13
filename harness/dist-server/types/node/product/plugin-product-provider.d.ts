import { PluginManager } from '../../vendor/cbc-plugins/node/index.js';
import { ProductConfiguration, ProductMerger, ProductProvider } from '../../workspace/product/lib/common/index.js';
import { Logger } from '../../workspace/telemetry/lib/common/index.js';
export declare class PluginsProductProvider implements ProductProvider {
    scope: 'runtime';
    priority: number;
    /** Plugin projection is runtime-only and must never enter Product cache. */
    volatile: boolean;
    protected readonly pluginManager: PluginManager;
    protected readonly productMerger: ProductMerger;
    protected readonly logger: Logger;
    provide(): Promise<ProductConfiguration>;
}
