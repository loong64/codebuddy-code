/**
 * A custom IdGenerator that wraps RandomIdGenerator to support
 * injecting a specific traceId for the next span creation.
 *
 * This is used to propagate upstream traceIds through OTel's native
 * mechanism (IdGenerator) instead of mutating spanContext after creation,
 * which breaks parent-child traceId consistency.
 *
 * Usage: call setNextTraceId(id) before creating a root span, then
 * clearNextTraceId() once that span exists.
 * The injected id is consumed once and automatically cleared.
 */
export declare class DeterministicIdGenerator {
    private _nextTraceId;
    private readonly _random;
    /** Set the traceId to return on the next generateTraceId() call (one-shot, auto-clears) */
    setNextTraceId(traceId: string): void;
    /**
     * Drop an injection this span creation did not consume.
     *
     * A provider building the span from an explicit parent context never calls
     * `generateTraceId`, so the injected value would otherwise leak into the
     * next parentless span — another turn or session inheriting this trace id
     * (genie#194689).
     */
    clearNextTraceId(): void;
    generateTraceId: () => string;
    generateSpanId: () => string;
}
