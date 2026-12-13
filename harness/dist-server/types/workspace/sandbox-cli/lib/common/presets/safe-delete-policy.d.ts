import { type SafeDeleteRuntimeConfig, type SafeDeleteSandboxConfig } from '../../node/safe-delete/safe-delete-bulk-guard.js';
export declare const DEFAULT_SAFE_DELETE_BULK_THRESHOLD = 50;
export declare function normalizeSafeDeleteBulkThreshold(value: unknown): number;
export declare function resolveSafeDeleteRuntimeConfig(sandboxConfig: SafeDeleteSandboxConfig | undefined): SafeDeleteRuntimeConfig;
