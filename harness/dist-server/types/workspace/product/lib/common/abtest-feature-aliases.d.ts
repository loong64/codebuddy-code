import { ProductFeature } from './types/index.js';
/**
 * legacy feature 别名映射。
 *
 * 使用场景：远端 /v3/config 已经切到新 key（如 `Artifact`），但存量客户端 / 存量云配置
 * 还可能只下发旧 key（`ShareLink`）；AbTestService.feature() 内部按此表把 name 展开成
 * 一组候选，依次探测 productFeatures / productFeaturesConfig，命中即返回。
 *
 * **顺序敏感**：数组第一个元素是"权威 key"（现网新key），后续为兼容旧 key。
 * enabled 与 config 各自独立按数组顺序解析：
 *  - 只要权威 key 有明确布尔值就以它为准（含kill-switch=false）；
 *  - 权威 key 完全缺失时才落到旧 key；
 *  - config 同理，但 enabled 一旦落到 false 就整体丢弃 config。
 */
export declare const LEGACY_FEATURE_ALIASES: ReadonlyArray<readonly [ProductFeature | string, ...(ProductFeature | string)[]]>;
/**
 * 返回 name 对应的候选 key 数组（第一个是自己，后面追加已知别名）。
 * 未命中别名表时只返回 [name] 本身。
 */
export declare function resolveFeatureAliases(name: ProductFeature | string): Array<ProductFeature | string>;
