import type { Session } from './session-protocol';
export declare const SessionStoragePaths: unique symbol;
export interface SessionStoragePaths {
    getHomeProjectDir(): string;
    getHomeProjectsDir(): string;
    getWorkDir(): string;
    compressPath(path: string): string;
    canonicalizeStorePath(path: string): string;
}
export declare const SessionImageStorage: unique symbol;
export interface SessionImageStorage {
    storeFromDataUri(uri: string, source?: string, originalFilename?: string): Promise<unknown>;
    isInvalidImageDataError(error: unknown): boolean;
    readonly processingErrorPlaceholder: string;
}
export declare const SessionToolOutputStorage: unique symbol;
export interface SessionToolOutputStorage {
    /** 只接收 SessionStore 解析的原会话地址，不接受工具/renderer 提供的绝对路径。 */
    cleanupReplayContent?(transcript: string): Promise<void>;
    saveReplayContent?(transcript: string, text: string): Promise<import('../../../cbc-shared/node/index.js').PtcReplayContentRef>;
    readReplayContent?(transcript: string, ref: import('../../../cbc-shared/node/index.js').PtcReplayContentRef, maxBytes: number): Promise<string>;
    shouldExternalize(output: string): boolean;
    externalize(callId: string, output: string, storeId: string, parentSessionId?: string): Promise<string>;
}
export type SessionHistoryLoadMode = 'execution' | 'default_cap' | 'explicit_limit' | 'compact_boundary';
export type SessionHistoryLoadTrigger = 'cold_resume' | 'explicit_open' | 'rewind' | 'subagent_load';
export type SessionHistoryLoadOutcome = 'success' | 'failed_budget_bytes' | 'failed_budget_items';
export type SessionHistoryTruncateReason = 'none' | 'compact_boundary' | 'clear_boundary' | 'rewind_branch' | 'tail_cap' | 'explicit_limit';
export interface SessionHistoryLoadInfo {
    outcome: SessionHistoryLoadOutcome;
    truncated: boolean;
    truncateReason: SessionHistoryTruncateReason;
    loadedItemCount: number;
    rawItemCount: number;
    fileSizeBytes: number;
    loadMode: SessionHistoryLoadMode;
    trigger: SessionHistoryLoadTrigger;
}
export interface SessionHistoryRewindInfo {
    trigger: 'checkpoint_revert' | 'resend_edit' | 'user_rewind';
    itemsKept: number;
}
export declare const SessionRestoreHost: unique symbol;
export interface SessionRestoreHost {
    restore(session: Session): void;
    onHistoryLoaded?(session: Session, info: SessionHistoryLoadInfo): void;
    onHistoryLoadFailed?(sessionId: string, info: SessionHistoryLoadInfo): void;
    onHistoryRewound?(session: Session, info: SessionHistoryRewindInfo): void;
}
//# sourceMappingURL=session-store-host-protocol.d.ts.map