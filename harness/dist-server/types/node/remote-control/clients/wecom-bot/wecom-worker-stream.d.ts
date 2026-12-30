import { type AgentStandardRunOptions } from '../../../../vendor/cbc-core/node/index.js';
import { type WecomBotLive } from './wecom-bot-live';
/** Per-turn stream ownership exposed to tools running inside the current async context. */
export interface WecomStreamTurnContext {
    readonly chatId: string;
    /** True until the owning turn finishes and calls `close()`. */
    isActive(): boolean;
    /** Stage pure text to be emitted only if the model produces no visible text. */
    setFallbackText(text: string): void;
}
/** Host-side handle for closing a streamed turn and reading any buffered fallback once. */
export interface WecomStreamTurnHandle {
    readonly chatId: string;
    takeFallbackText(): string | undefined;
    close(): void;
}
/** Create an isolated ownership scope for a single streamed WeCom turn. */
export declare function createWecomStreamTurn(chatId: string): {
    handle: WecomStreamTurnHandle;
    context: WecomStreamTurnContext;
};
/** Execute `fn` with `context` bound as the active streamed WeCom turn. */
export declare function runWithWecomStreamTurn<T>(context: WecomStreamTurnContext, fn: () => T): T;
/** Return the active streamed turn context only when it owns the exact `chatId`. */
export declare function getActiveWecomStreamTurn(chatId: string): WecomStreamTurnContext | undefined;
/** Only the host which received the callback holds the stream transport. */
export declare function startWecomWorkerStream(jobId: string, live: WecomBotLive, onError: (error: unknown) => void): {
    id: string;
    cancel(): void;
};
type OnResult = NonNullable<AgentStandardRunOptions['onResult']>;
/** Attach only to the exact result admitted for this inbox message. */
export declare function runWecomWorkerStream(id: string, jobId: string, replyEnvelope: string, run: (envelope: string, onResult?: OnResult) => Promise<void>): Promise<void>;
export {};
