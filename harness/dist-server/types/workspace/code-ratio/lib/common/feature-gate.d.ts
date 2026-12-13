import { ProductConfiguration, ProductManager } from '../../../product/lib/common/index.js';
/**
 * 基于已有的 ProductConfiguration 判断入库率能力是否启用（同步）。
 *
 * 适合已经持有 configuration 的调用方，例如业务入口已经走过
 * `productManager.waitConfiguration()` 或拿到 `getCurrentConfiguration()`。
 */
export declare function isCodeAdoptionRateEnabledFromConfig(configuration: ProductConfiguration | undefined): boolean;
/**
 * 从 ProductManager 获取当前瞬时配置（同步），判断入库率能力是否启用。
 *
 * 如果 ProductManager 尚未加载完成，`getCurrentConfiguration()` 可能返回 undefined，
 * 此时视为"未启用"，避免在配置就绪前误采集。
 */
export declare function isCodeAdoptionRateEnabled(productManager: ProductManager): boolean;
/**
 * 异步等待 ProductManager 完成最终配置后，判断入库率能力是否启用。
 *
 * 适合在端侧初始化链路中使用，确保拿到最终生效配置后再决定是否启用采集。
 *
 * 注意：`productManager.waitConfiguration()` 的实现只要 BehaviorSubject 推出
 * 一个 truthy 值就 resolve，但在 cold start 早期会先推出 cache 占位配置（往往
 * 没有 productFeatures），导致这里拿到的可能是中间态，判断为 false。如果你的
 * 调用方是"一次性挂订阅"（例如 GitCommitWatcher 这种 mount 后不再重试），请
 * 改用 {@link waitCodeAdoptionRateEnabledStrict}。
 */
export declare function waitCodeAdoptionRateEnabled(productManager: ProductManager): Promise<boolean>;
/**
 * 严格等待 ProductManager 推出"真实可用"的配置后再判断入库率能力是否启用。
 *
 * 与 {@link waitCodeAdoptionRateEnabled} 的差异：
 *   - 直接订阅 `productManager.configuration` BehaviorSubject；
 *   - 跳过 cache 占位 / 没有 `productFeatures` 字段的中间态，只在第一次拿到
 *     `productFeatures` 时才 resolve；
 *   - 带超时兜底（默认 30s），超时返回 false（视为未启用），避免一次性
 *     mount 链路无限挂起。
 *
 * 适用场景：**一次性挂订阅**的初始化路径，例如：
 *   - `GitCommitWatcher.mountWhenReady()`：cold start 期间 waitConfiguration
 *     可能拿到只含 endpoint 的 cache 占位，feature gate 判断为 false 后
 *     `return`，后续即使配置加载完整也不会重试，git commit 永远不上报。
 *   - 其它 lifecycle activate 一次定型的订阅器。
 *
 * 对于 **可重入** 的判断点（例如每次 `recordAIChange` / `observeCommit` 调用
 * 前都查一次开关），用同步的 {@link isCodeAdoptionRateEnabled} 即可，不需要
 * 走这条路径。
 *
 * 实现细节：手写 subscribe + Promise + setTimeout，避免依赖 rxjs ≥7 才有
 * 的 `firstValueFrom`/`timeout` 操作符（cell 容器内置的 rxjs 版本可能更老）。
 */
export declare function waitCodeAdoptionRateEnabledStrict(productManager: ProductManager, timeoutMs?: number): Promise<boolean>;
/**
 * 等到 `productManager.configuration` 推出第一个"含 productFeatures"的非空值。
 *
 * 失败（超时）时 reject，调用方按"未启用"处理。导出以便上层在拿不到入库率
 * 开关时也能拿到完整配置做其它判断；普通调用方优先用
 * {@link waitCodeAdoptionRateEnabledStrict}。
 */
export declare function waitForRealConfiguration(productManager: ProductManager, timeoutMs?: number): Promise<ProductConfiguration>;
