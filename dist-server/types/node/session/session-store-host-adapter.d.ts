import { type Session, type SessionHistoryLoadInfo, type SessionHistoryRewindInfo, SessionImageStorage, SessionRestoreHost, SessionStoragePaths, SessionToolOutputStorage } from '../../vendor/cbc-core/node/index.js';
import { ImageBlobService, ToolResultBlobService } from '../blob-store';
import { GalileoSessionBridge } from '../galileo/galileo-session-bridge-protocol';
export declare class SessionStoragePathsAdapter implements SessionStoragePaths {
    getHomeProjectDir(): string;
    getHomeProjectsDir(): string;
    getWorkDir(): string;
    compressPath(path: string): string;
    canonicalizeStorePath(path: string): string;
}
export declare class SessionImageStorageAdapter implements SessionImageStorage {
    protected readonly blobs: ImageBlobService;
    get processingErrorPlaceholder(): string;
    isInvalidImageDataError(error: unknown): boolean;
    storeFromDataUri(uri: string, source?: string, originalFilename?: string): Promise<unknown>;
}
export declare class SessionToolOutputStorageAdapter implements SessionToolOutputStorage {
    protected readonly blobs: ToolResultBlobService;
    cleanupReplayContent(transcript: string): Promise<void>;
    saveReplayContent(transcript: string, text: string): Promise<import("../../vendor/cbc-shared/node/index.js").PtcReplayContentRef>;
    readReplayContent(transcript: string, ref: import('../../vendor/cbc-shared/node/index.js').PtcReplayContentRef, maxBytes: number): Promise<string>;
    shouldExternalize(output: string): boolean;
    externalize(callId: string, output: string, storeId: string, parentSessionId?: string): Promise<string>;
}
export declare class SessionRestoreHostAdapter implements SessionRestoreHost {
    protected readonly galileoBridge?: GalileoSessionBridge;
    restore(session: Session): void;
    onHistoryLoaded(session: Session, info: SessionHistoryLoadInfo): void;
    onHistoryLoadFailed(sessionId: string, info: SessionHistoryLoadInfo): void;
    onHistoryRewound(session: Session, info: SessionHistoryRewindInfo): void;
}
