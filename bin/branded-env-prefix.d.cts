/** bin/branded-env-prefix.cjs 的类型声明（TS 侧 import 用）。 */

export interface BrandedEnvAliasReport {
    prefix: string;
    applied: string[];
    conflicts: string[];
    skipped: string[];
}

export declare const BRAND_ENV_PREFIX_RE: RegExp;
export declare const CANONICAL_PREFIX: string;
export declare const RESERVED: ReadonlySet<string>;
export declare const REPORT_KEY: symbol;

export declare function applyBrandedEnvAliases(options?: {
    env?: NodeJS.ProcessEnv;
    prefix?: string;
}): BrandedEnvAliasReport;

export declare function applyBrandedEnvAliasesFromFile(options: {
    configPath?: string;
    env?: NodeJS.ProcessEnv;
}): BrandedEnvAliasReport | undefined;
