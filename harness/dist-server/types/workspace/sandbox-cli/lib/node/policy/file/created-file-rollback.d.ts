import type { SandboxCenterClient } from '../../center/sandbox-center-client.js';
import { type ModifyBackupExcludedPathOptions } from './modify-backup-policy.js';
export interface CreatedFileRollbackLogger {
    info?(message: string): void;
    warn?(message: string): void;
}
export interface RegisterCreatedFileForRollbackOptions {
    client?: SandboxCenterClient;
    excludedPathOptions: ModifyBackupExcludedPathOptions;
    logPhase: string;
    logger?: CreatedFileRollbackLogger;
    sessionId?: string;
    targetPath: string;
}
export type CreatedFilePathState = {
    kind: 'exists';
    isDirectory: boolean;
    isFile: boolean;
    isSymbolicLink: boolean;
} | {
    kind: 'missing';
} | {
    kind: 'error';
    error: unknown;
};
/** Read a target with symlink-preserving metadata for created-file decisions. */
export declare function inspectCreatedFilePath(targetPath: string): Promise<CreatedFilePathState>;
/**
 * Register a file created by the trusted host so the current Center session
 * can remove it during rollback. The caller owns session and feature gating;
 * this helper owns the filesystem safety check and backup wire operation.
 */
export declare function registerCreatedFileForRollback(options: RegisterCreatedFileForRollbackOptions): Promise<void>;
export interface CreatedPathGrantPorts {
    logger?: CreatedFileRollbackLogger;
    getOpenedSessionId(): string | undefined;
    getClient(): SandboxCenterClient | undefined;
    registerRollback(targetPath: string, sessionId?: string): Promise<void>;
}
export interface CreatedPathAutoGrantEffect {
    afterSuccess(): Promise<void>;
}
export type CreatedPathOrigin = 'created' | 'renamed_existing';
export declare function createCreatedPathAutoGrantEffect(params: {
    enabled: boolean;
    sessionId?: string;
    targetPath: string;
    createdPathOrigin?: CreatedPathOrigin;
    deps: CreatedPathGrantPorts;
}): Promise<CreatedPathAutoGrantEffect | undefined>;
export declare function addAutoGrantRuleForCompletedWrite(params: {
    sessionId?: string;
    targetPath: string;
    existedBefore: boolean;
    createdPathOrigin?: CreatedPathOrigin;
    deps: CreatedPathGrantPorts;
}): Promise<void>;
export declare function addAutoGrantRuleForCreatedPath(params: {
    sessionId?: string;
    targetPath: string;
    isDirectory: boolean;
    createdPathOrigin?: CreatedPathOrigin;
    deps: CreatedPathGrantPorts;
}): Promise<void>;
