import type { ReadSessionOptions, SessionKey, SessionSnapshot, SessionStore } from './types';
export declare function readStoredSessionGoal(sessionId: string, options: ReadSessionOptions): Promise<import("../../vendor/cbc-shared/node/index.js").SessionGoalState | null>;
/** Read a durable conversation without starting or resuming an Agent runtime. */
export declare function readSession(session: string | SessionKey, options?: ReadSessionOptions): Promise<SessionSnapshot | null>;
export declare function readSessionRequestIds(sessionId: string, options?: ReadSessionOptions, localSessionStore?: SessionStore): Promise<Set<string> | null>;
