"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EXECUTOR_PRIVATE_MAX_TELEMETRY_QUEUE_MESSAGES = exports.EXECUTOR_PRIVATE_MAX_TELEMETRY_QUEUE_BYTES = exports.EXECUTOR_PRIVATE_MAX_TELEMETRY_MESSAGE_BYTES = exports.EXECUTOR_PRIVATE_FATAL_DEFECT_CODE = exports.EXECUTOR_PRIVATE_MAX_RESOURCE_LIST_BYTES = exports.EXECUTOR_PRIVATE_MAX_RESOURCE_URI_CHARS = exports.EXECUTOR_PRIVATE_MAX_READ_RESULT_BYTES = exports.EXECUTOR_PRIVATE_MAX_MCP_OBJECT_BYTES = exports.EXECUTOR_PRIVATE_MAX_TOOL_META_BYTES = exports.EXECUTOR_MCP_RESULT_TOO_LARGE_MESSAGE = exports.EXECUTOR_PRIVATE_MAX_MESSAGE_BYTES = exports.EXECUTOR_PRIVATE_PROTOCOL_VERSION = void 0;
exports.isMcpVersionNegotiation = isMcpVersionNegotiation;
exports.negotiationForEndpoint = negotiationForEndpoint;
exports.isExecutorPrivateToolCallMeta = isExecutorPrivateToolCallMeta;
exports.isExecutorPrivateTelemetryNotificationCandidate = isExecutorPrivateTelemetryNotificationCandidate;
exports.isExecutorPrivateTelemetryNotification = isExecutorPrivateTelemetryNotification;
exports.isExecutorPrivateRequest = isExecutorPrivateRequest;
exports.isExecutorPrivateResult = isExecutorPrivateResult;
exports.isExecutorPrivateResponse = isExecutorPrivateResponse;
exports.isExecutorPrivateReverseRequest = isExecutorPrivateReverseRequest;
exports.isExecutorPrivateStdioServerNotification = isExecutorPrivateStdioServerNotification;
exports.isExecutorPrivateCatalogNotification = isExecutorPrivateCatalogNotification;
const trace_context_cjs_1 = require("./trace-context.cjs");
/**
 * Both sides require the same value in `runtime/initialize`, so a Harness
 * and an Executor worker from different builds fail initialization instead
 * of rejecting each other's messages later. Version 4 adds the optional
 * `_meta` of `tool/call`; version 5 the required `connectTimeoutMs` of
 * `runtime/initialize`; version 6 `resource/read`, the `failure` of a
 * `tool/call` result and the `clientExtensions` of stdio and remote
 * registrations. Version 7 adds request metadata to resources/read. Version 8
 * moves remote handshake policy to initialization, and adds `resource/list`
 * and the `resources` flag of a registration snapshot.
 */
exports.EXECUTOR_PRIVATE_PROTOCOL_VERSION = 8;
function isMcpVersionNegotiation(value) {
    if (value === 'legacy' || value === 'auto') {
        return true;
    }
    if (!isRecord(value) || !hasExactKeys(value, ['mode', 'origin'])
        || (value.mode !== 'legacy' && value.mode !== 'auto') || typeof value.origin !== 'string') {
        return false;
    }
    if (!URL.canParse(value.origin)) {
        return false;
    }
    const url = new URL(value.origin);
    return (url.protocol === 'http:' || url.protocol === 'https:') && url.origin === value.origin;
}
function negotiationForEndpoint(policy, endpoint) {
    if (policy === undefined || typeof policy === 'string') {
        return policy;
    }
    return new URL(endpoint).origin === policy.origin ? policy.mode : undefined;
}
exports.EXECUTOR_PRIVATE_MAX_MESSAGE_BYTES = 4 * 1024 * 1024;
exports.EXECUTOR_MCP_RESULT_TOO_LARGE_MESSAGE = 'MCP response is too large. Request a smaller result.';
/**
 * Upper bound, in UTF-8 JSON bytes (256 KiB), for one MCP `_meta` object
 * crossing this protocol: a tool's `_meta` in a catalog snapshot and the
 * request `_meta` of `tool/call`.
 */
exports.EXECUTOR_PRIVATE_MAX_TOOL_META_BYTES = 256 * 1024;
/**
 * Upper bound, in UTF-8 JSON bytes (256 KiB), for a server's JSON-RPC error
 * (`code`, `message` and `data` together) crossing this protocol, and for
 * the client extensions a registration declares.
 */
exports.EXECUTOR_PRIVATE_MAX_MCP_OBJECT_BYTES = 256 * 1024;
/**
 * Upper bound, in UTF-8 JSON bytes (3 MiB), for a `resource/read` result;
 * the public `mcpServer/resource/read` response has the same limit.
 */
exports.EXECUTOR_PRIVATE_MAX_READ_RESULT_BYTES = 3 * 1024 * 1024;
/** Upper bound, in characters, for the URI of `resource/read`. */
exports.EXECUTOR_PRIVATE_MAX_RESOURCE_URI_CHARS = 32 * 1024;
/**
 * Upper bound, in UTF-8 JSON bytes, for a `resource/list` result. Same as
 * a read result: both are catalog data the Agent receives in one response.
 */
exports.EXECUTOR_PRIVATE_MAX_RESOURCE_LIST_BYTES = exports.EXECUTOR_PRIVATE_MAX_READ_RESULT_BYTES;
const EXECUTOR_MCP_FAILURE_CODES = new Set([
    'mcp_auth_required',
    'mcp_connection_failed',
    'mcp_invalid_result',
    'mcp_request_failed',
    'mcp_request_timeout',
    'mcp_result_too_large',
    'mcp_server_error_too_large',
    'mcp_tool_not_found',
]);
/** Fixed sanitized code used when the child observes an Effect Die cause. */
exports.EXECUTOR_PRIVATE_FATAL_DEFECT_CODE = 'executor_runtime_defect';
/** Independent, best-effort budget; never consumes request/control capacity. */
exports.EXECUTOR_PRIVATE_MAX_TELEMETRY_MESSAGE_BYTES = 8 * 1024;
exports.EXECUTOR_PRIVATE_MAX_TELEMETRY_QUEUE_BYTES = 64 * 1024;
exports.EXECUTOR_PRIVATE_MAX_TELEMETRY_QUEUE_MESSAGES = 64;
const EFFECT_TELEMETRY_OPERATIONS = new Set([
    'close', 'dispatch', 'initialize', 'readiness', 'reconcile', 'refresh',
    'release', 'remove', 'resolve', 'update', 'upsert',
]);
const EFFECT_TELEMETRY_OUTCOMES = new Set([
    'cancelled', 'error', 'success', 'timeout',
]);
const EFFECT_TELEMETRY_SPAN_KINDS = new Set([
    'client', 'consumer', 'internal', 'producer', 'server',
]);
const EFFECT_TELEMETRY_ATTRIBUTE_KEYS = new Set([
    'component', 'operation', 'outcome', 'resource', 'runtime.role',
]);
const EFFECT_TELEMETRY_RESOURCES = new Set([
    'connection', 'integration', 'policy', 'registration', 'tool_catalog',
]);
function isRecord(value) {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}
function isBoundedJsonRecord(value, maxBytes) {
    if (!isRecord(value)) {
        return false;
    }
    try {
        const encoded = JSON.stringify(value);
        return encoded !== undefined
            && new TextEncoder().encode(encoded).byteLength <= maxBytes;
    }
    catch {
        return false;
    }
}
/**
 * Whether a value can travel as the request `_meta` of `tool/call`: a JSON
 * object of at most {@link EXECUTOR_PRIVATE_MAX_TOOL_META_BYTES} bytes.
 */
function isExecutorPrivateToolCallMeta(value) {
    return isBoundedJsonRecord(value, exports.EXECUTOR_PRIVATE_MAX_TOOL_META_BYTES);
}
function hasExactKeys(value, required, optional = []) {
    const allowed = new Set([...required, ...optional]);
    return required.every(key => Object.prototype.hasOwnProperty.call(value, key))
        && Object.keys(value).every(key => allowed.has(key));
}
function isNonEmptyString(value) {
    return typeof value === 'string' && value.length > 0;
}
function isPrivateProxyUrl(value) {
    if (typeof value !== 'string' || value.length === 0 || value.length > 16_384) {
        return false;
    }
    try {
        const url = new URL(value);
        return url.protocol === 'http:' || url.protocol === 'https:';
    }
    catch {
        return false;
    }
}
function isExecutorPrivateProxyPolicy(value) {
    if (!isRecord(value)
        || !hasExactKeys(value, ['mode', 'noProxy', 'revision'], ['httpProxyUrl', 'httpsProxyUrl'])
        || (value.mode !== 'auto' && value.mode !== 'direct')
        || !isNonEmptyString(value.revision)
        || value.revision.length > 256
        || !Array.isArray(value.noProxy)
        || value.noProxy.length > 256
        || !value.noProxy.every(entry => (typeof entry === 'string'
            && entry.length > 0
            && entry.length <= 4_096))
        || (value.httpProxyUrl !== undefined
            && !isPrivateProxyUrl(value.httpProxyUrl))
        || (value.httpsProxyUrl !== undefined
            && !isPrivateProxyUrl(value.httpsProxyUrl))) {
        return false;
    }
    return value.mode !== 'direct'
        || (value.httpProxyUrl === undefined
            && value.httpsProxyUrl === undefined);
}
function isTraceId(value) {
    return typeof value === 'string'
        && /^[0-9a-f]{32}$/.test(value)
        && value !== '00000000000000000000000000000000';
}
function isSpanId(value) {
    return typeof value === 'string'
        && /^[0-9a-f]{16}$/.test(value)
        && value !== '0000000000000000';
}
function isEffectTelemetryAttributes(value) {
    if (!isRecord(value)) {
        return false;
    }
    return Object.entries(value).every(([key, entry]) => (EFFECT_TELEMETRY_ATTRIBUTE_KEYS.has(key)
        && ((key === 'component' && entry === 'executor')
            || (key === 'runtime.role' && entry === 'executor')
            || (key === 'operation'
                && typeof entry === 'string'
                && EFFECT_TELEMETRY_OPERATIONS.has(entry))
            || (key === 'outcome'
                && typeof entry === 'string'
                && EFFECT_TELEMETRY_OUTCOMES.has(entry))
            || (key === 'resource'
                && typeof entry === 'string'
                && EFFECT_TELEMETRY_RESOURCES.has(entry)))));
}
function isEffectTelemetryTrace(value, allowParent) {
    return isRecord(value)
        && typeof value.sampled === 'boolean'
        && isSpanId(value.spanId)
        && isTraceId(value.traceId)
        && (value.parentSpanId === undefined
            || (allowParent && isSpanId(value.parentSpanId)));
}
function isEffectTelemetrySpanEvents(value, spanDurationMs) {
    return Array.isArray(value)
        && value.length <= 16
        && value.every(event => isRecord(event)
            && hasExactKeys(event, [
                'annotations', 'level', 'name', 'offsetMs',
            ])
            && event.name === 'harness.executor.runtime'
            && (event.level === 'error'
                || event.level === 'info'
                || event.level === 'warn')
            && typeof event.offsetMs === 'number'
            && Number.isFinite(event.offsetMs)
            && event.offsetMs >= 0
            && event.offsetMs <= spanDurationMs
            && isEffectTelemetryAttributes(event.annotations));
}
function isEffectTelemetrySignal(value) {
    if (!isRecord(value)
        || !hasExactKeys(value, ['kind', 'value'])
        || !isRecord(value.value)) {
        return false;
    }
    const record = value.value;
    if (value.kind === 'metrics') {
        return hasExactKeys(record, [
            'effectErrors', 'effectLogs', 'effectSpans',
        ]) && [
            record.effectErrors,
            record.effectLogs,
            record.effectSpans,
        ].every(counter => (typeof counter === 'number'
            && Number.isSafeInteger(counter)
            && counter >= 0));
    }
    if (value.kind === 'log') {
        return hasExactKeys(record, ['annotations', 'level', 'message'], ['span'])
            && record.message === 'harness.executor.runtime'
            && (record.level === 'error'
                || record.level === 'info'
                || record.level === 'warn')
            && isEffectTelemetryAttributes(record.annotations)
            && (record.span === undefined
                || (isEffectTelemetryTrace(record.span, false)
                    && isRecord(record.span)
                    && record.span.name === 'harness.executor.runtime'
                    && hasExactKeys(record.span, [
                        'name', 'sampled', 'spanId', 'traceId',
                    ])));
    }
    return value.kind === 'span'
        && hasExactKeys(record, [
            'attributes', 'durationMs', 'kind', 'name', 'outcome',
            'sampled', 'spanId', 'traceId',
        ], ['events', 'parentSpanId'])
        && record.name === 'harness.executor.runtime'
        && typeof record.kind === 'string'
        && EFFECT_TELEMETRY_SPAN_KINDS.has(record.kind)
        && (record.outcome === 'error' || record.outcome === 'success')
        && typeof record.durationMs === 'number'
        && Number.isFinite(record.durationMs)
        && record.durationMs >= 0
        && (record.events === undefined
            || isEffectTelemetrySpanEvents(record.events, record.durationMs))
        && isEffectTelemetryAttributes(record.attributes)
        && isEffectTelemetryTrace(record, true);
}
function isExecutorPrivateTelemetryNotificationCandidate(value) {
    return isRecord(value) && value.method === 'telemetry/effect';
}
function isExecutorPrivateTelemetryNotification(value) {
    return isRecord(value)
        && hasExactKeys(value, ['jsonrpc', 'method', 'params'])
        && value.jsonrpc === '2.0'
        && value.method === 'telemetry/effect'
        && isRecord(value.params)
        && hasExactKeys(value.params, ['runtimeEpoch', 'signal'])
        && isNonEmptyString(value.params.runtimeEpoch)
        && value.params.runtimeEpoch.length <= 128
        && isEffectTelemetrySignal(value.params.signal);
}
function isStringRecord(value) {
    return isRecord(value)
        && Object.values(value).every(entry => typeof entry === 'string');
}
function isClientExtensions(value) {
    return isBoundedJsonRecord(value, exports.EXECUTOR_PRIVATE_MAX_MCP_OBJECT_BYTES)
        && Object.entries(value).every(([id, settings]) => (id.length > 0 && isRecord(settings)));
}
function isMcpFailure(value) {
    if (!isRecord(value)) {
        return false;
    }
    if (value.kind === 'server') {
        return hasExactKeys(value, ['error', 'kind'])
            && isRecord(value.error)
            && hasExactKeys(value.error, ['code', 'message'], ['data'])
            && Number.isSafeInteger(value.error.code)
            && typeof value.error.message === 'string'
            && isBoundedJsonRecord(value.error, exports.EXECUTOR_PRIVATE_MAX_MCP_OBJECT_BYTES);
    }
    return value.kind === 'executor'
        && hasExactKeys(value, ['code', 'kind'], ['httpStatus'])
        && typeof value.code === 'string'
        && EXECUTOR_MCP_FAILURE_CODES.has(value.code)
        && (value.httpStatus === undefined
            || (Number.isSafeInteger(value.httpStatus)
                && value.httpStatus >= 100
                && value.httpStatus <= 599));
}
function isRegistrationSpec(value) {
    if (!isRecord(value)
        || !hasExactKeys(value, [
            'connectionName',
            'credentialIdentity',
            'executorSlug',
            'integrationFingerprint',
            'registrationId',
            'source',
            'transport',
        ])
        || (value.source !== 'acp'
            && value.source !== 'plugin'
            && value.source !== 'user')
        || !isNonEmptyString(value.connectionName)
        || !isNonEmptyString(value.credentialIdentity)
        || !isNonEmptyString(value.executorSlug)
        || !isNonEmptyString(value.integrationFingerprint)
        || !isNonEmptyString(value.registrationId)
        || !isRecord(value.transport)) {
        return false;
    }
    const transport = value.transport;
    if (transport.transport === 'client') {
        return hasExactKeys(transport, ['transport', 'sourceId']) && isNonEmptyString(transport.sourceId);
    }
    if (transport.transport === 'stdio') {
        return (hasExactKeys(transport, [
            'args',
            'command',
            'cwd',
            'env',
            'transport',
        ], ['clientExtensions'])
            && (transport.clientExtensions === undefined
                || isClientExtensions(transport.clientExtensions))
            && Array.isArray(transport.args)
            && transport.args.every(argument => typeof argument === 'string')
            && isNonEmptyString(transport.command)
            && isNonEmptyString(transport.cwd)
            && isStringRecord(transport.env));
    }
    if (transport.transport !== 'remote'
        || !hasExactKeys(transport, [
            'authentication',
            'endpoint',
            'headers',
            'remoteTransport',
            'transport',
        ], ['clientExtensions'])
        || (transport.clientExtensions !== undefined
            && !isClientExtensions(transport.clientExtensions))
        || !isNonEmptyString(transport.endpoint)
        || !isStringRecord(transport.headers)
        || (transport.remoteTransport !== 'sse'
            && transport.remoteTransport !== 'streamable-http')
        || !isRecord(transport.authentication)) {
        return false;
    }
    const authentication = transport.authentication;
    return ((authentication.kind === 'none'
        && hasExactKeys(authentication, ['kind']))
        || (authentication.kind === 'headers'
            && hasExactKeys(authentication, ['kind', 'placements'])
            && isStringRecord(authentication.placements)));
}
function isEmptyRecord(value) {
    return isRecord(value) && Object.keys(value).length === 0;
}
function isElicitationRequest(value) {
    return (isRecord(value)
        && hasExactKeys(value, ['message', 'mode'], ['elicitationId', 'requestedSchema', 'url'])
        && typeof value.message === 'string'
        && (value.mode === 'form' || value.mode === 'url')
        && (value.elicitationId === undefined
            || typeof value.elicitationId === 'string')
        && (value.requestedSchema === undefined
            || isRecord(value.requestedSchema))
        && (value.url === undefined || typeof value.url === 'string'));
}
function isExecutorPrivateRequest(value) {
    if (!isRecord(value)
        || !hasExactKeys(value, ['id', 'jsonrpc', 'method', 'params'], ['trace'])
        || value.jsonrpc !== '2.0'
        || !Number.isSafeInteger(value.id)
        || value.id < 0
        || !isRecord(value.params)
        || (value.trace !== undefined
            && (0, trace_context_cjs_1.parseHarnessTraceCarrier)(value.trace) === undefined)) {
        return false;
    }
    const params = value.params;
    switch (value.method) {
        case 'oauth/start':
            return hasExactKeys(params, ['registrationId', 'input'])
                && isNonEmptyString(params.registrationId)
                && isRecord(params.input)
                && hasExactKeys(params.input, ['redirectUri'], ['client'])
                && isNonEmptyString(params.input.redirectUri)
                && (params.input.client === undefined || (isRecord(params.input.client)
                    && hasExactKeys(params.input.client, ['clientId'], ['clientSecret'])
                    && isNonEmptyString(params.input.client.clientId)
                    && (params.input.client.clientSecret === undefined || typeof params.input.client.clientSecret === 'string')));
        case 'oauth/complete':
            return hasExactKeys(params, ['registrationId', 'state', 'code'])
                && isNonEmptyString(params.registrationId)
                && isNonEmptyString(params.state)
                && isNonEmptyString(params.code);
        case 'oauth/cancel':
            return hasExactKeys(params, ['registrationId'], ['state'])
                && isNonEmptyString(params.registrationId)
                && (params.state === undefined || isNonEmptyString(params.state));
        case 'oauth/logout':
            return hasExactKeys(params, ['registrationId']) && isNonEmptyString(params.registrationId);
        case 'runtime/close':
        case 'runtime/health':
            return isEmptyRecord(params);
        case 'runtime/initialize':
            return (hasExactKeys(params, [
                'allowStdio',
                'connectTimeoutMs',
                'proxy',
                'protocolVersion',
                'runtimeEpoch',
                'tenantId',
            ], ['versionNegotiation'])
                && (params.versionNegotiation === undefined || isMcpVersionNegotiation(params.versionNegotiation))
                && typeof params.allowStdio === 'boolean'
                && Number.isSafeInteger(params.connectTimeoutMs)
                && params.connectTimeoutMs > 0
                && isExecutorPrivateProxyPolicy(params.proxy)
                && params.protocolVersion === exports.EXECUTOR_PRIVATE_PROTOCOL_VERSION
                && isNonEmptyString(params.runtimeEpoch)
                && isNonEmptyString(params.tenantId));
        case 'runtime/proxy-configure':
            return hasExactKeys(params, ['proxy'])
                && isExecutorPrivateProxyPolicy(params.proxy);
        case 'registration/upsert':
            return hasExactKeys(params, ['registration'])
                && isRegistrationSpec(params.registration);
        case 'registration/refresh':
        case 'registration/remove':
            return hasExactKeys(params, ['registrationId'])
                && isNonEmptyString(params.registrationId);
        case 'tool/call':
            return (hasExactKeys(params, [
                'args',
                'executorAddress',
                'invocationId',
                'registrationId',
            ], ['_meta'])
                && isNonEmptyString(params.executorAddress)
                && isNonEmptyString(params.invocationId)
                && isNonEmptyString(params.registrationId)
                && (params._meta === undefined
                    || isExecutorPrivateToolCallMeta(params._meta)));
        case 'tool/cancel':
            return hasExactKeys(params, ['invocationId'])
                && isNonEmptyString(params.invocationId);
        case 'resource/read':
            return hasExactKeys(params, ['invocationId', 'registrationId', 'uri'], ['_meta'])
                && (params._meta === undefined || isExecutorPrivateToolCallMeta(params._meta))
                && isNonEmptyString(params.invocationId)
                && isNonEmptyString(params.registrationId)
                && isNonEmptyString(params.uri)
                && params.uri.length <= exports.EXECUTOR_PRIVATE_MAX_RESOURCE_URI_CHARS;
        case 'resource/list':
            return hasExactKeys(params, ['invocationId', 'kind', 'registrationId'])
                && isNonEmptyString(params.invocationId)
                && (params.kind === 'resources' || params.kind === 'templates')
                && isNonEmptyString(params.registrationId);
        default:
            return false;
    }
}
function isRegistrationSnapshot(value) {
    if (!isRecord(value)
        || !hasExactKeys(value, [
            'generation',
            'registrationId',
            'runtimeEpoch',
            'status',
            'tools',
        ], ['error', 'authStatus', 'resources'])
        || (value.resources !== undefined && value.resources !== true)
        || !Number.isSafeInteger(value.generation)
        || value.generation < 0
        || !isNonEmptyString(value.registrationId)
        || !isNonEmptyString(value.runtimeEpoch)
        || (value.status !== 'available' && value.status !== 'unavailable')
        || !Array.isArray(value.tools)
        || (value.authStatus !== undefined && (typeof value.authStatus !== 'string'
            || !['unknown', 'unsupported', 'notLoggedIn', 'bearerToken', 'oAuth'].includes(value.authStatus)))) {
        return false;
    }
    if (value.error !== undefined
        && (!isRecord(value.error)
            || !hasExactKeys(value.error, ['code', 'message', 'retryable'])
            || !isNonEmptyString(value.error.code)
            || typeof value.error.message !== 'string'
            || typeof value.error.retryable !== 'boolean')) {
        return false;
    }
    return value.tools.every(tool => (isRecord(tool)
        && hasExactKeys(tool, ['executorAddress', 'inputSchema', 'upstreamToolName'], ['_meta', 'annotations', 'description', 'outputSchema'])
        && isNonEmptyString(tool.executorAddress)
        && isRecord(tool.inputSchema)
        && isNonEmptyString(tool.upstreamToolName)
        && (tool._meta === undefined
            || isBoundedJsonRecord(tool._meta, exports.EXECUTOR_PRIVATE_MAX_TOOL_META_BYTES))
        && (tool.description === undefined || typeof tool.description === 'string')
        && (tool.outputSchema === undefined || isRecord(tool.outputSchema))
        && (tool.annotations === undefined
            || (isRecord(tool.annotations)
                && hasExactKeys(tool.annotations, [], [
                    'destructiveHint',
                    'idempotentHint',
                    'openWorldHint',
                    'readOnlyHint',
                    'title',
                ])
                && Object.entries(tool.annotations).every(([key, entry]) => (key === 'title'
                    ? typeof entry === 'string'
                    : typeof entry === 'boolean'))))));
}
function isExecutorPrivateResult(method, value) {
    switch (method) {
        case 'oauth/start':
            return isRecord(value) && hasExactKeys(value, ['authorizationUrl', 'state'])
                && isNonEmptyString(value.authorizationUrl) && isNonEmptyString(value.state);
        case 'oauth/complete':
        case 'oauth/logout':
            return isRegistrationSnapshot(value);
        case 'oauth/cancel':
            return isEmptyRecord(value);
        case 'runtime/close':
        case 'registration/remove':
        case 'tool/cancel':
            return isEmptyRecord(value);
        case 'runtime/health':
            return (isRecord(value)
                && hasExactKeys(value, ['runtimeEpoch', 'status'])
                && isNonEmptyString(value.runtimeEpoch)
                && value.status === 'ready');
        case 'runtime/initialize':
            return (isRecord(value)
                && hasExactKeys(value, ['protocolVersion', 'proxyRevision', 'runtimeEpoch'])
                && value.protocolVersion === exports.EXECUTOR_PRIVATE_PROTOCOL_VERSION
                && isNonEmptyString(value.proxyRevision)
                && isNonEmptyString(value.runtimeEpoch));
        case 'runtime/proxy-configure':
            return isRecord(value)
                && hasExactKeys(value, ['proxyRevision'])
                && isNonEmptyString(value.proxyRevision);
        case 'registration/upsert':
        case 'registration/refresh':
            return isRegistrationSnapshot(value);
        case 'tool/call':
            return (isRecord(value)
                && hasExactKeys(value, ['content'], ['_meta', 'failure', 'isError', 'structuredContent'])
                && Array.isArray(value.content)
                && (value._meta === undefined || isRecord(value._meta))
                && (value.failure === undefined
                    || (value.isError === true && isMcpFailure(value.failure)))
                && (value.isError === undefined || typeof value.isError === 'boolean')
                && (value.structuredContent === undefined
                    || isRecord(value.structuredContent)));
        case 'resource/read':
            return isRecord(value)
                && ((hasExactKeys(value, ['contents'])
                    && Array.isArray(value.contents)
                    && value.contents.every(isRecord))
                    || (hasExactKeys(value, ['failure'])
                        && isMcpFailure(value.failure)));
        case 'resource/list':
            return isRecord(value)
                && ((hasExactKeys(value, ['resources'])
                    && Array.isArray(value.resources)
                    && value.resources.every(isRecord))
                    || (hasExactKeys(value, ['resourceTemplates'])
                        && Array.isArray(value.resourceTemplates)
                        && value.resourceTemplates.every(isRecord))
                    || (hasExactKeys(value, ['failure'])
                        && isMcpFailure(value.failure)));
        default:
            return false;
    }
}
function isExecutorPrivateResponse(value) {
    if (!isRecord(value) || value.jsonrpc !== '2.0') {
        return false;
    }
    if (typeof value.id !== 'number'
        && typeof value.id !== 'string'
        && value.id !== null) {
        return false;
    }
    if (Object.prototype.hasOwnProperty.call(value, 'result')) {
        return value.id !== null
            && typeof value.runtimeEpoch === 'string'
            && hasExactKeys(value, ['id', 'jsonrpc', 'result', 'runtimeEpoch']);
    }
    if (!isRecord(value.error)) {
        return false;
    }
    const data = value.error.data;
    return (typeof value.runtimeEpoch === 'string'
        && typeof value.error.code === 'number'
        && typeof value.error.message === 'string'
        && hasExactKeys(value, ['error', 'id', 'jsonrpc', 'runtimeEpoch'])
        && hasExactKeys(value.error, ['code', 'message'], ['data'])
        && (data === undefined
            || (isRecord(data)
                && hasExactKeys(data, [], ['code', 'retryable'])
                && (data.code === undefined
                    || (typeof data.code === 'string'
                        && data.code.length > 0
                        && data.code.length <= 128))
                && (data.retryable === undefined
                    || typeof data.retryable === 'boolean'))));
}
function isExecutorPrivateReverseRequest(value) {
    if (!isRecord(value)
        || value.jsonrpc !== '2.0'
        || typeof value.id !== 'string'
        || (value.method !== 'elicitation/create' && value.method !== 'client-mcp/request')
        || !isRecord(value.params)
        || !hasExactKeys(value, ['id', 'jsonrpc', 'method', 'params'], ['trace'])
        || (value.trace !== undefined
            && (0, trace_context_cjs_1.parseHarnessTraceCarrier)(value.trace) === undefined)) {
        return false;
    }
    if (value.method === 'client-mcp/request') {
        return hasExactKeys(value.params, ['sourceId', 'method', 'params', 'runtimeEpoch'])
            && isNonEmptyString(value.params.sourceId)
            && (value.params.method === 'tools/list' || value.params.method === 'tools/call')
            && isRecord(value.params.params)
            && isNonEmptyString(value.params.runtimeEpoch);
    }
    return (typeof value.params.invocationId === 'string'
        && typeof value.params.runtimeEpoch === 'string'
        && isElicitationRequest(value.params.request)
        && hasExactKeys(value.params, ['invocationId', 'request', 'runtimeEpoch']));
}
function isExecutorPrivateStdioServerNotification(value) {
    return isRecord(value)
        && hasExactKeys(value, ['jsonrpc', 'method', 'params'])
        && value.jsonrpc === '2.0'
        && (value.method === 'stdio-server/started'
            || value.method === 'stdio-server/exited')
        && isRecord(value.params)
        && hasExactKeys(value.params, ['pid'])
        && Number.isSafeInteger(value.params.pid)
        && value.params.pid > 0;
}
function isExecutorPrivateCatalogNotification(value) {
    if (!isRecord(value) || !hasExactKeys(value, ['jsonrpc', 'method', 'params']) || value.jsonrpc !== '2.0'
        || !isRecord(value.params) || !isNonEmptyString(value.params.runtimeEpoch)) {
        return false;
    }
    if (value.method === 'catalog/stale') {
        return hasExactKeys(value.params, ['runtimeEpoch', 'integration', 'connection'])
            && isNonEmptyString(value.params.integration) && isNonEmptyString(value.params.connection);
    }
    return value.method === 'client-mcp/cancel' && hasExactKeys(value.params, ['runtimeEpoch', 'requestId']) && isNonEmptyString(value.params.requestId);
}
