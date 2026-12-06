/**
 * Self-healing for custom-model endpoints that reject a request feature we sent
 * (Issue #174583).
 *
 * Custom models rarely declare their capabilities, so we send thinking params
 * and images by default. Many OpenAI-compatible servers (NVIDIA NIM, llama.cpp,
 * vLLM, LiteLLM, DashScope-like gateways) answer HTTP 400 instead of ignoring
 * the field. The upstream text is the only signal of which feature is at fault.
 *
 * On such a 400 the model layer strips the offending feature from the already
 * prepared body and resends once; the decision is remembered for the same
 * model + endpoint so later requests skip the failing round trip. The memory
 * expires so a server restarted with the feature enabled is picked up again.
 *
 * Only the final wire body is touched (after every request processor ran), so
 * session history is never rewritten.
 */
export type UnsupportedRequestFeature = 
/** Drop every thinking / reasoning request field. */
'reasoning'
/** Upstream explicitly asks for `reasoning_effort: 'none'` (OpenAI chat + function tools). */
 | 'reasoning-none'
/**
 * Upstream thinks but rejects the effort *value*. Only the effort is dropped (the
 * thinking toggle stays) and it is never remembered: a different level may be accepted.
 */
 | 'reasoning-effort'
/** Replace image parts with a text note. */
 | 'images';
/** Classifies an upstream rejection; returns the features worth stripping. */
export declare function classifyUnsupportedRequestFeatures(errorText: string): UnsupportedRequestFeature[];
export declare const IMAGE_OMITTED_NOTE = "[Image omitted: the current model does not accept image input.]";
interface WireRequestConfig {
    data?: unknown;
    url?: unknown;
    modelId?: unknown;
    responsesWire?: unknown;
    headers?: unknown;
}
/** A body-transforming `Content-Encoding` (gzip, br, …); `identity` means the bytes are the JSON itself. */
export declare function hasContentEncoding(headers: unknown): boolean;
/**
 * Applies the strips to `axiosConfig.data` in place. JSON string, UTF-8 JSON
 * Buffer (the model layer encodes the final body once before sending) and
 * plain object bodies are supported; compressed / binary bodies are left
 * untouched. Returns the features that actually changed the body.
 */
export declare function stripUnsupportedRequestFeatures(axiosConfig: WireRequestConfig, features: readonly UnsupportedRequestFeature[]): UnsupportedRequestFeature[];
/** How long a learned rejection is trusted; a local server restarted with the feature on recovers after this. */
export declare const LEARNED_FEATURE_TTL_MS: number;
/** Remembers that the endpoint behind `axiosConfig` rejected these features. */
export declare function rememberUnsupportedRequestFeatures(axiosConfig: WireRequestConfig, features: readonly UnsupportedRequestFeature[], now?: number): void;
/** Features previously learned for this endpoint that are still valid. */
export declare function learnedUnsupportedRequestFeatures(axiosConfig: WireRequestConfig, now?: number): UnsupportedRequestFeature[];
/** Test-only reset of the process-wide memory. */
export declare function resetLearnedUnsupportedRequestFeatures(): void;
/** Upstream rejection text: SDK message, the decoded error body, then the raw body. */
export declare function readUpstreamRejectionText(error: unknown, maxLength?: number): string;
export {};
