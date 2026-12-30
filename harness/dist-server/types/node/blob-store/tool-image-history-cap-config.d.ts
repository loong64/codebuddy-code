import type { ProductManager } from '../../workspace/product/lib/common/index.js';
import type { ToolImageHistoryCapOptions } from './blob-store-protocol';
/** 后台 productFeaturesConfig 承载键。 */
export declare const TOOL_IMAGE_HISTORY_CAP_CONFIG_KEY = "ToolImageHistoryCap";
/**
 * 进程级显式布尔开关（优先级高于后台云控与本地 settings）：
 * - `'0'` / `'false'`：关闭上下文工具图超限退役；
 * - `'1'` / `'true'`：强制启用（若云控/本地低水位为 0 则回落默认低水位 8）；
 * - 未设置或非法值：沿用原有 `云控 > settings > 8` 逻辑。
 */
export declare const ENV_TOOL_IMAGE_HISTORY_CAP = "CODEBUDDY_TOOL_IMAGE_HISTORY_CAP";
/**
 * 进程级显式布尔开关，控制历史超过 N 轮的图片路径占位及同源/同内容去重：
 * - `'0'` / `'false'`：关闭淘汰与去重，全量保留历史图片（保持历史前缀不变）；
 * - `'1'` / `'true'` / 未设置：默认开启，按 `imageHistoryRetainRounds`（默认 2）执行。
 */
export declare const ENV_IMAGE_HISTORY_EVICTION = "CODEBUDDY_IMAGE_HISTORY_EVICTION";
export interface ToolImageHistoryCapCloudConfig extends ToolImageHistoryCapOptions {
    /** 低水位；0 表示关闭。 */
    low?: number;
}
export interface ImageHistoryEvictionPolicy {
    retainRounds: number;
    disableEviction: boolean;
}
/** 解析明确的布尔环境变量：只认 0/1/true/false（忽略大小写与空白），其余返回 undefined。 */
export declare function parseBooleanEnvFlag(raw: string | undefined): boolean | undefined;
/** 校验后台下发的 productFeaturesConfig.ToolImageHistoryCap；非法字段丢弃。 */
export declare function normalizeToolImageHistoryCapConfig(raw: unknown): ToolImageHistoryCapCloudConfig | undefined;
export declare function readToolImageHistoryCapConfig(productManager?: ProductManager): ToolImageHistoryCapCloudConfig | undefined;
/**
 * 解析上下文工具图退役上限。
 * 优先级：进程级显式开关（`CODEBUDDY_TOOL_IMAGE_HISTORY_CAP`）> 后台云控 `ToolImageHistoryCap` > 本地设置 > 默认 8。
 */
export declare function resolveToolImageHistoryCap(productManager: ProductManager | undefined, settingLow: number | undefined, env?: Readonly<Record<string, string | undefined>>): {
    low: number;
    options: ToolImageHistoryCapOptions;
};
/**
 * 解析历史图片按轮次占位与同源去重策略（拦截器与 CliRunnerModelProvider 共用）。
 * `CODEBUDDY_IMAGE_HISTORY_EVICTION=0|false` 时关闭淘汰与去重，全量还原历史图片。
 */
export declare function resolveImageHistoryEvictionPolicy(settingRetainRounds: number | undefined, env?: Readonly<Record<string, string | undefined>>): ImageHistoryEvictionPolicy;
