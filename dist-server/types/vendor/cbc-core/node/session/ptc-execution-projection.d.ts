import type { PtcExecutionEnvelope, PtcExecutionLine, PtcExecutionOutcome, PtcExecutionStatus, PtcReplayContent, PtcResultData } from '../../../cbc-shared/node/index.js';
export interface PtcExecutionProjection {
    callId: string;
    name?: string;
    containerToolCallId: string;
    sessionId: string;
    identity: PtcExecutionEnvelope & {
        version: number;
    };
    request?: {
        input?: import('../../../cbc-shared/node/index.js').PtcReplayContent;
        timestamp: number;
    };
    execution?: PtcExecutionOutcome & {
        state: 'not_started' | 'pending' | 'settled';
        startedAt?: number;
        endedAt?: number;
        durationMs?: number;
        status?: PtcExecutionStatus;
        input?: PtcReplayContent;
    };
    delivery?: Omit<PtcResultData, 'name' | 'execution'> & {
        timestamp: number;
    };
    /** 未看到 v4 result 时，call 只能证明请求存在，不能确认实际执行。 */
    hasExecution?: boolean;
    state: 'running' | 'awaitingDelivery' | 'terminalStateMissing' | 'delivered';
    recordingIncomplete: boolean;
}
/** v2/v3 四阶段与 v4 两阶段只读归一，不伪造持久事件，不重放副作用。 */
export declare function projectPtcExecution(events: readonly PtcExecutionLine[], options?: {
    activeContainers?: readonly {
        sessionId: string;
        containerToolCallId: string;
        streamId: string;
    }[];
    messageEntryIds?: ReadonlySet<string>;
}): PtcExecutionProjection[];
//# sourceMappingURL=ptc-execution-projection.d.ts.map