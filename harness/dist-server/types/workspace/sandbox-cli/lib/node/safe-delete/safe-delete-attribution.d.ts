export interface SafeDeleteAttributionRecord {
    path?: string;
    command?: string;
    raw?: unknown;
}
export declare function isSafeDeleteHelperPath(blockedPath: string | undefined): boolean;
export declare function isSafeDeleteHelperProcessExecRecord(record: SafeDeleteAttributionRecord): boolean;
