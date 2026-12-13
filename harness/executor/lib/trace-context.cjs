"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseHarnessTraceparent = parseHarnessTraceparent;
exports.formatHarnessTraceparent = formatHarnessTraceparent;
exports.parseHarnessTraceCarrier = parseHarnessTraceCarrier;
exports.extractHarnessTraceContext = extractHarnessTraceContext;
exports.createHarnessTraceContext = createHarnessTraceContext;
exports.currentHarnessTraceContext = currentHarnessTraceContext;
exports.currentHarnessTraceCarrier = currentHarnessTraceCarrier;
exports.withHarnessTraceContext = withHarnessTraceContext;
const node_async_hooks_1 = require("node:async_hooks");
const node_crypto_1 = require("node:crypto");
const TRACEPARENT_PATTERN = /^(?!ff)([0-9a-f]{2})-([0-9a-f]{32})-([0-9a-f]{16})-([0-9a-f]{2})$/;
const SIMPLE_TRACESTATE_KEY_PATTERN = /^[a-z][a-z0-9_*/-]{0,255}$/;
const MULTI_TENANT_TRACESTATE_KEY_PATTERN = /^[a-z0-9][a-z0-9_*/-]{0,240}@[a-z][a-z0-9_*/-]{0,13}$/;
const TRACESTATE_VALUE_PATTERN = /^[\x20-\x2b\x2d-\x3c\x3e-\x7e]+$/;
const ZERO_TRACE_ID = '00000000000000000000000000000000';
const ZERO_SPAN_ID = '0000000000000000';
const MAX_TRACESTATE_LENGTH = 512;
const MAX_TRACESTATE_MEMBERS = 32;
const MAX_TRACESTATE_VALUE_LENGTH = 256;
const activeTraceContext = new node_async_hooks_1.AsyncLocalStorage();
function isRecord(value) {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}
function hasOnlyTraceCarrierKeys(value) {
    return Object.keys(value).every(key => key === 'traceparent' || key === 'tracestate');
}
function parseTracestate(value) {
    if (typeof value !== 'string'
        || value.length === 0
        || value.length > MAX_TRACESTATE_LENGTH) {
        return undefined;
    }
    const members = value.split(',');
    if (members.length === 0 || members.length > MAX_TRACESTATE_MEMBERS) {
        return undefined;
    }
    const keys = new Set();
    const canonical = [];
    for (const rawMember of members) {
        const member = rawMember.replace(/^[\t ]+|[\t ]+$/g, '');
        const separator = member.indexOf('=');
        if (separator <= 0
            || separator !== member.lastIndexOf('=')) {
            return undefined;
        }
        const key = member.slice(0, separator);
        const memberValue = member.slice(separator + 1);
        if (!(SIMPLE_TRACESTATE_KEY_PATTERN.test(key)
            || MULTI_TENANT_TRACESTATE_KEY_PATTERN.test(key))
            || keys.has(key)
            || memberValue.length === 0
            || memberValue.length > MAX_TRACESTATE_VALUE_LENGTH
            || memberValue.endsWith(' ')
            || !TRACESTATE_VALUE_PATTERN.test(memberValue)) {
            return undefined;
        }
        keys.add(key);
        canonical.push(`${key}=${memberValue}`);
    }
    return canonical.join(',');
}
/** Parses the fixed W3C traceparent fields without accepting partial values. */
function parseHarnessTraceparent(traceparent) {
    if (typeof traceparent !== 'string') {
        return undefined;
    }
    const match = TRACEPARENT_PATTERN.exec(traceparent);
    const traceId = match?.[2];
    const parentSpanId = match?.[3];
    const traceFlags = match?.[4];
    if (traceId === undefined
        || parentSpanId === undefined
        || traceFlags === undefined
        || traceId === ZERO_TRACE_ID
        || parentSpanId === ZERO_SPAN_ID) {
        return undefined;
    }
    return Object.freeze({
        parentSpanId,
        sampled: (Number.parseInt(traceFlags, 16) & 1) === 1,
        traceFlags,
        traceId,
        traceparent,
    });
}
/** Formats a canonical version-00 traceparent from already-generated IDs. */
function formatHarnessTraceparent(options) {
    if (!/^[0-9a-f]{32}$/.test(options.traceId)
        || options.traceId === ZERO_TRACE_ID
        || !/^[0-9a-f]{16}$/.test(options.parentSpanId)
        || options.parentSpanId === ZERO_SPAN_ID
        || !/^[0-9a-f]{2}$/.test(options.traceFlags)) {
        return undefined;
    }
    return `00-${options.traceId}-${options.parentSpanId}-${options.traceFlags}`;
}
/**
 * Strictly parses a private-process trace carrier. Unknown fields and an
 * invalid optional tracestate make the entire carrier invalid.
 */
function parseHarnessTraceCarrier(value) {
    if (!isRecord(value)
        || !hasOnlyTraceCarrierKeys(value)
        || !Object.hasOwn(value, 'traceparent')) {
        return undefined;
    }
    const parsed = parseHarnessTraceparent(value.traceparent);
    if (parsed === undefined) {
        return undefined;
    }
    if (value.tracestate === undefined) {
        return parsed;
    }
    const tracestate = parseTracestate(value.tracestate);
    return tracestate === undefined
        ? undefined
        : Object.freeze({ ...parsed, tracestate });
}
/**
 * Extracts public W3C headers. A malformed tracestate is discarded without
 * discarding an otherwise valid traceparent, as required at a trust boundary.
 */
function extractHarnessTraceContext(traceparent, tracestate) {
    const parsed = parseHarnessTraceparent(traceparent);
    if (parsed === undefined) {
        return undefined;
    }
    if (tracestate === undefined) {
        return parsed;
    }
    const parsedTracestate = parseTracestate(tracestate);
    return parsedTracestate === undefined
        ? parsed
        : Object.freeze({ ...parsed, tracestate: parsedTracestate });
}
function randomNonZeroHex(bytes, zero) {
    let value = zero;
    while (value === zero) {
        value = (0, node_crypto_1.randomBytes)(bytes).toString('hex');
    }
    return value;
}
/** Creates a process-local root carrier when an inbound request has no parent. */
function createHarnessTraceContext(sampled = true) {
    const traceId = randomNonZeroHex(16, ZERO_TRACE_ID);
    const parentSpanId = randomNonZeroHex(8, ZERO_SPAN_ID);
    const traceFlags = sampled ? '01' : '00';
    const traceparent = formatHarnessTraceparent({
        parentSpanId,
        traceFlags,
        traceId,
    }) ?? `00-${traceId}-${parentSpanId}-${traceFlags}`;
    return Object.freeze({
        parentSpanId,
        sampled,
        traceFlags,
        traceId,
        traceparent,
    });
}
function currentHarnessTraceContext() {
    return activeTraceContext.getStore();
}
function currentHarnessTraceCarrier() {
    const context = activeTraceContext.getStore();
    return context === undefined
        ? undefined
        : Object.freeze({
            traceparent: context.traceparent,
            ...(context.tracestate === undefined
                ? {}
                : { tracestate: context.tracestate }),
        });
}
/** Binds or explicitly clears the trace carrier for one async operation. */
function withHarnessTraceContext(context, operation) {
    return activeTraceContext.run(context, operation);
}
