import type { ReviewVfsSettleChangesInput } from './service';
export { type CleanupTurnRef, mentionsFile, projectTempCleanupCandidates } from './temp-cleanup-context';
export type TempFileRole = 'deliverable' | 'supporting' | 'working' | 'transient' | 'cache';
export type TempConfidence = 'high' | 'medium' | 'low';
interface SparseCleanupItem {
    id: string;
    role: 'transient' | 'cache';
    confidence: TempConfidence;
    reason: string;
}
export interface VfsEntryTempCleanupDecision {
    hostPath: string;
    action: 'cleanup';
    role: 'transient' | 'cache';
    label: string;
    reason: string;
}
interface VfsTempCleanupReviewResult {
    reason?: string;
    status: 'reviewed' | 'skipped' | 'unavailable';
    cleanups: VfsEntryTempCleanupDecision[];
    credit?: number;
}
export declare const TEMP_CLEANUP_TIMEOUT_MS = 5000;
/**
 * Sparse-output parser (`{"cleanups":[...]}`).
 * - Omitted candidates default to kept.
 * - Duplicate/contradictory IDs are poisoned and removed so an ambiguous ID is never deleted.
 * - Returns undefined only when the top-level JSON structure is invalid.
 */
export declare function parseTempCleanupOutput(output: string, expectedIds: ReadonlySet<string>): Map<string, SparseCleanupItem> | undefined;
export declare function reviewVfsTempCleanup(input: ReviewVfsSettleChangesInput): Promise<VfsTempCleanupReviewResult>;
