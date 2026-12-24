import { type SessionManager as SessionManagerContract } from '../../vendor/cbc-core/node/index.js';
import { Logger } from '../../workspace/telemetry/lib/common/index.js';
import { type SecurityReviewGate as SecurityReviewGateContract } from '../security-review/protocol';
import { type SensitiveProtectionAuditAction, type SensitiveProtectionAuditDetail } from '../utils/security-audit-log';
import { type SandboxCenterPort as SandboxCenterPortInterface, type SensitiveApprovalPort as SensitiveApprovalPortInterface, type SensitiveDecisionMediation as SensitiveDecisionMediationInterface, type SensitiveReviewDecision, type SensitiveReviewRequest, type WbdlpSwitchStateReader as WbdlpSwitchStateReaderInterface } from './sensitive-content-protocol';
export declare class SensitiveDecisionMediationImpl implements SensitiveDecisionMediationInterface {
    protected sandboxCenterPort?: SandboxCenterPortInterface;
    protected approvalPort?: SensitiveApprovalPortInterface;
    protected logger?: Logger;
    protected securityReviewGate?: SecurityReviewGateContract;
    protected sessionManager?: SessionManagerContract;
    protected wbdlpSwitchStateReader?: WbdlpSwitchStateReaderInterface;
    protected readonly sessionGrants: import("./sensitive-session-grants").SensitiveSessionGrants;
    private readonly failureAuditKeys;
    /** Stores only opaque request identities. Sensitive plaintext never enters this cache. */
    private readonly deniedDecisionScopes;
    /** Serializes post-detection egress decisions within one model turn. */
    private readonly egressDecisionTails;
    /** Coalesces concurrent ingress dialogs without caching denial or timeout decisions. */
    private readonly pendingIngressApprovals;
    /** Reuses the first interactive ingress choice for the rest of one ToolCall. */
    private readonly toolCallIngressApprovals;
    review(request: SensitiveReviewRequest): Promise<SensitiveReviewDecision>;
    private getUnifiedApprovalState;
    private resolveDetectionTimeoutMs;
    private reviewWithState;
    private acquireEgressDecision;
    private requestApproval;
    private requestApprovalWithoutToolCallReuse;
    private automaticProtectionEgressGrantKey;
    private deletePendingIngressApproval;
    private logReviewSafely;
    private failOpen;
    private approvalTimedOut;
    protected auditSensitiveProtection(action: SensitiveProtectionAuditAction, request: SensitiveReviewRequest, detail?: Omit<SensitiveProtectionAuditDetail, 'sessionId' | 'toolCallId' | 'source' | 'direction'>): void;
    private auditFailure;
    private logReview;
    private allowAndProtect;
    private registerAutomaticProtectionGrants;
    private filterAutomaticProtectionEgress;
    private filterSessionOriginal;
    private reuseSessionProtection;
    private getToolCallIngressApproval;
    private rememberToolCallIngressApproval;
    private forgetToolCallIngressApproval;
    private toolCallIngressApprovalKey;
    private pruneToolCallIngressApprovals;
    private allowedChoicesForDetection;
    private grantSessionId;
    private createAllowAndProtectDecision;
    private isValidDetection;
    private isInterceptedDetection;
    private isMaskedDetection;
    /**
     * masked 决策的 entries 结构校验。tool-result 与多 item 路径都依赖 entries 做
     * plaintext→cipher 的字段级替换（权威替换源），结构不完整（enabled 非 true、
     * plaintext/cipher 缺失或相等、id/cipher 重复）时替换会 no-op 或错配、明文残留，
     * 一律按不可用处理（调用方 fail-close）。
     */
    private validMaskEntries;
    /**
     * 截断的 mask 映射补拉：用 center 回传的被截条目 id（truncatedEntryIds）经
     * query_entry_list 按 id 分批补回完整 cipher 条目，与已返回 entries 去重合并后再逐字段替换。
     * 补拉失败、条目冲突或无法补全所有条目（并发删除等异常）返回 undefined，由调用方兜底。
     */
    private refetchTruncatedMaskEntries;
    /**
     * 分批按 id 补拉被截断条目：center 的 query_entry_list 对集合过滤走无分页全量返回，
     * 需将单次响应控制在客户端 8 MiB IPC 行缓冲以内；若单批仍因响应超缓冲失败且批次 > 1，
     * 自动二分拆批重试，避免单条超大密文拖垮整批。
     */
    private queryTruncatedMaskEntriesInBatches;
    private queryTruncatedMaskEntryBatch;
    private isResponseBufferLimitError;
    private isCleanDetection;
    private isUnsupportedDetection;
    private cancelled;
    private accessDenied;
    private approvalTimedOutDecision;
    private protectionFailed;
    private getDeniedDecisionScopeReason;
    private rememberDeniedDecisionScope;
    private deniedDecisionScopeKey;
    private pruneDeniedDecisionScopes;
    private dlpIntercepted;
    private deny;
}
