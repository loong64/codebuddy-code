import { InterruptionService, type Session } from '../../vendor/cbc-core/node/index.js';
import { HookEvent, type HookExecutionResult } from '../../vendor/cbc-shared/node/index.js';
import { Logger } from '../../workspace/telemetry/lib/common/index.js';
import { type ReleaseWrite } from '../file-rollback/modify-backup-commit';
import { Hook, type HookInput, HookInputProcessor, HookPriority } from '../hooks/hook-protocol';
import { SandboxTurnConfig } from '../sandbox-cli/sandbox-turn-config';
import { type SandboxWriteRuleEffect, SandboxWriteRuleGuard } from '../tools/sandbox-write-rule-guard';
import { DocumentBackupIpcServer } from './document-backup-ipc-server';
export interface DocumentBackupRequest {
    action: 'authorize' | 'edit' | 'prepare' | 'complete' | 'cancel' | 'owned';
    fileId?: string;
    path?: string;
    ticket?: string;
    ownedOnly?: boolean;
}
/** Keeps the original snapshot and binds save receipts to the calling agent. */
export declare class DocumentBackupTurn {
    private readonly prepareWrite;
    private readonly authorizeRead?;
    private readonly authorizeWrite?;
    private readonly admitWrite?;
    private readonly documents;
    private readonly writeApprovals;
    private readonly saves;
    private readonly inFlightReads;
    private receipts;
    readonly writeStop: AbortController;
    private tail;
    closed: boolean;
    constructor(prepareWrite: (path: string, signal?: AbortSignal, writeApprovals?: Set<string>, beforeBackup?: () => Promise<void>) => Promise<SandboxWriteRuleEffect | undefined>, authorizeRead?: ((path: string, signal?: AbortSignal, readApprovals?: Set<string>) => Promise<void>) | undefined, authorizeWrite?: ((path: string, signal?: AbortSignal, writeApprovals?: Set<string>) => Promise<void>) | undefined, admitWrite?: ((signal: AbortSignal) => Promise<ReleaseWrite>) | undefined, documents?: Map<string, Set<string>>);
    run<T>(operation: () => Promise<T>, receipt?: boolean): Promise<T>;
    runConcurrent<T>(operation: () => Promise<T>): Promise<T>;
    /** A file on disk does not prove which writer produced it, so unacknowledged saves are reported, never registered. */
    close(): Promise<string[]>;
    call(actor: string, request: DocumentBackupRequest, signal?: AbortSignal, readApprovals?: Set<string>): Promise<Record<string, unknown>>;
}
export declare class DocumentBackupService {
    protected readonly broker: DocumentBackupIpcServer;
    protected readonly config: SandboxTurnConfig;
    protected readonly guard: SandboxWriteRuleGuard;
    protected readonly interruptions: InterruptionService;
    protected readonly logger?: Logger;
    private readonly turns;
    private readonly handlers;
    private handlerRegistered;
    private backupOwner;
    attach(session: Session, subagentStop?: boolean): Promise<string | undefined>;
    waitForPreviousWrite(session: Session): Promise<void>;
    invoke(token: string, request: DocumentBackupRequest, signal?: AbortSignal, readApprovals?: Set<string>): Promise<Record<string, unknown>>;
    finish(session: Session, requestId?: string): Promise<void>;
}
export declare class DocumentBackupPreToolHook implements Hook {
    readonly event = HookEvent.PRE_TOOL_USE;
    readonly priority = HookPriority.Normal;
    readonly matcher: string;
    protected readonly documents: DocumentBackupService;
    protected readonly logger?: Logger;
    private readonly toolAuthorizations;
    execute(input: HookInput): Promise<HookExecutionResult | undefined>;
}
/** Prepare the capability before external stop hooks build their child environment. */
export declare class DocumentBackupStopProcessor implements HookInputProcessor {
    readonly priority = 40;
    protected readonly documents: DocumentBackupService;
    process(input: HookInput, event: HookEvent): Promise<void>;
}
export declare class DocumentBackupSessionEndHook implements Hook {
    readonly event = HookEvent.SESSION_END;
    readonly priority = HookPriority.High;
    protected readonly documents: DocumentBackupService;
    execute(input: HookInput): Promise<HookExecutionResult | undefined>;
}
