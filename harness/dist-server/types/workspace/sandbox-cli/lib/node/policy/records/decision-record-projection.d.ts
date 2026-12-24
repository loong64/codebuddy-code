import type { DecisionRecord, JsonValue } from '../../../common/protocol.generated.js';
import { type FileBlockReason, type FileBlockRecord, normalizeFileBlockPath } from './file-block-record.js';
export { type BrokerAllowedFileAudit, type BrokerBulkDeleteConfirmInfo, brokerRecordRequestId, type BrokerRequester, brokerRequesterOf, mapBrokerRecordsToAllowedFileAudits, mapBrokerRecordsToBulkDeleteConfirm, mapBrokerRecordsToNativeDeletedPaths, mapBrokerRecordsToSafeDeleteEvents, } from './broker-audit-projection.js';
export { type BrokerFileEvidenceItem, hasBrokerExecPolicyCommandDeny, mapBrokerRecordsToDecisionRecords, mapBrokerRecordsToFileBlockRecords, mapBrokerRecordsToFileEvidence, mergeBrokerFileEvidence, } from './broker-record-projection.js';
export { type FileBlockReason, type FileBlockRecord, normalizeFileBlockPath };
export type NetworkBlockReason = 'whitelist' | 'blacklist' | 'loopback' | 'http_intercept_block' | 'http_intercept_ask' | 'malicious' | 'runtime_decision' | 'default_allow' | 'default_deny' | 'center_deny' | 'center_ask' | 'network_strict' | 'dlp';
export interface NetworkBlockRecord {
    host: string;
    port?: number;
    scheme: string;
    actionMask: number;
    options: string[];
    command?: string;
    raw?: JsonValue;
    reason?: NetworkBlockReason;
}
export interface DecisionRecordBlockProjection {
    fileBlockRecords: FileBlockRecord[];
    networkBlockRecords: NetworkBlockRecord[];
    unmappedDecisionRecords: DecisionRecord[];
}
export declare function decisionReasonOf(record: DecisionRecord): string | undefined;
/** Derive denial annotations from projected evidence; preserves the Shell execution filtering contract. */
export declare function deriveSandboxDenial(input: {
    exitCode: number | null;
    fileBlockRecords?: readonly FileBlockRecord[];
    hasNetworkBlocks: boolean;
    /** Exit code 0 is the final result; see `SandboxAttributionInput.zeroExitIsFinal`. */
    zeroExitIsFinal?: boolean;
}, logger?: {
    info?: (message: string) => void;
}): {
    sandboxDenied?: true;
    sandboxBlockedPaths?: string[];
};
/** 将 Center 权威 DecisionRecord 投影为宿主兼容的文件/网络拦截视图。 */
export declare function mapDecisionRecordsToBlockRecords(records: readonly DecisionRecord[] | undefined): DecisionRecordBlockProjection;
