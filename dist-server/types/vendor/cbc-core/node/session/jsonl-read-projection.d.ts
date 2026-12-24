import type { Stats } from 'node:fs';
import { type JsonlRecordPosition } from '../../../cbc-shared/node/replacement-jsonl.js';
import * as fs from 'fs/promises';
import type { TranscriptLine } from './transcript-branch';
import { type ReadableJsonlScanResult } from './transcript-io';
export type { JsonlRecordPosition } from '../../../cbc-shared/node/replacement-jsonl.js';
/** File identity and byte offset of a known transcript boundary. */
export interface JsonlEnd {
    dev: number;
    ino: number;
    size: number;
}
/** Copy just the boundary, so a writer can release the full read view and its records. */
export declare function jsonlEnd(stat: JsonlEnd, size?: number): JsonlEnd;
export interface IdentityRecord extends JsonlRecordPosition {
    identity: TranscriptLine;
    recoveryFact: boolean;
}
export interface IdentityView extends JsonlEnd {
    version: string;
    mtimeMs: number;
    ctimeMs: number;
    terminated: boolean;
    tailHash: string;
    records: IdentityRecord[];
}
/** Keep only the fields that select an active branch or identify a request during replay. */
export declare function projectIdentity(line: TranscriptLine): TranscriptLine;
export interface ConsumedJsonlResult extends ReadableJsonlScanResult {
    readonly malformedTail: boolean;
}
export declare function consumeJsonlRecords(handle: Awaited<ReturnType<typeof fs.open>>, size: number, consume: (line: TranscriptLine, position: JsonlRecordPosition) => void, signal?: AbortSignal, tolerateMalformed?: boolean, allowShortEof?: boolean): Promise<ConsumedJsonlResult>;
export interface ReadableJsonlOptions {
    signal?: AbortSignal;
    /** Known committed readable boundary for the same file identity; shrinking below it is rejected. */
    knownMinEnd?: JsonlEnd;
    /** Verify `fs.stat(filePath)` after reading; when false, only checks path when full stat metadata is present on Windows. */
    requirePathCheck?: boolean;
    onShortReadableEof?: (info: {
        statSize: number;
        pathStatSize?: number;
        readableBytes: number;
    }) => void;
}
export declare function withReadableJsonl<T>(filePath: string, read: (handle: Awaited<ReturnType<typeof fs.open>>, reportedSize: number) => Promise<{
    value: T;
    scan: ReadableJsonlScanResult;
}>, options?: ReadableJsonlOptions): Promise<{
    value: T;
    stat: Stats;
    pathStat?: Stats;
    scan: ReadableJsonlScanResult;
} | null>;
export declare function readJsonlProjection(filePath: string, project: (line: TranscriptLine) => TranscriptLine | undefined, signal?: AbortSignal, tolerateMalformed?: boolean): Promise<TranscriptLine[] | null>;
//# sourceMappingURL=jsonl-read-projection.d.ts.map