import * as fs from 'node:fs/promises';
import { type JsonlRecordPosition } from '../../../cbc-shared/node/replacement-jsonl.js';
import type { TranscriptLine } from './transcript-branch';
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
    terminated: boolean;
    records: IdentityRecord[];
}
/** Keep only the fields that select an active branch or identify a request during replay. */
export declare function projectIdentity(line: TranscriptLine): TranscriptLine;
export declare function consumeJsonlRecords(handle: Awaited<ReturnType<typeof fs.open>>, size: number, consume: (line: TranscriptLine, position: JsonlRecordPosition) => void, signal?: AbortSignal, tolerateMalformed?: boolean): Promise<boolean>;
export declare function readJsonlProjection(filePath: string, project: (line: TranscriptLine) => TranscriptLine | undefined, signal?: AbortSignal, tolerateMalformed?: boolean): Promise<TranscriptLine[] | null>;
//# sourceMappingURL=jsonl-read-projection.d.ts.map