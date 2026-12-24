import type { BuiltInMarketPluginMerge } from '@genie/product';
import type { BuiltinPlugin, CustomSuite, SkillSuiteDistribution } from './contract';
export interface ManagedItemRecord {
    readonly name: string;
    readonly marketplace_name: string;
    readonly distribution: SkillSuiteDistribution;
    readonly allow_uninstall?: boolean;
    readonly allow_disable?: boolean;
    readonly allow_edit?: boolean;
    readonly silent?: boolean;
}
export interface SyncPartitionState {
    /** pluginId -> ManagedItemRecord */
    readonly custom: Readonly<Record<string, ManagedItemRecord>>;
    /** pluginId -> ManagedItemRecord */
    readonly builtin: Readonly<Record<string, ManagedItemRecord>>;
}
export declare const EMPTY_SYNC_STATE: SyncPartitionState;
export interface ReconcilePlan {
    /** Previously mandatory, now removed (or feature disabled) -> uninstall via bypassPolicyCheck. */
    readonly toUninstall: readonly string[];
    /** Previously mandatory, now optional -> unlock policy locks without uninstalling. */
    readonly toRelease: readonly string[];
}
export declare function pluginIdOf(name: string, marketplaceName: string): string;
export declare function splitPluginId(pluginId: string): {
    name: string;
    marketplaceName: string;
} | undefined;
export declare function toManagedItemRecord(item: CustomSuite | BuiltinPlugin): ManagedItemRecord;
export declare function indexManagedItems(items: readonly (CustomSuite | BuiltinPlugin)[]): Record<string, ManagedItemRecord>;
export declare function mapItemToPolicy(item: ManagedItemRecord): BuiltInMarketPluginMerge | undefined;
/**
 * Per-partition reconcile planner:
 * - Only diffs a partition when that partition is present in `next`, unless `featureDisabled` is true.
 * - `mandatory` -> absent => `toUninstall`
 * - `mandatory` -> `optional` => `toRelease`
 */
export declare function planReconcile(prev: SyncPartitionState, next: {
    custom?: Readonly<Record<string, ManagedItemRecord>>;
    builtin?: Readonly<Record<string, ManagedItemRecord>>;
}, options?: {
    featureDisabled?: boolean;
}): ReconcilePlan;
/**
 * S2 suppression: if user uninstalled an `allow_uninstall=true` mandatory plugin,
 * do not re-install it automatically. If admin later switches `allow_uninstall` to `false`
 * (`canRemove === false`), suppression lifts and auto-install resumes.
 */
export declare function suppressUserUninstalled(policies: readonly BuiltInMarketPluginMerge[], userUninstalled: ReadonlySet<string>): BuiltInMarketPluginMerge[];
/**
 * CG8 suppression: if user disabled an `allow_disable=true` mandatory plugin,
 * keep it installed (`autoEnable: false`) instead of forcing re-enable.
 * If admin later switches `allow_disable` to `false` (`canSwitchoff === false`),
 * suppression lifts and auto-enable resumes.
 */
export declare function suppressUserDisabled(policies: readonly BuiltInMarketPluginMerge[], userDisabled: ReadonlySet<string>): BuiltInMarketPluginMerge[];
export declare function collectManagedPlugins(state: SyncPartitionState, userUninstalled: ReadonlySet<string>, userDisabled: ReadonlySet<string>): BuiltInMarketPluginMerge[];
//# sourceMappingURL=policy-mapping.d.ts.map