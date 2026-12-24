import { type Session } from '../../vendor/cbc-core/node/index.js';
import { type FileChangeArtifact, type FileChangeSnapshot } from '../tools/file-change-artifact';
import type { FileChangeArtifactPublisher } from '../tools/file-change-artifact-publisher';
/** Per-turn/session accumulators retain at most the shared change-listing cap by default. */
export interface ChangeTrackingOptions {
    /**
     * Maximum paths retained with content/diff detail and the hard cap for a
     * cumulative snapshot. TurnDiff keeps additional paths as path-only metadata;
     * SessionDiff omits additional paths and marks the cumulative snapshot incomplete.
     */
    readonly maxTrackedFiles?: number;
}
/** Only committed tool mutations contribute; never reread a changing workspace. */
export declare class TurnDiff {
    private readonly files;
    private readonly maxTrackedFiles;
    private bytes;
    private patchBytes;
    constructor(options?: ChangeTrackingOptions);
    commit(snapshot: FileChangeSnapshot): FileChangeArtifact;
    record(snapshot: FileChangeSnapshot): void;
    /** Files this turn last saw on disk: additions and modifications. */
    presentFiles(): Iterable<FileChangeSnapshot>;
    isCurrent(snapshot: FileChangeSnapshot): boolean;
    current(): FileChangeArtifact;
}
export type SessionDiffInvalidation = 'unproven-baseline' | 'released' | 'owner-changed' | 'recovery' | 'replaced-input' | 'disabled' | 'incomplete-snapshot' | 'discontinuous' | 'file-limit' | 'input-budget' | 'unverified-deletion';
type SessionDiffSnapshot = NonNullable<Extract<import('./types').AgentEvent['event'], {
    type: 'turn_diff';
}>['sessionDiff']>;
type PublishTurnDiff = (diff: FileChangeArtifact, sessionDiff?: SessionDiffSnapshot, goalRequestIds?: readonly string[]) => void;
type SessionDiffOwner = NonNullable<import('./types').QueryOptions['sessionDiff']>;
interface GoalIdentity {
    id: string;
    scopeId: string;
    claimStart(): boolean;
}
/** The Server's existing query scope owns the accumulator and its release. */
export declare class ServerFileChangePublisher implements FileChangeArtifactPublisher {
    private readonly turns;
    private readonly goals;
    private readonly sessionDiffs;
    private readonly sessionDiffOwners;
    private readonly maxTrackedFiles;
    private lastRevision;
    constructor(options?: ChangeTrackingOptions);
    shouldCapture(): boolean;
    publishPrepared(): Promise<void>;
    begin(session: Session, runId: string, publish: PublishTurnDiff, options?: {
        recovery?: boolean;
        sessionDiff?: SessionDiffOwner;
        invalidated?: boolean;
        readGoal?: () => GoalIdentity | undefined;
        warn?: (reason: SessionDiffInvalidation) => void;
    }): () => void;
    committedChanges(session: Session, runId: string): FileChangeArtifact['changes'] | undefined;
    /**
     * A goal is followed from the request that created it, so a stage seen only after a restart
     * cannot pass for the whole goal.
     */
    private bindGoal;
    /** Publishes the goal's requests once, from the request that completed it. */
    completeGoal(session: Session, runId: string, readCompletedGoal: () => {
        scopeId?: unknown;
        id?: unknown;
    } | undefined): void;
    captureMutation(session: Session, snapshot: FileChangeSnapshot): () => void;
    recordShellDeletions(session: Session, paths: readonly string[]): Promise<void>;
    private publishMutations;
}
export {};
