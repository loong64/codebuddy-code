import type { Model } from '@openai/agents-core';
/** Wraps a Chat Completions model; Responses API models must not be wrapped. */
export declare function withChatCompletionsContentFilterPassthrough(model: Model): Model;
