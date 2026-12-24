import type { Session } from '../../vendor/cbc-core/node/index.js';
export declare function recordSessionReset(previousSessionId: string, newSessionId: string): void;
/**
 * 宿主显式 session/load 或 session/resume 重新打开某个会话后，清掉它自己作为旧会话的跳转记录，
 * 避免后续管线变动误读过期的重置目标（同时保留指向它的上游链，使链尾仍落在当前会话）。
 */
export declare function clearSessionReset(sessionId: string): void;
/** 沿重置链走到最新的会话 id；未被重置过返回 undefined。 */
export declare function latestResetTarget(sessionId: string): string | undefined;
export declare function isResultPipelineClosed(session: Session | undefined): boolean;
export declare function sessionResetError(sessionId: string, newSessionId?: string): Error;
