import { type Session } from '../../vendor/cbc-core/node/index.js';
type Child = Pick<Session, 'id'> & Partial<Pick<Session, 'agentPurpose' | 'meta'>>;
/** Observe the spawned child, including background work, without waiting on attribution in the runner. */
export declare function notePluginAgentStart(child: Child, action?: string, ownerId?: string, toolCallId?: string): void;
/** Retry starts share a child until its execution settles; a later resume can start a fresh pair. */
export declare function notePluginAgentEnd(child: Child | undefined, status: string | undefined): void;
export {};
