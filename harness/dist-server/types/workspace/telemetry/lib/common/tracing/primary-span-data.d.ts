import type { Attributes } from '@opentelemetry/api';
import type { ReadableSpan } from '@opentelemetry/sdk-trace-base';
import type { Span } from './trace-protocol.js';
interface PrimarySpanData {
    revision: number;
    attributes: Attributes;
    events: ReadableSpan['events'];
}
export declare function setPrimarySpanAttributes(span: object, attributes: Attributes): void;
export declare function addPrimarySpanEvent(span: object, name: string, attributes?: Attributes): void;
export declare function getPrimarySpanData(span: object): PrimarySpanData | undefined;
/** Shared spans keep their original local opt-in; enterprise-only capture stays out of Galileo. */
export declare function recordOtelAttributes(span: Span, attributes: Attributes, localAllowed: boolean): void;
export declare function recordOtelEvent(span: Span, name: string, attributes: Attributes, localAllowed: boolean): void;
export {};
