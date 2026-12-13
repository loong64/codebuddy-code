import type { DecisionRecord } from '../../common/protocol.generated.js';
import type { FileApprovalScope } from '../../common/sandbox-rule-context.js';
import type { SandboxCenterClient } from '../center/sandbox-center-client.js';
import type { SandboxRuleSyncService } from './sandbox-rule-sync-service.js';
export interface ResolvedFileApprovalScope {
    targetPath: string;
    scope: FileApprovalScope & {
        directory: string;
    };
}
/** 输入必须来自当前审批的文件裁决；返回值仅用于展示和提交 Center 复核。 */
export declare function resolveFileApprovalScope(targetPath: string, operation: FileApprovalScope['operation']): Promise<ResolvedFileApprovalScope | undefined>;
export interface FileApprovalContext {
    sandboxSessionId: string;
    targetPath: string;
    generation: number;
    scope: FileApprovalScope;
    targets?: ResolvedFileApprovalScope[];
}
/** 目标已由 resolveFileApprovalScope 规范化：非目录且为字面路径时可写精确文件规则。 */
export declare function isExactFileApprovalTarget(targetPath: string, directory: string, platform?: NodeJS.Platform): boolean;
export declare function resolveExecutionDirectoryApproval(service: SandboxRuleSyncService | undefined, sessionId: string | undefined, records: readonly DecisionRecord[], options: {
    eligible: boolean;
    hasCommandAsk: boolean;
    hasNetworkAsk: boolean;
    client?: SandboxCenterClient;
}): Promise<FileApprovalContext | undefined>;
export declare function resolveToolDirectoryApproval(service: SandboxRuleSyncService | undefined, sessionId: string | undefined, targetPath: string, operation: 'read' | 'write', matchedPattern: string | undefined, platform: NodeJS.Platform, logger: {
    info?(message: string): void;
}): Promise<(FileApprovalContext & ResolvedFileApprovalScope) | undefined>;
