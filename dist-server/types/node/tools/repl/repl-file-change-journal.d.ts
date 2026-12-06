import type { AgentInputItem } from '../../../vendor/cbc-shared/node/index.js';
import { type DataFs } from '../../data-fs';
import type { JournalReadFile } from './repl-journal-bounded-read';
export type { JournalReadFile } from './repl-journal-bounded-read';
export declare const REPL_FILE_CHANGE_PAGE_BYTES: number;
export declare const REPL_FILE_CHANGE_SCAN_BYTES: number;
export interface ReplFileChangesRef {
    version: 1;
    containerToolCallId: string;
    sessionId: string;
    requestId: string;
    journalId: string;
    recording: 'available' | 'disabled' | 'unavailable';
    recordingIncomplete?: boolean;
}
interface ReplFileChangeIdentity {
    toolCallId: string;
    name: string;
    sequence: number;
    startedAt: number;
}
export type ReplFileChangeRecord = ReplFileChangeIdentity & ({
    type: 'committed';
    item: AgentInputItem;
    patchState?: 'available' | 'omitted' | 'unavailable';
    status?: never;
    cancelled?: never;
    error?: never;
} | {
    type: 'outcome';
    status: 'completed' | 'failed';
    cancelled?: boolean;
    error?: string;
    item?: never;
    patchState?: never;
} | {
    type: 'withheld';
    patchState?: 'withheld';
    item?: never;
    status?: never;
    cancelled?: never;
    error?: never;
});
export declare function readReplFileChangesRef(value: unknown, containerToolCallId?: string): ReplFileChangesRef | undefined;
/** 路径仅由已验证宿主作用域派生，引用中的 journalId 不是读权限。 */
export declare function replFileChangeJournalDir(ref: ReplFileChangesRef, cwd: string): string;
export declare function createReplFileChangesRef(sessionId: string, requestId: string, containerToolCallId: string): ReplFileChangesRef;
/** 每条记录为有界独立页；header 只在完整页落盘后发布，不随调用数增大。 */
export declare class ReplFileChangeJournal {
    private readonly ref;
    private readonly fs;
    private readonly dir;
    private pages;
    private incomplete;
    private initialized;
    constructor(ref: ReplFileChangesRef, cwd: string, fs?: DataFs);
    append(record: ReplFileChangeRecord): Promise<boolean>;
    hasRecords(): boolean;
    markIncomplete(): Promise<void>;
    private writePrivate;
    private writeHeader;
}
/** 仅读取被选中外层历史引用的固定页视图；损坏只降级该容器。 */
export declare function readReplFileChangeJournal(ref: ReplFileChangesRef, cwd: string, readFile: JournalReadFile, signal?: AbortSignal, selectedPages?: readonly number[]): AsyncGenerator<ReplFileChangeRecord, boolean>;
