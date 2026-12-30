/**
 * Enterprise skill-suite market sync DTOs and host-adapter seam.
 *
 * Protocol SSOT: GET /v2/enterprises/:enterpriseId/skill-suite-market/sync
 */
export type SkillSuiteDistribution = 'optional' | 'mandatory';
export type SkillSuiteMarketSourceType = 'manual' | 'marketplace';
export interface SkillSuiteMarket {
    marketplace_name: string;
    display_name: string;
    display_name_en?: string;
    sort_order: number;
    source_type?: SkillSuiteMarketSourceType;
    marketplace_source?: string;
}
export declare function isMarketplaceSourceMarket(market: SkillSuiteMarket): market is SkillSuiteMarket & {
    source_type: 'marketplace';
    marketplace_source: string;
};
export interface CustomSuite {
    suite_id: string;
    name: string;
    marketplace_name: string;
    display_name: string;
    display_name_en?: string;
    description_zh?: string;
    description_en?: string;
    icon?: string;
    zip_sha256: string;
    zip_size_bytes: number;
    download_url: string;
    version?: string;
    distribution: SkillSuiteDistribution;
    allow_uninstall?: boolean;
    allow_disable?: boolean;
    allow_edit?: boolean;
    silent?: boolean;
}
export interface BuiltinPlugin {
    name: string;
    marketplace_name: string;
    distribution: SkillSuiteDistribution;
    allow_uninstall?: boolean;
    allow_disable?: boolean;
    allow_edit?: boolean;
    silent?: boolean;
}
export interface BuiltinMarketplace {
    name: string;
    source: 'zip';
    url: string;
    sha256: string;
    size: number;
}
export interface SkillSuiteSyncCustom {
    markets: SkillSuiteMarket[];
    items: CustomSuite[];
}
export interface SkillSuiteSyncBuiltin {
    managed_marketplaces: string[];
    marketplaces?: BuiltinMarketplace[];
    removed_marketplaces?: string[];
    plugins: BuiltinPlugin[];
}
export interface SkillSuiteSyncData {
    custom?: SkillSuiteSyncCustom;
    builtin?: SkillSuiteSyncBuiltin;
}
export type SkillSuiteSyncStatus = 'ok' | 'disabled' | 'degraded' | 'unavailable' | 'error';
export type SkillSuiteSyncPart = 'custom' | 'builtin';
export interface SkillSuiteSyncResult {
    status: SkillSuiteSyncStatus;
    data?: SkillSuiteSyncData;
    code?: string | number;
    message?: string;
}
export interface SkillSuiteCloudRepo {
    sync(enterpriseId: string, endpoint: string, part?: SkillSuiteSyncPart): Promise<SkillSuiteSyncResult>;
}
export interface EnterpriseSkillSuiteSession {
    readonly uid: string;
    readonly enterpriseId: string | undefined;
    readonly endpoint: string | undefined;
}
export interface EnterpriseSkillSuiteHttpResponse {
    readonly status: number;
    readonly body: unknown;
}
export declare const EnterpriseSkillSuiteHostToken: unique symbol;
export declare const EnterpriseSkillSuiteSyncServiceToken: unique symbol;
/** Leaf interface consumed by PluginManager without importing the sync service implementation. */
export interface EnterpriseSkillSuiteSyncHandle {
    start(): void;
    recordUserUninstall(pluginIds: readonly string[]): Promise<void>;
    recordUserInstall(pluginIds: readonly string[], autoEnabled: boolean): Promise<void>;
    recordUserDisable(pluginIds: readonly string[]): Promise<void>;
    recordUserEnable(pluginIds: readonly string[]): Promise<void>;
}
/** Narrow host seam supplied by standalone CLI (auth session + authenticated HTTP). */
export interface EnterpriseSkillSuiteHost {
    isHostEnabled(): boolean;
    getCurrentSession(): EnterpriseSkillSuiteSession | undefined;
    onDidSessionChange(listener: (session: EnterpriseSkillSuiteSession | undefined) => void): {
        dispose(): void;
    };
    requestSync(enterpriseId: string, endpoint: string, part?: SkillSuiteSyncPart): Promise<EnterpriseSkillSuiteHttpResponse>;
}
export declare function isValidSkillSuiteSegment(value: string): boolean;
export declare function assertValidSkillSuiteSegment(value: string): string;
export declare function skillSuiteIdentityKey(session: EnterpriseSkillSuiteSession | undefined): string | undefined;
//# sourceMappingURL=contract.d.ts.map