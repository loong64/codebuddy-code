import { type BrokerRecord } from '../../../common/center-protocol.generated.js';
import type { SecurityCenterFileRule } from '../../../common/rule-config.js';
import type { SafeDeleteReportEvent } from '../../safe-delete/safe-delete-report.js';
export type BrokerRequester = 'injected-agent' | 'node-shim' | 'python-shim' | 'safe-delete-shim' | 'toybox-shim' | 'broker-cli' | 'unknown';
/** 按 requestId 格式推断 Broker 请求方，仅用于日志归因。 */
export declare function brokerRequesterOf(requestId: string | undefined): BrokerRequester;
export declare function brokerRecordRequestId(record: BrokerRecord): string | undefined;
/** 放行类文件操作的审计投影条目。 */
export interface BrokerAllowedFileAudit {
    action: 'allow-listed' | 'auto-approved' | 'ask-matched' | 'approved';
    operation: 'read' | 'write' | 'delete';
    path: string;
    matchedRule?: string;
}
/**
 * 将 Center Broker 放行记录投影为文件安全审计条目。
 *
 * 拦截类记录经 mapBrokerRecordsToFileBlockRecords 进审批流，由宿主在裁决时落审计；
 * 放行类不进审批流，缺少这层投影就不会留下任何审计痕迹。
 */
export declare function mapBrokerRecordsToAllowedFileAudits(records: readonly BrokerRecord[] | undefined, orderedFileRules?: readonly SecurityCenterFileRule[]): BrokerAllowedFileAudit[];
/** 将 Center 成功的 trash delete 记录投影为 Agent safe-delete 事件。 */
export declare function mapBrokerRecordsToSafeDeleteEvents(records: readonly BrokerRecord[] | undefined): SafeDeleteReportEvent[];
/** Center Broker 上报的批量删除阈值拦截摘要，字段与 safe-delete bulk guard 同构。 */
export interface BrokerBulkDeleteConfirmInfo {
    count: number;
    threshold: number;
    scope: 'turn';
    targets: string[];
    targetCount: number;
}
/** 将 Center Broker 的批量删除阈值拦截记录投影为宿主确认卡输入。 */
export declare function mapBrokerRecordsToBulkDeleteConfirm(records: readonly BrokerRecord[] | undefined): BrokerBulkDeleteConfirmInfo | undefined;
/** 将 Center 成功的原生 unlink/rmdir 删除路径投影给批准重跑跳过（如首跑删空并 rmdir 的目录）。 */
export declare function mapBrokerRecordsToNativeDeletedPaths(records: readonly BrokerRecord[] | undefined): string[];
