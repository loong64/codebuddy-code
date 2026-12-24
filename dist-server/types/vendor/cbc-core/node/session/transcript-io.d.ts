import type { Stats } from 'node:fs';
import type { FileHandle } from 'node:fs/promises';
import { type JsonlRecordPosition } from '../../../cbc-shared/node/replacement-jsonl.js';
export declare function isRetryableRollbackIoError(error: unknown): boolean;
export interface TranscriptFileIdentity {
    readonly dev: number;
    readonly ino: number;
}
export interface ReadableEof {
    readonly size: number;
    readonly lastByte?: number;
}
export interface TranscriptAppendBoundary {
    readonly metadata: Stats;
    readonly size: number;
    readonly lastByte?: number;
}
export interface ReadableJsonlScanResult {
    readonly readableBytes: number;
    readonly terminated: boolean;
    readonly tailHash: string;
    /** Full SHA-256 of scanned plaintext bytes (populated on Windows/short-EOF scans for retry proof). */
    readonly contentHash?: string;
    readonly shorterThanReported: boolean;
}
export declare function sameTranscriptFile(left: TranscriptFileIdentity, right: TranscriptFileIdentity): boolean;
export declare function sameTranscriptTimestamps(left: Pick<Stats, 'mtimeMs' | 'ctimeMs'>, right: Pick<Stats, 'mtimeMs' | 'ctimeMs'>): boolean;
export declare function sameTranscriptExceptSize(left: Stats, right: Stats): boolean;
export declare function hasCompleteStatMetadata(metadata: Stats): boolean;
export declare function transcriptVersion(metadata: Stats, size?: number): string;
export declare function isWindowsTranscriptHost(): boolean;
export declare function readTranscriptByte(handle: FileHandle, position: number, signal?: AbortSignal, byte?: Buffer<ArrayBuffer>): Promise<number | undefined>;
/**
 * Confirm that `size` is the exact readable plaintext EOF on `handle` using a single 2-byte pread
 * for non-empty files (or 1-byte pread at 0 for empty files).
 */
export declare function confirmReadableEof(handle: FileHandle, size: number, signal?: AbortSignal): Promise<boolean>;
/**
 * Locate the actual readable plaintext EOF on an already-open handle.
 *
 * - On non-Windows (unless `forceProbe` is set), trusts `statSize` with zero extra syscalls.
 * - On Windows, handles transparent encryption / DLP minifilter drivers where `stat.size`
 *   reports encrypted on-disk size (header + block padding) larger than decrypted plaintext EOF:
 *   1. Fast path with `knownSizeHint`: 1 pread at `knownSizeHint - 1`.
 *   2. Fast path for ordinary un-inflated files: 1 two-byte pread at `statSize - 1` (also yields `lastByte`).
 *   3. Typical DLP inflation (<= 64 KiB overhead): 1 chunk read stepping back 64 KiB.
 *   4. Huge DLP inflation (> 64 KiB overhead): O(log N) binary search down to 0.
 */
export declare function resolveReadableEof(handle: FileHandle, statSize: number, options?: {
    signal?: AbortSignal;
    knownSizeHint?: number;
    forceProbe?: boolean;
    /** When true, treat growth past `statSize` as a valid readable prefix upper bound instead of throwing. */
    allowGrowth?: boolean;
}): Promise<ReadableEof>;
/**
 * Append a tail-seal newline if the file is non-empty and does not already end with `\n`.
 * Reuses `boundary.lastByte` when already probed to avoid a redundant syscall.
 */
export declare function appendSeparatorAtReadableEof(handle: FileHandle, boundary: ReadableEof, signal?: AbortSignal): Promise<number>;
/**
 * Stream a transcript in physical order from offset 0, emitting only committed logical rows.
 *
 * When `allowShortEof` is true (Windows default), stops cleanly at natural plaintext EOF
 * (`bytesRead === 0`) instead of failing when `stat.size` is inflated by transparent encryption/DLP.
 */
export declare function scanReadableCommittedJsonl(handle: FileHandle, reportedSize: number, consume: (line: string, position: JsonlRecordPosition, tornTail: boolean) => void | Promise<void>, options?: {
    signal?: AbortSignal;
    allowShortEof?: boolean;
}): Promise<ReadableJsonlScanResult>;
export declare function captureTranscriptAppendBoundary(handle: FileHandle, options?: {
    created?: boolean;
    knownSizeHint?: number;
    signal?: AbortSignal;
}): Promise<TranscriptAppendBoundary>;
export declare function captureExistingTranscriptBoundary(filePath: string, signal?: AbortSignal): Promise<TranscriptAppendBoundary | undefined>;
/**
 * Roll back an aborted or failed append using the real readable plaintext boundary,
 * verifying file identity (`dev`/`ino`) before unlinking or truncating.
 */
export declare function rollbackTranscriptAppend(filePath: string, before: TranscriptAppendBoundary | undefined, created: boolean): Promise<void>;
//# sourceMappingURL=transcript-io.d.ts.map