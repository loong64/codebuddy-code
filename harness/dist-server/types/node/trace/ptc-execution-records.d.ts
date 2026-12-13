import { type Session } from '../../vendor/cbc-core/node/index.js';
import { type SensitiveUserInputReview as Review } from '../sensitive-content/sensitive-content-protocol';
export interface PtcExecutionSource {
    sourceConversationRequestId: string;
    sourceConversationMessageId?: string;
    sourceMessageEntryId?: string;
    containerCallId: string;
}
/** 只排空日志 I/O；关闭宽限不等待工具 Promise，更不限制用户问答。 */
export declare function flushPtcExecution(session: Session, timeoutMs?: number): Promise<void>;
export declare function getPtcExecutionCall(session: Session, callId: string | undefined): PtcExecutionCall | undefined;
/** 正常两阶段：请求入参 → 最终结果。执行起止和 producer 状态在内存采集并合入结果。 */
export declare class PtcExecutionCall {
    private readonly session;
    readonly callId: string;
    private readonly toolName;
    private readonly sequence?;
    private readonly review?;
    private readonly stream;
    private readonly source;
    private executionStartedAt?;
    private startedMono?;
    private returnedAlready;
    private finished;
    private deliveredStatus?;
    private deliveredOutcome?;
    private effectiveInput;
    private deliveredContent?;
    private producer?;
    private finalWrite?;
    private finalExecutionPending;
    get recordingEnabled(): boolean;
    constructor(session: Session, callId: string, toolName: string, source: PtcExecutionSource, sequence?: number | undefined, review?: Review | undefined);
    private capture;
    prepareRequested(value?: unknown): Promise<void>;
    prepareInput(value: unknown): Promise<void>;
    startPrepared(): void;
    private outcome;
    returned(value: unknown): Promise<void>;
    threw(error: unknown): Promise<void>;
    private settled;
    result(value: unknown): Promise<void>;
    finish(reply: {
        error?: string;
        denied?: string;
    }, cancelled?: boolean): Promise<void>;
    private finishResult;
}
