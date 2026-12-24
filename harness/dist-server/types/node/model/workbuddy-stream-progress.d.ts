export declare const WORKBUDDY_STREAM_PROGRESS_TIMEOUT_MS = 30000;
export interface StreamProgressActivity {
    progress: boolean;
    control: boolean;
    heartbeat: boolean;
    terminal: boolean;
    unknown: boolean;
}
export declare function hasUsableStreamText(value: unknown): boolean;
/** Refine existing Responses output signals: item creation alone and blank deltas are not progress. */
export declare function responsesProgressKind(event: Record<string, any>): 'progress' | 'control' | 'heartbeat' | 'unknown';
/** Observes the original SSE bytes without changing, buffering for, or racing the downstream iterator. */
export declare class WorkBuddyStreamProgress {
    private readonly decoder;
    private line;
    private dataLines;
    private dataLength;
    private skipLf;
    private hasControlFields;
    private disabled;
    private terminal;
    private lastProgressAt?;
    private lastControlAt?;
    private controlReads;
    private sawHeartbeat;
    private pausedAt?;
    /**
     * Reassemble complete events for the existing model-provider classifier. Network chunks
     * and complete lines aren't event boundaries (split JSON, multi-line data, split UTF-8).
     * The original bytes still go to the SDK unchanged.
     */
    read(chunk: Buffer): string | undefined;
    record(now: number, activity: StreamProgressActivity): void;
    pause(now: number): void;
    resume(now: number): void;
    isStalled(now: number): boolean;
    private disable;
}
