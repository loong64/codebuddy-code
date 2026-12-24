import type { BuiltinMarketplace } from './contract';
import { type SyncPartitionState } from './policy-mapping';
export interface PersistedSkillSuiteState {
    readonly schemaVersion: 1;
    readonly state: SyncPartitionState;
    readonly pendingUninstall: readonly string[];
    readonly userUninstalled: readonly string[];
    readonly userDisabled: readonly string[];
    readonly builtinMarketplaces: readonly BuiltinMarketplace[];
    readonly marketplaceSourceMarkets: readonly string[];
    readonly customMarketplaces: readonly string[];
}
export declare function createEmptyPersistedState(): PersistedSkillSuiteState;
export declare class EnterpriseSkillSuiteStateStore {
    private readonly resolveBaseDir;
    constructor(resolveBaseDir: () => string);
    private filePathFor;
    load(identityKey: string): Promise<PersistedSkillSuiteState>;
    save(identityKey: string, snapshot: PersistedSkillSuiteState): Promise<void>;
}
//# sourceMappingURL=state-store.d.ts.map