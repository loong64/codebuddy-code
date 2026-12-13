import { type Session } from '../../vendor/cbc-core/node/index.js';
import { type FileChangeArtifact, type FileChangeSnapshot } from '../tools/file-change-artifact';
import type { FileChangeArtifactPublisher } from '../tools/file-change-artifact-publisher';
/** Only committed tool mutations contribute; never reread a changing workspace. */
export declare class TurnDiff {
    private readonly files;
    private bytes;
    private patchBytes;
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
type PublishTurnDiff = (diff: FileChangeArtifact, sessionDiff?: SessionDiffSnapshot) => void;
type SessionDiffOwner = NonNullable<import('./types').QueryOptions['sessionDiff']>;
/** The Server's existing query scope owns the accumulator and its release. */
export declare class ServerFileChangePublisher implements FileChangeArtifactPublisher {
    private readonly turns;
    private readonly sessionDiffs;
    private readonly sessionDiffOwners;
    private lastRevision;
    shouldCapture(): boolean;
    publishPrepared(): Promise<void>;
    begin(session: Session, runId: string, publish: PublishTurnDiff, options?: {
        recovery?: boolean;
        sessionDiff?: SessionDiffOwner;
        invalidated?: boolean;
        warn?: (reason: SessionDiffInvalidation) => void;
    }): () => void;
    committedChanges(session: Session, runId: string): FileChangeArtifact['changes'] | undefined;
    captureMutation(session: Session, snapshot: FileChangeSnapshot): () => void;
    recordShellDeletions(session: Session, paths: readonly string[]): Promise<void>;
    private publishMutations;
}
export {};
