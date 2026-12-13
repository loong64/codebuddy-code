/** Bounds a missed refresh point; the check chain itself takes well under this. */
export declare const SHARED_TOOL_READ_MAX_AGE_MS = 1000;
export declare function withSharedToolReads<T>(run: () => Promise<T>): Promise<T>;
export declare function refreshSharedToolReads(): void;
export declare function endSharedToolReads(): void;
/** `owner` is the reader; `key` is everything the read depends on (the run context). */
export declare function sharedToolRead<T>(owner: object, key: object, read: () => Promise<T>): Promise<T>;
