import type { DecisionRecord } from '../../common/protocol.generated.js';
import type { FileBlockRecord } from '../policy/records/decision-record-projection.js';
/** Approval/audit presentation only. Access decisions belong to Sandbox Center. */
export type RiskLevel = 'low' | 'medium' | 'unknown' | 'high';
export type SandboxExecutionMode = 'default' | 'bypass';
export interface FilePolicyMatch {
    pathPattern: string;
    level: RiskLevel;
    /** Legacy audit labels; the native matchRule still determines the verdict. */
    source?: 'builtin' | 'user-allowlist' | 'user-blocklist';
}
export interface RiskAssessment {
    record: FileBlockRecord;
    level: RiskLevel;
    matchedRule?: FilePolicyMatch;
}
export interface FilePolicyClassification {
    autoApprove: RiskAssessment[];
    needsApproval: RiskAssessment[];
    denied: RiskAssessment[];
    /** Kept for the existing audit DTO; command rules no longer downgrade file policy. */
    commandAllowDowngradedCount: number;
}
export type BrokeredFileOperation = 'read' | 'write' | 'delete';
export type BrokeredFileDecision = 'grant-token' | 'host-op' | 'deny' | 'prompt' | 'sandbox';
export interface BrokeredFileAccessDecision {
    /** Original Center verdict, carried unchanged into post-exec attribution. */
    decisionRecord?: DecisionRecord;
    decision: BrokeredFileDecision;
    operation: BrokeredFileOperation;
    path: string;
    normalisedPath: string;
    level: RiskLevel;
    matchedRule?: FilePolicyMatch;
}
