import type { Session } from '../../vendor/cbc-core/node/index.js';
import type { FileChangeArtifact } from './file-change-artifact';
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
/** 只绑定真实目标调用，不扩大到 Session 或子 Agent。 */
export declare function withFileChangeCommitObserver<T>(observer: FileChangeCommitObserver, execute: () => T): T;
export declare function hasFileChangeCommitObserver(session: Session, toolCall: object | undefined): boolean;
/** 写入已完成；观察异常不能改写原工具结果。 */
export declare function observeCommittedFileChange(session: Session, toolCall: object | undefined, change: FileChangeCommitObservation): void;
