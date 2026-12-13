import type { ExportResult } from '@opentelemetry/core';
import { Context, InitOptions, RootSpan, SpanOptions, Trace, Tracer, TracerProvider, TraceService } from './trace-protocol.js';
export declare class TraceServiceImpl implements TraceService {
    protected traces: Map<string, Trace>;
    protected traceList: string[];
    protected readonly tracerProvider: TracerProvider;
    get activeTracer(): Tracer;
    getTrace(traceId: string): Trace | undefined;
    restart(options?: InitOptions): Promise<void>;
    shutdown(): Promise<void>;
    forceFlush(): Promise<void>;
    init(options?: InitOptions): Promise<void>;
    setExportResultListener(listener?: (result: ExportResult) => void): void;
    private ensureInFlight;
    ensureInitialized(options?: InitOptions): Promise<void>;
    startTrace(traceName: string, traceId?: string, spanOptions?: SpanOptions, parentSpanId?: string): RootSpan;
    startTraceFromContext(traceName: string, parentContext: Context, spanOptions?: SpanOptions): RootSpan;
    protected setTrace(traceId: string, trace: Trace): void;
}
