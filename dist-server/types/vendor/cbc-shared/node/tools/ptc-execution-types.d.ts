/** 可重放内容仅含安全纯 JSON；大内容引用同会话的标准 tool-results 存储。 */
export type PtcReplayContent = {
    state: 'available' | 'protected';
    value: unknown;
    ref?: never;
} | {
    state: 'available' | 'protected';
    ref: PtcReplayContentRef;
    value?: never;
} | {
    state: 'withheld' | 'unavailable' | 'quotaExceeded';
    value?: never;
    ref?: never;
};
export interface PtcReplayContentRef {
    key: string;
    bytes: number;
    sha256: string;
    mediaType: 'application/json';
}
export interface PtcExecutionError {
    state: 'available' | 'protected' | 'withheld' | 'unavailable';
    message?: string;
}
export interface PtcExecutionOutcome {
    exitCode?: number;
    signal?: string;
    errorCode?: string;
    error?: PtcExecutionError;
}
export type PtcExecutionStatus = 'succeeded' | 'failed' | 'cancelled' | 'denied';
/** 内存中分段采集，正常调用只在最终 result 中持久化执行事实。 */
export type PtcExecutionDetails = {
    state: 'not_started';
} | {
    state: 'pending';
    startedAt: number;
    input: PtcReplayContent;
} | (PtcExecutionOutcome & {
    state: 'settled';
    startedAt: number;
    endedAt: number;
    durationMs: number;
    status: PtcExecutionStatus;
    input: PtcReplayContent;
});
export interface PtcCallData {
    callId: string;
    name: string;
    requestedAt: number;
    input: PtcReplayContent;
}
export type PtcResultData = PtcExecutionOutcome & {
    callId: string;
    name: string;
    status: PtcExecutionStatus;
    hasExecution: boolean;
    deliveryKind: 'returned' | 'threw' | 'denied';
    output: PtcReplayContent;
    execution: PtcExecutionDetails;
};
export interface PtcRecordingGap {
    event: 'recording/gap';
    data: {
        reason: string;
        omittedCount: number;
        callId?: string;
    };
}
export type PtcTwoStageFact = {
    event: 'tool/call';
    data: PtcCallData;
} | {
    event: 'tool/result';
    data: PtcResultData;
}
/** 仅 final result 之后才观察到 producer 结束时补写，不是正常第三阶段。 */
 | {
    event: 'tool/execution-settled';
    data: {
        callId: string;
        name: string;
        execution: Extract<PtcExecutionDetails, {
            state: 'settled';
        }>;
    };
} | PtcRecordingGap;
export type PtcLegacyFact = {
    event: 'tool/requested';
    data: {
        callId: string;
        name: string;
        input?: PtcReplayContent;
    };
} | {
    event: 'tool/call';
    data: {
        callId: string;
        name: string;
        executionStartedAt: number;
        input?: PtcReplayContent;
    };
} | {
    event: 'tool/result';
    data: PtcExecutionOutcome & {
        callId: string;
        status: PtcExecutionStatus;
        executionEndedAt: number;
        durationMs: number;
    };
} | {
    event: 'tool/delivered';
    data: PtcExecutionOutcome & {
        callId: string;
        status: PtcExecutionStatus;
        hasExecution: boolean;
        deliveryKind?: 'returned' | 'threw' | 'denied';
        output?: PtcReplayContent;
    };
} | PtcRecordingGap;
export interface PtcExecutionEnvelope {
    type: 'ptc-execution';
    id: string;
    sessionId: string;
    storeId?: string;
    streamId: string;
    seq: number;
    timestamp: number;
    source: {
        conversationRequestId: string;
        modelMessageId?: string;
        messageEntryId?: string;
    };
    replOrigin: {
        containerToolCallId: string;
        sequence?: number;
        codeMode: 'ptc';
    };
    agentRelation?: {
        agentId?: string;
        parentSessionId?: string;
        parentToolCallId?: string;
    };
}
export type PtcExecutionLine = PtcExecutionEnvelope & ((PtcLegacyFact & {
    version: 2 | 3;
}) | (PtcTwoStageFact & {
    version: 4;
}));
export interface PtcExecutionPage {
    events: PtcExecutionLine[];
    unsupported: unknown[];
    recordingIncomplete: boolean;
    nextOffset: number;
    hasMore: boolean;
}
export interface PtcExecutionWriter {
    readonly state: 'enabled' | 'disabled' | 'unavailable';
    appendExecutionEvents(events: PtcExecutionLine[]): Promise<void>;
    /** 已安全化正文入队前外置，避免队列持有多份大结果。 */
    storeContent?(content: PtcReplayContent): Promise<PtcReplayContent>;
}
/** 白名单校验防止宿主将完整 ToolResult 塞回精简日志；v2 元数据可读且不补造内容。 */
export declare function isPtcExecutionLine(value: unknown): value is PtcExecutionLine;
/** 校验回放引用，不接受绝对路径或非本能力生成的标准结果 key。 */
export declare function isPtcReplayContentRef(value: unknown): value is PtcReplayContentRef;
/** 文件解析后或宿主事件边界的 JSON 预算，禁止非 JSON 原型与访问器。 */
export declare function isPtcReplayJson(value: unknown): boolean;
//# sourceMappingURL=ptc-execution-types.d.ts.map