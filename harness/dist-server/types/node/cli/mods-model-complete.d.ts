import { type Session } from '../../vendor/cbc-core/node/index.js';
import { type Usage } from '../../vendor/cbc-shared/node/index.js';
import type { LanguageModel } from '../../workspace/product/lib/common/index.js';
/** Official cap of one reply: the model's own output limit or this, whichever is lower. */
export declare const MOD_COMPLETE_MAX_TOKENS = 64000;
type ModelApiErrorKind = 'rate_limit' | 'overloaded' | 'server_error' | 'invalid_request' | 'authentication_failed' | 'model_not_found' | 'unknown';
type CompleteStopReason = 'stop' | 'max_tokens';
interface CompleteUsage {
    input_tokens: number;
    output_tokens: number;
    cache_read_input_tokens: number;
    cache_creation_input_tokens: number;
}
type CompleteAnswer = {
    isAnswered: true;
    text: string;
    usage: CompleteUsage;
    stopReason?: CompleteStopReason;
    reasoning_content?: string;
} | {
    isAnswered: false;
    reason: 'empty-reply' | 'aborted';
    usage: CompleteUsage;
} | {
    isAnswered: false;
    reason: 'api-error';
    status: number | null;
    error: ModelApiErrorKind;
    usage: CompleteUsage;
    message: string;
};
export type ModCompleteContentBlock = {
    readonly type: 'text';
    readonly text: string;
} | {
    readonly type: 'image_url';
    readonly image_url: {
        readonly url: string;
    };
};
export interface ModCompleteUserMessage {
    readonly role: 'user';
    readonly content: string | readonly ModCompleteContentBlock[];
}
export interface ModCompleteAssistantMessage {
    readonly role: 'assistant';
    readonly content: string;
    readonly reasoning_content?: string;
}
export type ModCompleteMessage = ModCompleteUserMessage | ModCompleteAssistantMessage;
/** Sums the responses' usage in the API's spelling; `input_tokens` excludes what the cache read or wrote. */
export declare function modCompleteUsageOf(usages: readonly Usage[]): CompleteUsage;
/** The effort a one-shot request may carry for `model`, clamped the way a main-thread turn is. */
export declare function modCompleteEffortFor(effort: string | undefined, model: LanguageModel | undefined): 'low' | 'medium' | 'high' | undefined;
/**
 * Validates and returns the caller's multi-turn messages, or undefined when the
 * request uses the single-prompt form. Rejects mixed / empty / malformed lists.
 */
export declare function modCompleteMessagesOf(request: Record<string, unknown>): readonly ModCompleteMessage[] | undefined;
/** Maps a thrown provider/SDK error to HTTP status + ModelApiError kind; never forwards bodies. */
export declare function modCompleteApiErrorOf(error: unknown): {
    status: number | null;
    error: ModelApiErrorKind;
    message: string;
};
export declare function modCompleteStopReasonOf(finishReason: string | undefined): CompleteStopReason | undefined;
export declare function completeModRequest(request: Record<string, unknown>, signal: AbortSignal, plugin: string | undefined, getSession: () => Session): Promise<CompleteAnswer>;
export {};
