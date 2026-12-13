import { type Session } from '../../../vendor/cbc-core/node/index.js';
import type { FunctionCallItem } from '../../../vendor/cbc-shared/node/index.js';
import { type DataFs } from '../../data-fs';
import { type SensitiveUserInputReview as Review } from '../../sensitive-content/sensitive-content-protocol';
import type { FileChangeCommitObserver } from '../file-change-observation';
import type { ToolResult } from '../tool-protocol';
import { type ReplFileChangesRef } from './repl-file-change-journal';
export interface ReplFileChangeLease {
    observer: FileChangeCommitObserver;
    settle(result?: ToolResult, error?: unknown): void;
}
/** PTC cell 的展示所有者；不写主历史、不接管标准取消补账。 */
export declare class ReplFileChangeCollector {
    private readonly session;
    private readonly ref;
    private readonly journal;
    private readonly calls;
    private readonly committedIds;
    private queue;
    private pendingBytes;
    private bodyBytes;
    private closed;
    private cancelled;
    private readonly source;
    private readonly review;
    private readonly grantSessionId;
    private readonly previewAbort;
    private readonly runSignal?;
    private readonly cancelPreview;
    constructor(session: Session, containerToolCallId: string, source?: Record<string, unknown>, options?: {
        review?: Review;
        fs?: DataFs;
        cwd?: string;
        maxBodyBytes?: number;
        maxPendingBytes?: number;
    });
    private readonly maxBodyBytes;
    private readonly maxPendingBytes;
    getReference(): ReplFileChangesRef;
    hasCommit(callId: string): boolean;
    beginActualCall(call: FunctionCallItem, sequence: number, startedAt: number): ReplFileChangeLease | undefined;
    stopAdmission(cancelled?: boolean): void;
    finish(cleanup: boolean, timeoutMs?: number): Promise<ReplFileChangesRef>;
    private enqueue;
    private commit;
    private persistCommit;
    private identity;
    private item;
    private emit;
    private finalize;
}
