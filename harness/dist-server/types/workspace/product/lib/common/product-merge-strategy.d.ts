import { ProductMergeStrategy } from './product-protocol.js';
import { ProductConfiguration } from './types/index.js';
/**
 * 本次 merge 需要走"整体替换 / 锁定"的顶层字段集合与来源。
 *
 * - `target` 侧：本次 provider 输出显式声明整体替换，本次 merge 应用 target 值取代 source。
 * - `source` 侧：上游 provider 已声明过整体替换（跨 provider 粘性），target 提供该字段
 *   不应通过递归合并回落回官方值。典型：CustomProductConfigProvider(7000) 声明
 *   `REPLACE_PATHS=['updates','builtInMarketplaces']` 之后，Cloud provider(10000) 输出的
 *   `updates: { checkVersion: {...} }` 应被丢弃，防止官方 URL 污染定制配置
 *   。
 * - 粘性通过每一轮 merge 结束时的 `applyStickyReplacePaths` 把并集写回结果实现。
 *   hint 的生命周期由 ProductManagerImpl 控制（进入 ENV=20000 前失效），
 *   不会保留在最终 configuration 与缓存中。
 */
interface ReplacePathsHint {
    /** target 侧声明：target 值整体替换 source 值 */
    fromTarget: Set<string>;
    /** source 侧声明（粘性）：source 值锁定，忽略 target 对该字段的贡献 */
    fromSource: Set<string>;
}
export declare class OverrideProductMergeStrategy implements ProductMergeStrategy {
    merge(source: ProductConfiguration, target: ProductConfiguration): Promise<ProductConfiguration>;
    support(target: ProductConfiguration): Promise<boolean>;
}
export declare class MergeProductMergeStrategy implements ProductMergeStrategy {
    merge(source: ProductConfiguration, target: ProductConfiguration): Promise<ProductConfiguration>;
    protected mergeArray(source: any[], target: any[]): any[];
    /**
     * 递归合并方法
     * @param source 目标对象
     * @param target 源对象
     * @param replacePaths **仅根层**生效的整体替换字段声明，由入口 `merge()` 解析
     *     source/target 两侧的 `__replacePaths`。递归进入子层时不再向下传递
     *     （即嵌套字段不受该 hint 影响）。
     *     - `fromTarget`：本次 target 声明整体替换 → target 值取代 source；
     *     - `fromSource`：上游已声明整体替换（粘性）→ source 值锁定，忽略 target 对该字段的贡献。
     */
    protected doMerge(source: any, target: any, replacePaths?: ReplacePathsHint): any;
    support(target: ProductConfiguration): Promise<boolean>;
}
export declare class SmartMergeProductMergeStrategy extends MergeProductMergeStrategy {
    support(target: ProductConfiguration): Promise<boolean>;
    protected isObjectArray(source: any): boolean;
    protected getItemIdOrName(item: any): any;
    /**
     * 带路径信息的 doMerge，供需要依据字段名决策合并行为的子类（或本类）使用。
     *
     * @param replacePaths **仅根层**生效的整体替换字段声明。语义同基类 doMerge。
     */
    protected doMergeWithPath(source: any, target: any, path: string[], replacePaths?: ReplacePathsHint): any;
    protected mergeArrayWithPath(source: any[] | undefined, target: any[] | undefined, path: string[]): any[];
    /**
     * Skills 专用合并（issue #95369）。`source` 为已累积的低优先级 provider skills，
     * `target` 为当前更高优先级 provider 的 skills。
     *
     * 只补通用 mergeArray（id||name 键控）漏掉的一类：低优先级的**无 id** 同名 skill
     * 不会被高优先级的**带 id** 同名 skill 覆盖（键不同不折叠、无 id 项先入排前被
     * `SkillTool.findSkill` 取第一项命中）。典型：文件系统带 id 的 `loop` 覆盖不了
     * `LoopSkillProductProvider` 的无 id `loop`。做法：合并前从 source 剔除「无 id 且
     * name 命中 target 某个带 id 项」的条目，其余委托 mergeArray。
     *
     * 「低优先级带 id + 高优先级同名不同 id」刻意不覆盖——属不同物理路径同名，按 #7976
     * 应共存。当前 provider 拓扑下也不存在此组合（唯一低于 WORKSPACE 的 skill 源
     * LoopSkillProductProvider 产出的 loop 无 id）；若未来新增更低优先级且产出带 id 同名
     * skill 的 provider，需重评估。
     */
    protected mergeSkillsArray(source: any[], target: any[]): any[];
    merge(source: ProductConfiguration, target: ProductConfiguration): Promise<ProductConfiguration>;
    /**
     * Synchronous form of {@link merge} — its body has no awaits. Exposed so a
     * single-shot two-way overlay (e.g. QueryOptions.product) can reuse the exact
     * provider-chain array semantics (fold by id/name) without an async hop; see
     * `smartMergeProductConfiguration`. #135475.
     */
    mergeSync(source: ProductConfiguration, target: ProductConfiguration): ProductConfiguration;
    protected mergeArray(source: any[], target: any[]): any[];
    /**
     * 按 `keyOf` 决定的身份键折叠对象数组：同键合并到首个命中位置（后者覆盖前者字段），
     * 新键追加。`keyOf` 返回 falsy 的条目直接追加、不参与折叠。
     */
    protected mergeArrayByKey(source: any[], target: any[], keyOf: (item: any) => any): any[];
}
/**
 * 深度智能合并策略：
 * - 在 SmartMerge 的基础上，对 primitive 数组（元素为字符串/数字/布尔）执行去重 union 合并，
 *   而非默认的 target 覆盖 source。
 * - 适用场景：多个 provider 分别贡献同一对象的 primitive 列表片段（如 agent.models），
 *   需要累加而不是互相覆盖。
 *
 * 循环引用保护：
 * - 该策略为"深度"合并，会沿着对象图一直递归，因此额外维护 sourceSeen / targetSeen 两个
 *   WeakSet，在当前递归链上拦截已访问过的对象引用，防止输入数据含环时栈溢出。
 * - 其他合并策略（Override/Merge/SmartMerge/CommandsSmartMerge）行为保持不变。
 */
export declare class DeepSmartMergeProductMergeStrategy extends SmartMergeProductMergeStrategy {
    /** 当前递归链上已访问的 source 对象，每次 merge 入口重置 */
    private sourceSeen;
    /** 当前递归链上已访问的 target 对象，每次 merge 入口重置 */
    private targetSeen;
    support(target: ProductConfiguration): Promise<boolean>;
    merge(source: ProductConfiguration, target: ProductConfiguration): Promise<ProductConfiguration>;
    protected isPrimitiveArray(value: any): boolean;
    protected mergeArray(source: any[], target: any[]): any[];
    /**
     * 在父类递归基础上，进入对象节点前把引用登记到 seen 集合，退出时移除。
     * 若递归链上再次遇到同一引用，直接返回 target 截断递归。
     */
    protected doMerge(source: any, target: any, replacePaths?: ReplacePathsHint): any;
    private isTrackable;
    private isCircular;
    private enter;
    private leave;
}
export declare class CommandsSmartMergeProductMergeStrategy extends MergeProductMergeStrategy {
    support(target: ProductConfiguration): Promise<boolean>;
    merge(source: ProductConfiguration, target: ProductConfiguration): Promise<ProductConfiguration>;
    protected doMergeWithPath(source: any, target: any, path: string[], replacePaths?: ReplacePathsHint): any;
    protected mergeArrayWithPath(source: any[] | undefined, target: any[] | undefined, path: string[]): any[];
    protected mergeCommandsArray(source: any[], target: any[], path: string[]): any[];
}
export declare function smartMergeProductConfiguration(base: ProductConfiguration, overlay: Partial<ProductConfiguration>): ProductConfiguration;
export {};
