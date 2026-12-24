import type { ProductManager } from '../../workspace/product/lib/common/index.js';
import type { ToolImageHistoryCapOptions } from './blob-store-protocol';
/** 后台 productFeaturesConfig 承载键。 */
export declare const TOOL_IMAGE_HISTORY_CAP_CONFIG_KEY = "ToolImageHistoryCap";
export interface ToolImageHistoryCapCloudConfig extends ToolImageHistoryCapOptions {
    /** 低水位；0 表示关闭。 */
    low?: number;
}
/** 校验后台下发的 productFeaturesConfig.ToolImageHistoryCap；非法字段丢弃。 */
export declare function normalizeToolImageHistoryCapConfig(raw: unknown): ToolImageHistoryCapCloudConfig | undefined;
export declare function readToolImageHistoryCapConfig(productManager?: ProductManager): ToolImageHistoryCapCloudConfig | undefined;
/** 本地设置仅决定低水位缺省值；后台 productFeaturesConfig.ToolImageHistoryCap 在线覆盖其它字段与低水位。 */
export declare function resolveToolImageHistoryCap(productManager: ProductManager | undefined, settingLow: number | undefined): {
    low: number;
    options: ToolImageHistoryCapOptions;
};
