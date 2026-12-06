import type { FileHandle } from 'node:fs/promises';
export declare const REPLACEMENT_HEADER_BYTES = 96;
export declare const JSONL_TAIL_SEAL = "\t \t";
export declare function encodeReplacementBatch(items: readonly Record<string, unknown>[]): {
    rows: string[];
    commit: string;
};
export declare function replacementFrame(text: string): {
    id: string;
    after: number;
    headerLength: number;
} | undefined;
type Frame = NonNullable<ReturnType<typeof replacementFrame>>;
export declare function unwrapReplacementLine(text: string, frame: Frame): string;
/** Page hydration sometimes already has the parsed (or size-bounded) physical row. */
export declare function stripReplacementFields(row: Record<string, unknown>): void;
/** Use for forward scans and random-access pages, including pages ending inside a batch. */
export declare class ReplacementCommitReader {
    private readonly file;
    private readonly size;
    private lastId?;
    private lastEnd;
    private committed;
    constructor(file: FileHandle, size: number);
    contains(frame: Frame, nextLineOffset: number): Promise<boolean>;
}
/** A reverse scan sees the commit first. An abandoned group cannot consume a later append. */
export declare class ReverseReplacementReader {
    private id?;
    private after;
    read(line: string, terminated: boolean): string | undefined;
}
export declare function committedJsonlLines(text: string): Array<string | undefined>;
/** A crash can leave fewer bytes than the framing header itself. */
export declare function isIncompleteReplacementHeader(line: string): boolean;
export declare function appendJsonlSeparator(file: FileHandle, size: number): Promise<number>;
export interface JsonlRecordPosition {
    offset: number;
    length: number;
}
/** Stream a stable prefix in physical order, passing only committed logical rows to the consumer. */
export declare function scanCommittedJsonl(handle: FileHandle, size: number, consume: (line: string, position: JsonlRecordPosition, tornTail: boolean) => void | Promise<void>, signal?: AbortSignal): Promise<boolean>;
export {};
//# sourceMappingURL=replacement-jsonl.d.ts.map