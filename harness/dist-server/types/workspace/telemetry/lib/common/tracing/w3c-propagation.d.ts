import { Context } from '@opentelemetry/api';
import { ReadableSpan, Span as SDKSpan, SpanProcessor } from '@opentelemetry/sdk-trace-base';
/**
 * The three root-level `_meta` keys the ACP v2 spec reserves for W3C trace
 * context ("SHOULD be reserved … to guarantee interop with existing MCP
 * implementations and OpenTelemetry tooling"). Everything this module extracts
 * or injects lives on exactly these keys.
 */
export type W3CTraceContextMeta = {
    traceparent?: string;
    tracestate?: string;
    baggage?: string;
};
export type BaggageEntries = Readonly<Record<string, string | undefined>>;
export type BaggageAttributes = Record<string, string>;
/**
 * Assign an own enumerable property, safe against `__proto__` keys arriving
 * from untrusted baggage/attribute sources (plain assignment would silently
 * write to the prototype instead of the object).
 */
export declare function setOwnAttribute<T>(target: Record<string, T>, key: string, value: T): void;
/** Extract W3C trace context and baggage without relying on the global propagator. */
export declare function extractW3CPropagationContext(carrier: Readonly<Record<string, unknown>> | null | undefined, baseContext?: Context): Context;
/** Inject W3C trace context and baggage without relying on the global propagator. */
export declare function injectW3CPropagationContext(context: Context, carrier?: W3CTraceContextMeta | null): W3CTraceContextMeta;
/** Convert every baggage entry into a plain string-valued attributes object. */
export declare function baggageToAttributes(context: Context): BaggageAttributes;
/** Add baggage entries without replacing values already present in the context. */
export declare function setMissingBaggageEntries(context: Context, entries: BaggageEntries): Context;
/**
 * Copies all parent-context baggage entries to newly-recording spans.
 * Attributes already supplied at span creation are preserved, and callers may
 * overwrite copied values later through the regular Span API.
 */
export declare class BaggageSpanProcessor implements SpanProcessor {
    onStart(span: SDKSpan, parentContext: Context): void;
    onEnd(_span: ReadableSpan): void;
    forceFlush(): Promise<void>;
    shutdown(): Promise<void>;
}
