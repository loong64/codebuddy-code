import { Readable } from 'node:stream';
export interface ChatStreamJsonError {
    /** Mapped HTTP status code (4xx/5xx). */
    status: number;
    /** Raw JSON body returned by upstream. */
    body: string;
    /** Human-readable upstream error message, if present. */
    message?: string;
}
export interface ChatStreamJsonErrorStart {
    /** Stream to hand to the consumer: original bytes replayed untouched when not an error. */
    stream: Readable;
    earlyError?: ChatStreamJsonError;
}
/** 标记由 HTTP 200 + application/json 流式响应体合成的错误。 */
export declare const CHAT_STREAM_JSON_ERROR = "__chatStreamJsonError";
export declare function isChatStreamJsonError(error: unknown): boolean;
/** True only when response Content-Type is JSON (`application/json` or `*+json`). */
export declare function isJsonContentTypeHeader(headers: unknown): boolean;
/** Parse a buffered JSON body and return a mapped error only for `{"error": ...}` payloads. */
export declare function parseChatStreamJsonError(text: string): ChatStreamJsonError | undefined;
/**
 * Buffer a JSON-typed streaming response body (up to 64 KiB) to detect HTTP 200
 * JSON error envelopes. Anything else is replayed byte-for-byte to the consumer.
 */
export declare function peekChatStreamJsonError(source: Readable, signal?: AbortSignal): Promise<ChatStreamJsonErrorStart>;
/** Axios-shaped HTTP error for an HTTP 200 JSON error body returned on a stream endpoint. */
export declare function toChatStreamJsonAxiosError(early: ChatStreamJsonError, response: {
    headers?: unknown;
}, config: unknown): Error;
