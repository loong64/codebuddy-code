import type { Session } from '../../../../../vendor/cbc-core/node/index.js';
import type { Checkpoint } from './checkpoint-protocol.js';
export declare class CheckpointRestoreValidationError extends Error {
    constructor(message: string);
}
export declare function assertSafeCheckpointSessionId(sessionId: unknown): string;
/** Resolve a backup only after proving it stays inside this session's store. */
export declare function resolveCheckpointBackupPath(sessionId: string, backupFileName: string): string;
/**
 * Drop snapshot entries whose destination resolves outside the restore roots.
 *
 * File tools may legitimately write outside the workspace (scratch files under
 * /tmp, user-level memory files), and those writes are tracked. They carry no
 * restore authority, so restore must never write them — but one scratch file
 * must not block restoring the workspace either. Entries that cannot be
 * resolved are kept so assertCheckpointRestoreSafe still rejects them.
 */
export declare function scopeCheckpointToWorkspace(session: Session, checkpoint: Checkpoint): Checkpoint;
/**
 * Paths that {@link scopeCheckpointToWorkspace} would drop from `checkpoint`
 * (snapshot entries resolving outside the restore roots). Used only for display:
 * the restore filter itself is unchanged.
 */
export declare function listOutsideRestorePaths(session: Session, checkpoint: Checkpoint): string[];
/**
 * Validate the complete file snapshot before preview or restore performs I/O.
 * The durable cwd is authoritative; live sessions may additionally grant their
 * already-normalized addDir roots. Cold Resource sessions intentionally do not
 * infer missing addDir authority from process.cwd().
 */
export declare function assertCheckpointRestoreSafe(session: Session, checkpoint: Checkpoint): void;
/**
 * The WorkBuddy artifact index is derived checkpoint metadata. Tracking it as
 * an edited user file makes a checkpoint diff contain the previous checkpoint
 * diff, causing the index and the next diff to recursively amplify each other.
 */
export declare function isArtifactIndexPath(filePath: unknown): boolean;
/**
 * Return a checkpoint without WorkBuddy's derived artifact-index files.
 * Clean checkpoints stay allocation-free; poisoned checkpoints get a new
 * fileSnapshots map so history objects and external inputs are not mutated.
 */
export declare function sanitizeCheckpoint(checkpoint: Checkpoint): Checkpoint;
