import { type Session } from '../../vendor/cbc-core/node/index.js';
import type { FileChangeArtifact, FileChangeSnapshot } from './file-change-artifact';
export interface FileChangeCommitObservation {
    toolCallId: string;
    toolName: string;
    artifact: FileChangeArtifact;
    rawInput?: Record<string, unknown>;
    committedAt: number;
}
export interface FileChangeCommitObserver {
    session: Session;
    expectedToolCall: object;
    accept(change: FileChangeCommitObservation): void;
}
interface RequestFileChangeObserver {
    requestId: string;
    accept(snapshot: FileChangeSnapshot): void;
}
/** Observe only committed writes of one admitted request, without retaining tool input in history. */
export declare function observeRequestFileChanges(session: Session, requestId: string, accept: RequestFileChangeObserver['accept']): () => boolean;
/** Capture the request before the mutation. A stale callback cannot borrow the next request. */
export declare function requestFileChangeObserver(session: Session): RequestFileChangeObserver['accept'] | undefined;
/** 只绑定真实目标调用，不扩大到 Session 或子 Agent。 */
export declare function withFileChangeCommitObserver<T>(observer: FileChangeCommitObserver, execute: () => T): T;
export declare function hasFileChangeCommitObserver(session: Session, toolCall: object | undefined): boolean;
/** 写入已完成；观察异常不能改写原工具结果。 */
export declare function observeCommittedFileChange(session: Session, toolCall: object | undefined, change: FileChangeCommitObservation): void;
export {};
