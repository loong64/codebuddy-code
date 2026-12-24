import { ContainerUtil, Event, Logger } from '@celljs/core';
import { BuiltInMarketPluginMerge } from '@genie/product';
/**
 * 插件策略服务
 * 通过 builtInMarketPluginsMerge（由 Unleash 远程下发）控制插件的权限
 *
 * 职责：纯策略查询服务，不执行安装/卸载操作
 * 策略执行由 PluginManager 负责
 */
export declare const PluginPolicyServiceSymbol: unique symbol;
export interface PluginPolicyService {
    /** 策略变更事件 */
    readonly onDidChange: Event<void>;
    /** 获取所有合并插件策略（已合并 Unleash 下发 + 企业套件 sync 两源） */
    getMergedPlugins(): BuiltInMarketPluginMerge[];
    /** 获取指定插件的合并策略 */
    getMergedPlugin(pluginId: string): BuiltInMarketPluginMerge | undefined;
    /** 插件是否不可删除 */
    isPluginCannotRemove(pluginId: string): boolean;
    /** 插件是否不可禁用 */
    isPluginCannotSwitchoff(pluginId: string): boolean;
    /** 插件是否不可编辑 */
    isPluginCannotEdit(pluginId: string): boolean;
    /** 插件是否需要自动安装（存在于 merge 列表中） */
    isPluginAutoInstall(pluginId: string): boolean;
    /** 市场是否被策略阻止（预留扩展） */
    isMarketplaceBlockedByPolicy(marketplaceName: string): boolean;
    /** 更新独立 CLI 运行时同步的企业套件策略（叠加到有效策略，返回有效策略是否变化） */
    setRuntimeSkillSuitePolicies?(policies: BuiltInMarketPluginMerge[]): boolean;
}
export declare class PluginPolicyServiceImpl implements PluginPolicyService {
    protected componentServices?: typeof ContainerUtil;
    protected get services(): typeof ContainerUtil;
    protected readonly logger: Logger;
    /** 当前生效的合并插件策略（来源：ProductManager 的 builtInMarketPluginsMerge，即 Unleash/config） */
    private mergedPlugins;
    /** 企业套件 sync 叠加数据源（来源：ProductManager 的 skillSuiteManagedPlugins，由 daemon 调度器发布） */
    private skillSuitePlugins;
    /** 独立 CLI 后台企业套件 sync 运行时叠加数据源（避免通过 ProductManager.sync 触发全量重扫） */
    private runtimeSkillSuitePlugins;
    /** 策略变更事件发射器 */
    private readonly onDidChangeEmitter;
    readonly onDidChange: Event<void>;
    protected init(): void;
    /**
     * 从产品配置加载合并插件策略（builtInMarketPluginsMerge + skillSuiteManagedPlugins 两个来源）
     * 包含格式校验 + 深比较变更检测；任一来源变化只 fire 一次
     */
    private loadPolicies;
    /** 校验并转为 pluginId → 策略 Map，非法项跳过 */
    private parsePolicies;
    /**
     * 深比较两个策略 Map 是否有差异
     */
    private hasPluginsChanged;
    /**
     * 合并所有来源为"有效策略" Map。重叠 pluginId 按**权限取严**合并（协议 §5.2 不得放宽）：
     * - canRemove/canSwitchoff/canEdit：任一显式 false → false
     * - autoEnable：任一非 false → 启用（更强制）
     * - silent：任一 true → true（隐藏语义 OR）
     * - distribution：任一 mandatory → mandatory
     */
    private getEffectiveMap;
    setRuntimeSkillSuitePolicies(policies: BuiltInMarketPluginMerge[]): boolean;
    /** 两条策略按"取严"合并（见 getEffectiveMap 注释）。 */
    private mergePolicyStricter;
    getMergedPlugins(): BuiltInMarketPluginMerge[];
    getMergedPlugin(pluginId: string): BuiltInMarketPluginMerge | undefined;
    isPluginCannotRemove(pluginId: string): boolean;
    isPluginCannotSwitchoff(pluginId: string): boolean;
    isPluginCannotEdit(pluginId: string): boolean;
    isPluginAutoInstall(pluginId: string): boolean;
    isMarketplaceBlockedByPolicy(_marketplaceName: string): boolean;
}
//# sourceMappingURL=plugin-policy-service.d.ts.map