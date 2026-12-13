/** Diagnostic fields only; never serialize Product, model URLs, headers or credentials. */
export declare function diagnosticText(value: unknown): string | undefined;
export declare function diagnosticErrorCode(error: unknown): string;
export declare function summarizeModelConfig(value: unknown): {
    catalogHash: string;
    modelsHash: string;
    modelsPresent: boolean;
    modelCount: number;
    modelIds: (string | undefined)[];
    modelsTruncated: boolean;
    customCount: number;
    cliModelCount: number | undefined;
    cliModelIds: (string | undefined)[] | undefined;
    cliModelsTruncated: boolean;
    availableModelIds: (string | undefined)[] | undefined;
    availableModelCount: number | undefined;
    mergeStrategy: string | undefined;
};
declare function parseModelConfigJson(json: string): {
    catalogHash: string;
    modelsHash: string;
    modelsPresent: boolean;
    modelCount: number;
    modelIds: (string | undefined)[];
    modelsTruncated: boolean;
    customCount: number;
    cliModelCount: number | undefined;
    cliModelIds: (string | undefined)[] | undefined;
    cliModelsTruncated: boolean;
    availableModelIds: (string | undefined)[] | undefined;
    availableModelCount: number | undefined;
    mergeStrategy: string | undefined;
    parse: string;
} | {
    parse: string;
};
/** One short-lived, size-bounded in-memory input; never persisted or logged. */
export declare class ModelConfigJsonSummaryCache {
    private previous?;
    private expiryTimer?;
    summarize(json: string): ReturnType<typeof parseModelConfigJson>;
}
export declare function summarizeModelConfigJson(json: string): ReturnType<typeof parseModelConfigJson>;
/** Bounded per-owner last-value dedup; failures never affect configuration or routing. */
export declare class ModelConfigDiagnostics {
    private batchWriter?;
    private readonly previous;
    private readonly pending;
    private timer?;
    private omitted;
    private pendingChars;
    constructor(batchWriter?: ((line: string) => void) | undefined);
    enableBatching(write: (line: string) => void): void;
    /** One bounded batch per second; only explicit shutdown flush bypasses the timer. */
    flush(): void;
    private enqueue;
    emit(event: string, build: () => Record<string, unknown>, write: (line: string) => void, scope?: string): void;
}
export {};
