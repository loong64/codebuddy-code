/** Remove tool-template markup, keeping the original name when cleanup would be empty. */
export declare function stripToolNameMarkup(name: string): string;
/** Normalize protocol fields before applying response-local SDK cleanup. */
export declare function createChatCompletionsStreamNormalizer(): (payload: unknown) => unknown;
/** Adapt complete Chat Completions SSE frames, leaving diagnostics on the original transport. */
export declare function normalizeChatCompletionsResponseStream(body: ReadableStream<Uint8Array>, signal?: AbortSignal): ReadableStream<Uint8Array>;
