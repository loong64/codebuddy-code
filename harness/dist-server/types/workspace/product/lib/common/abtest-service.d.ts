import { Emitter, Logger } from '@celljs/core';
import { LocalStorage } from '../../../runtime/lib/common/index.js';
import { AbTestBooleanResult, AbTestFeatureDefaults, AbTestFeatureResult, AbTestService } from './abtest-service-protocol.js';
import { ProductConfigurationContext, ProductManager, ProductPrewarmActivationGate } from './product-protocol.js';
import { ProductConfiguration, ProductFeature } from './types/index.js';
interface AbTestSnapshot {
    productFeatures?: Partial<Record<string, boolean>>;
    productFeaturesConfig?: Partial<Record<string, unknown>>;
    updatedAt?: number;
}
export declare class AbTestServiceImpl implements AbTestService {
    protected readonly executionConfiguration?: ProductConfigurationContext;
    protected readonly logger: Logger;
    protected readonly productManager: ProductManager;
    protected readonly localStorage: LocalStorage;
    protected readonly prewarmActivationGate?: ProductPrewarmActivationGate;
    protected readonly onDidChangeEmitter: Emitter<void>;
    readonly onDidChange: import("@celljs/core").Event<void>;
    /** activate 后从磁盘 warm-up + productManager 变更时覆盖的内存镜像。 */
    protected snapshot: AbTestSnapshot;
    /**
     * warm-up 完成信号。
     * - `doInit()` 里发起磁盘读取（`localStorage.get`），把返回的 promise 缓存到这里；
     * - `feature()` 内部 `await` 这个 promise，确保首次调用
     *   拿到的一定是 warm-up 完的snapshot；
     * - promise resolve 之后再 await 是 microtask 级别，没有额外 IO。
     * - standby 期不发起 warm-up，`warmupPromise` 保持 undefined，等 activate 才创建。
     *
     * **不变式**：此 promise 永远 resolve，永远不 reject。`warmupFromDisk()` 内部虽已
     * 有 try/catch，但 `feature()` 是灰度关键路径，被反复 await；若某天磁盘读取或
     * logger 调用绕过内部 catch 抛出，整个业务链路会连环炸——因此 doInit() 保存前
     * 会再挂一层兜底 `.catch(() => {})`，作为最后防线。
     */
    protected warmupPromise: Promise<void> | undefined;
    /** onProductChanged 里的写盘防抖 timer。 */
    private persistTimer;
    protected init(): void;
    /**
     * 真正的初始化：
     *  1. 发起异步磁盘 warm-up（不await），把 promise 存到 `warmupPromise`；
     *  2. 订阅 productManager.onDidChange，把首次 sync 完成后的configuration 也合入 snapshot；
     *  3. 若此刻 productManager 已经 ready（loadFromCache 场景），一次性合入 snapshot。
     * 全程无同步 IO；activate 后（或非prewarm 冷启动）调用。
     */
    protected doInit(): void;
    /**
     * 异步读盘 warm-up。不抛错——磁盘缺失/损坏都以"无 snapshot"降级，等下一次
     * onProductChanged 覆盖。**注意**：即便 productManager 已经通过 onProductChanged
     * 更新过 snapshot，磁盘 warm-up 也**不会**覆盖后者——applyConfigurationToSnapshot
     * 在 onProductChanged 里发生的时机可能早于 warm-up resolve，所以这里只在
     * `this.snapshot.updatedAt` 未设置（=从未被 configuration 更新过）时才写入。
     */
    protected warmupFromDisk(): Promise<void>;
    feature<T = unknown>(name: ProductFeature | string, defaults?: AbTestFeatureDefaults<T>): Promise<AbTestFeatureResult<T>>;
    booleanValue(name: ProductFeature | string, defaultValue: boolean): Promise<AbTestBooleanResult>;
    protected resolveBooleanValue(product: ProductConfiguration | undefined, name: ProductFeature | string, defaultValue: boolean, useSnapshot?: boolean): AbTestBooleanResult;
    /**
     * 按 plan 中的兜底链解析 enabled 与 config：
     *   enabled 判定：
     *     Step 1 (kill-switch)：若任意 alias 在 product 或 snapshot 中显式为 false → 立即关闭
     *     Step 2 (权威优先)：按 alias 顺序找第一个明确布尔 → 用它(product > snapshot)
     *     Step 3 (defaults)：仍无→ defaults.enabled
     *     Step 4：默认 false
     *   config 判定（enabled=true 时才做）：
     *     product → snapshot → defaults.config → undefined
     * 严格版：enabled=false 时 config 强制为undefined。
     *
     * kill-switch 优先于权威 key 是刻意设计：
     * 云端云配置按 key 深合并，`Artifact=true` 若在本地 product.*.json 基线里预置，
     * 云端仅下发旧alias 的关停信号 `ShareLink=false` 时不能被本地基线静默吞掉；
     * 该 service 对外能力是"任意 alias 有 false 就关"，保证 kill-switch 在 alias
     * 更名迁移过程中一直有效。
     *
     */
    protected resolveFeature<T>(product: ProductConfiguration | undefined, name: ProductFeature | string, defaults?: AbTestFeatureDefaults<T>, useSnapshot?: boolean): AbTestFeatureResult<T>;
    /**
     * productManager 发布新configuration 时被调：
     *  1. 把最新 productFeatures / productFeaturesConfig 合入 snapshot（覆盖式）
     *  2. 200ms 防抖后异步写盘
     *  3. 触发本service 的 onDidChange 供上层订阅
     */
    protected onProductChanged(): void;
    /** 把最新一份 configuration 里的两块字段合入 snapshot（当次调用后 snapshot 与 configuration 语义一致）。 */
    protected applyConfigurationToSnapshot(config: ProductConfiguration): void;
    /** fire-and-forget 写盘，防抖 200 ms 合并连续多次 onDidChange。 */
    protected schedulePersist(): void;
    protected persistNow(): void;
}
export {};
