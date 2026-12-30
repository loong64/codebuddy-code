import type { Mods } from '../../vendor/cbc-plugins/node/index.js';
export interface MainRequestMeta {
    readonly requestId: string;
    readonly turnId?: string;
    readonly model: string;
}
/** Record a main-agent request body (Chat Completions or Responses) for `session`. */
export declare function captureMainRequest(session: object, body: unknown, meta: MainRequestMeta): void;
/** The main agent's latest request of `session`, or `null` before its first one. */
export declare function readMainRequest(session: object, options: {
    readonly includeSchemas: boolean;
}): Mods.SessionRequestSnapshot | null;
