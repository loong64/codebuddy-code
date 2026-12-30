import { Application, ApplicationLifecycle } from '@celljs/core';
import { type Session } from '../../vendor/cbc-core/node/index.js';
import { type FileContentFingerprint, type ReadFileRange, ReadFileStateService } from './tool-protocol';
/** 计算文件内容的字节级 SHA-1 指纹。 */
export declare function computeFileContentFingerprint(data: Uint8Array | string): FileContentFingerprint;
/**
 * Read-before-edit ledger. The ledger is conversation state — which files THIS
 * session has read, and the mtime it saw — so each session resolved through
 * the run-scope seam owns its own map, keyed by session identity and collected
 * with it. The process-level map only backs contexts with no resolvable
 * session (bin single-session modes) and keeps the legacy
 * reset-on-session-switch semantics.
 *
 * File freshness goes through statPath, so a mounted sandbox answers before
 * the host filesystem; sandbox stats missing mtime degrade to epoch, which
 * this guard reads as never-modified.
 */
export declare class ReadFileStateServiceImpl implements ReadFileStateService, ApplicationLifecycle<Application> {
    private readonly sessionLedgers;
    private readonly processLedger;
    initialize(): void;
    readFile(filePath: string, fileStats: {
        mtime: Date;
        fingerprint?: FileContentFingerprint;
    }, range?: ReadFileRange, explicitSession?: Session): void;
    hasFullRead(filePath: string, explicitSession?: Session): boolean;
    hasBeenRead(filePath: string, explicitSession?: Session): boolean;
    hasBeenModifiedSinceLastRead(filePath: string, explicitSession?: Session): Promise<boolean>;
    refreshFile(filePath: string, options?: {
        isFullRead?: boolean;
        mtime?: Date;
        fingerprint?: FileContentFingerprint;
        session?: Session;
    }): Promise<void>;
    private scope;
    private normalize;
}
