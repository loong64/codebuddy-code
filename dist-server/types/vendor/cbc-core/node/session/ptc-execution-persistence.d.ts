import { type PtcExecutionPage, type PtcExecutionWriter, type PtcReplayContentRef } from '../../../cbc-shared/node/index.js';
export declare const PTC_LINE_MAX_BYTES: number;
export interface ExecutionQuota {
    bytes?: number;
}
interface WriterOptions {
    filePath: string;
    rootFilePath: string;
    sessionId: string;
    storeId?: string;
    state: () => PtcExecutionWriter['state'];
    quota: ExecutionQuota;
    withLock: <T>(operation: () => Promise<T>) => Promise<T>;
    writeLines: (lines: string[]) => Promise<void>;
    saveContent?: (text: string) => Promise<PtcReplayContentRef>;
}
/** storage-only writer：锁、重试和回滚仍由原 SessionStore 独占。 */
export declare function createPtcExecutionWriter(options: WriterOptions): PtcExecutionWriter;
/** 会话删除时只清理其私有执行附件，不删除其他 Session/子任务目录。 */
export declare function removePtcExecutionArtifacts(file: string): Promise<'deleted' | 'already_missing'>;
/** 字节游标分页扫描原转录，坏行和未知版本不挤占模型历史，也不伪造终态。 */
export declare function readPtcExecutionPage(file: string, identity: {
    sessionId: string;
    storeId?: string;
}, opts?: {
    offset?: number;
    limit?: number;
}): Promise<PtcExecutionPage>;
export {};
//# sourceMappingURL=ptc-execution-persistence.d.ts.map