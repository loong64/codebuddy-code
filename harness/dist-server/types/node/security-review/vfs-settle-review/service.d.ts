import { type AgentService, type Session } from '../../../vendor/cbc-core/node/index.js';
import type { RuleAction, VfsChangeKind, VfsConflict, VfsTypeChange } from '../../../workspace/sandbox-cli/lib/common/center-protocol.generated.js';
export interface VfsSettleInputEntry {
    hostPath: string;
    kind: VfsChangeKind;
    isDir: boolean;
    copySize?: number;
    hostSize?: number;
    conflict: VfsConflict;
    verdict: RuleAction;
    unsupported?: string;
    renamedFrom?: string;
    renamedTo?: string;
    mutationPreview?: string;
    type?: string;
    linkTarget?: string;
    typeChange?: VfsTypeChange;
}
export interface VfsSandboxReviewTarget {
    id: string;
    type: 'file-rule-ask';
    operation: 'write' | 'delete' | 'rename';
    kind: VfsChangeKind;
    path: string;
    isDirectory?: boolean;
    entryType?: string;
    linkTarget?: string;
    typeChange?: VfsTypeChange;
    renamedFrom?: string;
    copySize?: number;
    hostSize?: number;
    mutationPreview?: string;
    groupedFileCount?: number;
    samplePaths?: readonly string[];
    memberPaths: readonly string[];
}
export interface VfsEntrySecurityDecision {
    hostPath: string;
    decision: 'allow' | 'deny';
    reason: string;
}
export interface VfsSettleReviewSummary {
    assistedMode: 'manual' | 'silent' | 'risk_hint';
    backupEnabled: boolean;
    decisions: VfsEntrySecurityDecision[];
    reviewerStatus: 'reviewed' | 'skipped' | 'unavailable';
    credit?: number;
    durationMs?: number;
}
export interface ReviewVfsSettleChangesInput {
    agentService?: Pick<AgentService, 'runReviewerOneTime'>;
    logger?: {
        info(message: string): void;
    };
    entries: readonly VfsSettleInputEntry[];
    backupEnabled: boolean;
    assistedMode?: 'manual' | 'silent' | 'risk_hint';
    callerSession?: Session;
    reasonLanguage?: 'zh-CN' | 'en';
    signal?: AbortSignal;
    timeoutMs?: number;
}
export declare function isSensitiveSecurityPath(hostPath: string): boolean;
/** 提取无冲突 ask 叶子目标；超过 32 条时聚合同目录同类型文件，链接与敏感路径独立单列。 */
export declare function buildVfsSandboxReviewTargets(entries: readonly VfsSettleInputEntry[]): VfsSandboxReviewTarget[];
export declare function parseVfsSandboxReviewOutput(output: string, expectedIds: ReadonlySet<string>): Map<string, {
    id: string;
    decision: 'allow' | 'deny';
    reason: string;
}> | undefined;
export declare function reviewVfsSettleChanges(input: ReviewVfsSettleChangesInput): Promise<VfsSettleReviewSummary>;
