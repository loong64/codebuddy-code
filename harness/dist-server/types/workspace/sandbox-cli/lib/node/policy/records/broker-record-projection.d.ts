import { type BrokerRecord } from '../../../common/center-protocol.generated.js';
import type { DecisionRecord } from '../../../common/protocol.generated.js';
import { type FileBlockRecord } from './file-block-record.js';
export type BrokerRecordPayload = Record<string, unknown>;
export declare function parseBrokerJsonObject(value: unknown): BrokerRecordPayload | undefined;
export declare function brokerRecordPayloadString(payload: BrokerRecordPayload, key: string): string | undefined;
export declare function brokerFileOperationBlocks(record: BrokerRecord, payload: BrokerRecordPayload): FileBlockRecord[];
export interface BrokerFileEvidenceItem {
    readonly block?: FileBlockRecord;
    readonly decision?: DecisionRecord;
}
/** Whether Broker records include an explicit Center `exec_policy` `cmd/execute/deny` verdict (excluding forbidden programs). */
export declare function hasBrokerExecPolicyCommandDeny(records: readonly BrokerRecord[] | undefined): boolean;
/** Project Broker records into block/decision pairs so merge can preserve their association. */
export declare function mapBrokerRecordsToFileEvidence(records: readonly BrokerRecord[] | undefined): BrokerFileEvidenceItem[];
/** 将 Center Broker 记录投影为 Agent 兼容的文件 block 记录。 */
export declare function mapBrokerRecordsToFileBlockRecords(records: readonly BrokerRecord[] | undefined): FileBlockRecord[];
/** Adapt Center Broker verdicts to the shared decision envelope without evaluating rules. */
export declare function mapBrokerRecordsToDecisionRecords(records: readonly BrokerRecord[] | undefined): DecisionRecord[];
/**
 * 把 Broker 证据并入 sandbox-cli 已投影的 Center 证据，消除同一条裁决的重复。
 *
 * Center 决策在 `sandbox-execution-handle` 构造 ShellResult 时就已投影成
 * `source='decision_record'` 的块，Broker 记录随后另经 queryRecords 取回；同一次
 * 文件操作两路都留痕时，纯追加会让同一路径在审批卡片里出现两次
 * （`classifyCenterFileBlocks` 按块逐条产出审批项）。
 *
 * 判定同一条裁决要求路径、actionMask、以及「是否可授权」三者全同：options 为空
 * 编码的是 deny，非空是 ask/prompt，两者不可合并，否则会把 deny 证据静默换成
 * 可授权项。命中时用 Broker 块替换 Center 投影块（Broker 是执行侧权威），并
 * 保留已有 Center 原决策的 `detectionId` 与 `sensitiveItems`；仅无敏感字段的普通
 * cli_synthesized 询问可由同路径、同操作的 Broker center_rule 询问替代，且已有
 * 规则身份字段必须与 Broker 一致，缺失或冲突时保留原记录。
 *
 * 只负责合并证据本身；`sandboxDenied` 与 `sandboxBlockedPaths` 由随后的
 * `_enrichResult` 按过滤后的块统一推导（它会剔除 forbidden-program 与
 * process-exec 这类不可授权记录），此处不要抢先写，否则两处口径会打架。
 */
export declare function mergeBrokerFileEvidence(result: {
    fileBlockRecords?: FileBlockRecord[];
    decisionRecords?: DecisionRecord[];
}, evidence: readonly BrokerFileEvidenceItem[]): void;
