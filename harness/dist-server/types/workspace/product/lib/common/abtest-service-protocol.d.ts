import { Event } from '@celljs/core';
import { ProductFeature } from './types/index.js';
/**
 * AbTestService —— productFeatures / productFeaturesConfig 的统一灰度查询入口。
 *
 * 数据来源融合：
 *  1. productManager.getCurrentConfiguration() 里的 productFeatures / productFeaturesConfig
 *     （已经叠加了本地 productConfig + /v3/config overlay + experiment overlay 等所有 provider 结果）
 *  2. 本 service 自己维护的磁盘 snapshot（key: `ab_test_snapshot`）——为了在
 *     productManager 首轮 sync 未完成时给出稳定值，避免"忽 true 忽 false"
 *  3. 调用方在 `feature(name, defaults)` 传入的兜底值
 *
 * 请求语义：
 *  - feature(name) 永远是**同步、内存直读、零IO / 零网络**
 *  - 不主动发起 /v3/config 请求；完全复用 productManager.sync() 已有链路
 *  - 变更由订阅 productManager.onDidChange 被动接收
 */
export declare const AbTestService: unique symbol;
/** 单次 `booleanValue()` 调用的结果。 */
export interface AbTestBooleanResult {
    value: boolean;
    source: 'product' | 'snapshot' | 'default';
}
/**
 * 单次 `feature()` 调用的结果。
 * 严格版：`enabled === false` 时 `config` 保证为 undefined，避免调用方误用兜底值。
 */
export interface AbTestFeatureResult<T = unknown> {
    /** 开关是否开启。 */
    enabled: boolean;
    /** 该 feature 的结构化配置；enabled=false 时恒为 undefined。 */
    config: T | undefined;
    /**
     * enabled 字段的来源：
     *  - `product`：命中 productManager.getCurrentConfiguration()
     *  - `snapshot`：命中磁盘 warm-up 的 ab_test_snapshot
     *  - `default`：命中调用方传入的 defaults.enabled
     *  - `none`：三级都未命中，enabled 落到 false
     */
    source: 'product' | 'snapshot' | 'default' | 'none';
}
/** 调用方可选提供的兜底值。 */
export interface AbTestFeatureDefaults<T = unknown> {
    /** 默认enabled；缺省视为 false（保持 kill-switch 语义）。 */
    enabled?: boolean;
    /** 默认 config；enabled=false 时会被强制丢弃。 */
    config?: T;
}
export interface AbTestService {
    /**
     * 读取当前进程内最新的 feature 结果。返回 Promise，内部至多await 一次磁盘 warm-up
     * 完成（首轮通常在 microtask 级别 resolve；之后同一个promise 直接命中，await 无阻塞）。
     *
     * 兜底链（enabled 与 config 各自独立解析，中间有一层kill-switch）：
     *   0. **kill-switch**：任一alias 在 product 或 snapshot 中显式为 false → 立即关闭
     *      （云端仅下发旧 alias 关停信号时不会被本地 product.*.json 基线的新 key=true 吞掉）
     *   1. product：productManager.getCurrentConfiguration() 命中权威 alias
     *   2. snapshot：本 service 磁盘 warm-up 值
     *   3. defaults.enabled / defaults.config
     *   4. 默认 false / undefined
     *
     * 语义承诺：**不发起任何网络请求**、不阻塞事件循环，唯一 IO 是首次磁盘读取
     * （由 `LocalStorage.get` 承担；ProductManager 更新时 snapshot 也异步更新，
     * `feature()` 只 await 一次的 warm-up promise，不 await 后续变更）。
     *
     * @param name    feature 名称，支持 ProductFeature enum 或 string
     * @param defaults 可选兜底值，仅在 product & snapshot 均未命中时生效
     */
    feature<T = unknown>(name: ProductFeature | string, defaults?: AbTestFeatureDefaults<T>): Promise<AbTestFeatureResult<T>>;
    /**
     * 读取允许 true/false 都表达业务值的布尔产品配置。
     *
     * 与 `feature()` 不同，本方法不赋予 false kill-switch 语义，严格按
     * product → snapshot → default 的优先级返回原始布尔值。仅应用于
     * `DefaultModelOptimizationOff` 这类反向配置，不用于普通能力开关。
     */
    booleanValue(name: ProductFeature | string, defaultValue: boolean): Promise<AbTestBooleanResult>;
    /** 配置变更事件。订阅方可据此在下一次 tick 里重新查询。 */
    readonly onDidChange: Event<void>;
}
