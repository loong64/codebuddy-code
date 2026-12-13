import type { Model, ModelResponse } from '@openai/agents-core';
import type { Session } from '../session/session-protocol';
/**
 * Set on a function call whose malformed arguments were repaired at this boundary. The
 * `@openai/agents-core` patch reads it to keep the call in model order instead of letting a
 * repair turn it into a concurrency-safe sibling (`codebuddyRepairedToolCalls` used to carry
 * this across the same module; the flag now survives `RunState` round-trips).
 */
export declare const ARGUMENTS_REPAIRED_KEY = "argumentsRepaired";
/**
 * Marks the function calls of a reply that stopped at the output token limit whose arguments
 * do not parse. Empty arguments are left alone: the SDK runs them as `{}`.
 */
export declare function markTruncatedToolCalls(output: ModelResponse['output']): void;
/**
 * Repairs the malformed arguments of the calls in one model reply, in place, before the Runner
 * observes them. Calls cut off at the output limit are never repaired: completing an unfinished
 * path or command is a guess, and the SDK returns the parse failure to the model instead.
 *
 * A repaired call keeps model order through the patch's concurrency decision, so the host marks
 * it rather than leaving the repair to look like an ordinary valid invocation.
 */
export declare function repairToolCallArguments(output: ModelResponse['output']): void;
/**
 * `@openai/agents-core` 0.20.0 validates `response_done` usage with
 * `inputTokensDetails: record<string, number>`, but `@openai/agents-openai` spreads the provider's
 * `input_tokens_details` verbatim. The OpenAI Responses API now nests objects there (e.g.
 * `cache_write_tokens_details`), so a reply that completed normally fails the whole run with a zod
 * error. Upstream relaxed the schema in 0.21.0 (989513a); until the SDK is upgraded, non-numeric
 * detail values are dropped here, before the Runner parses the event.
 *
 * Only the SDK usage object is replaced; nested objects are copied, never mutated, so the raw
 * provider usage that cost accounting reads (`input_tokens_details.cache_write_tokens`) is intact.
 * Remove this once the SDK accepts nested token details.
 */
export declare function sanitizeUsageTokenDetails(usage: unknown): void;
/**
 * Chat Completions reports the output limit as `finish_reason=length`; the arguments of a call it
 * cut off are an unfinished prefix. Those are marked and left unparsable so they are returned to
 * the model instead of being repaired and run. Responses API replies that hit the limit already
 * end the turn with an error before any tool runs, so only Chat Completions needs the marker.
 *
 * Everything here runs on the reply the SDK is about to execute, so approval fingerprints,
 * guards and history replay all observe one invocation.
 * The optional session is retained for existing callers. The response fence uses the physical run scope.
 */
export declare function withModelOutputNormalization(model: Model, _session?: Session): Model;
//# sourceMappingURL=model-output-normalization.d.ts.map