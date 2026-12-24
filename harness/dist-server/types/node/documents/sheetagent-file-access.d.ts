import type { DocumentBackupRequest } from './document-backup';
export type SheetAgentAccessErrorCode = 'missing_ref' | 'invalid_path' | 'pool_query_failed' | 'reopen_failed' | 'pool_path_unmapped' | 'pool_miss_path' | 'pool_miss_file_id';
export declare class SheetAgentAccessError extends Error {
    readonly code: SheetAgentAccessErrorCode;
    constructor(code: SheetAgentAccessErrorCode, message: string);
}
/** Local SheetAgent calls bypass edsdk.py and therefore authorize in PreToolUse. */
export declare function authorizeSheetAgent(tool: string, args: Record<string, unknown>, invoke: (request: DocumentBackupRequest) => Promise<Record<string, unknown>>): Promise<void>;
