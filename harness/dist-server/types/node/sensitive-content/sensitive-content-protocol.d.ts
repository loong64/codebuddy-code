import type { SandboxRuleContext } from '../../workspace/agent-client-protocol/lib/common/index.js';
import type { SensitiveCipherProtectionItem as PackageSensitiveCipherProtectionItem, SensitiveCipherProtectionMetadata as PackageSensitiveCipherProtectionMetadata, SensitivePlaintextProtectionItem as PackageSensitivePlaintextProtectionItem, SensitivePlaintextProtectionMetadata as PackageSensitivePlaintextProtectionMetadata, SensitiveProtectionItem as PackageSensitiveProtectionItem, SensitiveProtectionMetadata as PackageSensitiveProtectionMetadata } from '../../workspace/sandbox-cli/lib/node/cipher/cipher-entry-policy.js';
import type { CipherEntry, SandboxCenterPort as SharedSandboxCenterPort } from '../../workspace/sandbox-cli/lib/node/approval/sensitive-detection.js';
export declare const SensitiveDecisionMediation: unique symbol;
export declare const SensitiveContentMediation: unique symbol;
export declare const SensitiveToolEgressGuard: unique symbol;
export declare const SensitiveEgressReusePolicy: unique symbol;
export declare const SensitiveModelBoundary: unique symbol;
export declare const SensitiveProtectionPolicy: unique symbol;
export declare const WbdlpSwitchStateReader: unique symbol;
export declare const SandboxCenterPort: unique symbol;
export declare const SensitiveApprovalPort: unique symbol;
export declare const SensitiveUserInputReview: unique symbol;
export declare const SENSITIVE_ACCESS_DENIED_CODE = "sensitive_access_denied";
export declare const SENSITIVE_APPROVAL_TIMEOUT_CODE = "sensitive_approval_timeout";
export declare const SENSITIVE_PROTECTION_FAILED_CODE = "sensitive_protection_failed";
export declare const SENSITIVE_DLP_INTERCEPTED_CODE = "sensitive_dlp_intercepted";
export declare const SENSITIVE_APPROVAL_TIMEOUT_MESSAGE: string;
export declare const SENSITIVE_PROTECTION_FAILED_MESSAGE: string;
export declare const SENSITIVE_ACCESS_DENIED_PLACEHOLDER: string;
export declare const SENSITIVE_APPROVAL_TIMEOUT_PLACEHOLDER: string;
export declare const SENSITIVE_PROTECTION_FAILED_PLACEHOLDER: string;
export declare const SENSITIVE_DLP_INTERCEPTED_PLACEHOLDER: string;
export type SensitiveApprovalChoice = 'allow-original' | 'allow-and-protect' | 'allow-execution' | 'deny';
export interface SensitiveInspectionSource {
    kind: 'text';
    content: string;
}
/**
 * `review()` 可接受的来源。
 *
 * 不含 `'open'`：文件读取的敏感检测已由 decide_file 升 ask 覆盖，ReadOpen 复检
 * 链路在 #120356 被主动废弃，Center 的 read-open 审批只走 SensitiveApprovalPort。
 */
export type SensitiveReviewSource = 'bash' | 'powershell' | 'model-request' | 'mcp-tool' | 'web-search' | 'web-fetch' | 'view-image' | 'http-hook';
/** 审批链路来源：比 review 多一个只由 Center 回调产生的 `'open'`。 */
export type SensitiveApprovalSource = SensitiveReviewSource | 'open';
export interface SensitiveReviewRequest {
    direction: 'ingress' | 'egress';
    source: SensitiveReviewSource;
    inspectionSource: SensitiveInspectionSource;
    /** Ingress lifecycle stage used for Sandbox correlation and diagnostics. */
    detectionStage?: 'user-input' | 'tool-result';
    allowedChoices: SensitiveApprovalChoice[];
    sessionId: string;
    /**
     * Optional logical conversation scope used only for in-process approval
     * reuse. Sandbox Center requests and approval routing still use sessionId.
     */
    grantSessionId?: string;
    /** Current logical user request; used only to suppress repeated denial dialogs in-process. */
    decisionScopeId?: string;
    /** Stable, non-sensitive destination identity used to reuse an egress decision in one turn. */
    destinationKey?: string;
    /**
     * Plaintext values from narrowly trusted outbound fields that may reuse a prior
     * automatic-protection decision. The mediation layer still verifies each value against
     * its session-local automatic-protection fingerprint before suppressing egress approval.
     */
    automaticProtectionEgressCandidates?: readonly string[];
    toolCallId?: string;
    /** 本次检测文本由几条 user 消息拼接；mask 的 maskedContent 是整体脱敏，仅单条时可整体替换。 */
    inspectionItemCount?: number;
    /**
     * 调用方依赖完整 entries 做逐字段替换（如多模态/数组 content、多 item、tool-result）。
     * 截断时必须补拉并校验完整性，补拉不全或 entries 结构非法一律 fail-close 拦截。
     * 注意：若未截断但旧 Center 未下发 entries（放行仅带 maskedContent），下游不得跳过保护，
     * 必须用 maskedContent 整体替换正文或直接 withhold。
     */
    requireCompleteEntries?: boolean;
    signal?: AbortSignal;
    /** 仅受控持久展示要求确认检测；其他调用保持原服务故障策略。 */
    requireConfirmedDetection?: boolean;
    /** Historical caller preference; service failures currently fail-open for availability. */
    detectionFailureMode?: 'open' | 'closed';
    /** Do not allow a detected request to continue with only a protected subset. */
    requireCompleteProtection?: boolean;
    /**
     * Historical model-request content is protected without reopening an approval dialog.
     * All other review paths remain interactive by default.
     */
    approvalMode?: 'interactive' | 'automatic-protection';
}
export type SensitiveReviewDecision = {
    kind: 'pass';
} | {
    kind: 'allow-original';
} | {
    kind: 'allow-and-protect';
    entryIds: string[];
    entries: CipherEntry[];
    ruleNames?: string[];
} | {
    kind: 'allow-execution';
} | {
    kind: 'deny';
    code: string;
    safeMessage: string;
    /** Plaintexts withheld after a denial or approval timeout; never serialize or log them. */
    deniedPlaintexts?: string[];
}
/**
 * DLP 直连命中脱敏：center 已生成脱敏后完整 prompt，消费方据此直接替换用户输入、
 * 不弹审批框。与 allow-and-protect 的 entries 映射不同，maskedContent 是整体替换。
 * `entries` 为本次落库/复用的 cipher 条目，供历史回放挂载敏感保护元数据；在多 item、
 * 单条多模态（`requireCompleteEntries`）与 tool-result 场景同时是**字段级替换的权威源**——
 * 契约要求：条目完整覆盖本次命中、每条 enabled=true 且 plaintext/cipher 非空、
 * cipher≠plaintext、id 不重复，且每条 plaintext 必须完整落在单条被检消息内（不跨拼接边界）；
 * 任一不满足时消费方按 fail-close 处理。
 * 当 `entries` 为空且未截断（旧 Center 降级）时，下游不得跳过保护，必须用 `maskedContent`
 * 整体替换正文或直接 withhold。
 */
 | {
    kind: 'masked';
    maskedContent: string;
    entries?: CipherEntry[];
    entriesTruncated?: true;
};
export interface SensitiveDecisionMediation {
    review(request: SensitiveReviewRequest): Promise<SensitiveReviewDecision>;
}
export interface SensitiveUserInputReviewRequest {
    sessionId: string;
    grantSessionId?: string;
    decisionScopeId?: string;
    /** Tool call whose result is being admitted; used to reuse its first ingress approval. */
    toolCallId?: string;
    /** 本次检测文本由几条 user 消息拼接；mask 的 maskedContent 是整体脱敏，仅单条时可整体替换。 */
    inspectionItemCount?: number;
    /**
     * 调用方依赖完整 entries 做逐字段替换（如多模态/数组 content、多 item、tool-result）。
     * 截断时必须补拉并校验完整性，补拉不全或 entries 结构非法一律 fail-close 拦截。
     * 注意：若未截断但旧 Center 未下发 entries（放行仅带 maskedContent），下游不得跳过保护，
     * 必须用 maskedContent 整体替换正文或直接 withhold。
     */
    requireCompleteEntries?: boolean;
    inspectionContent: string;
    detectionStage?: 'user-input' | 'tool-result';
    signal?: AbortSignal;
    /** 仅受控持久展示要求检测服务确认，失败不得当作 clean。 */
    requireConfirmedDetection?: boolean;
    /** 检测无法确认时的处理方式；默认 open，受控展示入口应使用 closed。 */
    detectionFailureMode?: 'open' | 'closed';
    /**
     * 审批模式。设为 'automatic-protection' 时，跳过用户弹窗直接走静默加密路径。
     * 由内置凭据工具的 sensitiveResultPolicy 驱动，经 SensitiveHistoryAdmissionProcessor 设置。
     */
    approvalMode?: 'interactive' | 'automatic-protection';
}
export type SensitiveUserInputReviewDecision = {
    kind: 'allow';
    /** Entries selected by "allow and protect", applied only at history admission. */
    entries?: CipherEntry[];
    ruleNames?: string[];
    /** DLP 直连脱敏结果：脱敏后完整 prompt，直接替换用户输入；entries 为本次落库条目，供挂元数据。 */
    maskedContent?: string;
    /** 单条纯文本降级保留 maskedContent 时标记 entries 已被截断，禁止下游拿残缺 entries 做字段级替换。 */
    entriesTruncated?: true;
} | {
    kind: 'deny';
    code: string;
    safeMessage: string;
};
export interface SensitiveUserInputReview {
    review(request: SensitiveUserInputReviewRequest): Promise<SensitiveUserInputReviewDecision>;
}
export declare class SensitiveUserInputBlockedError extends Error {
    readonly code: string;
    readonly safeMessage: string;
    readonly name = "SensitiveUserInputBlockedError";
    constructor(code: string, safeMessage: string);
}
export declare class SensitiveApprovalTimeoutError extends Error {
    readonly name = "SensitiveApprovalTimeoutError";
    constructor();
}
export type SensitiveCipherProtectionItem = PackageSensitiveCipherProtectionItem;
export type SensitiveCipherProtectionMetadata = PackageSensitiveCipherProtectionMetadata;
export type SensitivePlaintextProtectionItem = PackageSensitivePlaintextProtectionItem;
export type SensitivePlaintextProtectionMetadata = PackageSensitivePlaintextProtectionMetadata;
export type SensitiveProtectionItem = PackageSensitiveProtectionItem;
export type SensitiveProtectionMetadata = PackageSensitiveProtectionMetadata;
export interface ToolEgressReviewRequest {
    sessionId: string;
    /** Logical conversation id shared with the ingress automatic-protection record. */
    grantSessionId?: string;
    toolCallId?: string;
    source: 'web-search' | 'web-fetch' | 'view-image' | 'mcp-tool' | 'http-hook' | 'bash' | 'powershell';
    /** Final business fields that are about to leave the local process. */
    inspectionContent: string;
    /** Current logical user request; grants never cross this boundary. */
    decisionScopeId?: string;
    /** Stable, non-sensitive target identity, for example an origin or MCP tool name. */
    destinationKey?: string;
    signal?: AbortSignal;
}
/** Internal projection after the trusted reuse policy has evaluated the outbound request. */
export interface ResolvedToolEgressReviewRequest extends ToolEgressReviewRequest {
    /**
     * Values selected by a trusted policy for possible automatic-protection reuse. The
     * mediation layer still requires a matching session-local automatic-protection record.
     */
    automaticProtectionEgressCandidates?: readonly string[];
}
export type ToolEgressDecision = {
    kind: 'allow';
} | {
    kind: 'deny';
    code: string;
    safeMessage: string;
};
export interface SensitiveContentMediation {
    authorizeToolEgress(request: ResolvedToolEgressReviewRequest): Promise<ToolEgressDecision>;
}
export interface SensitiveToolEgressGuard {
    authorize(request: ToolEgressReviewRequest): Promise<ToolEgressDecision>;
}
/** Selects narrowly trusted outbound values that may reuse automatic protection provenance. */
export interface SensitiveEgressReusePolicy {
    resolveCandidates(request: ToolEgressReviewRequest): Promise<readonly string[] | undefined> | readonly string[] | undefined;
}
export interface SensitiveProtectionPolicy {
    isEnabled(request: {
        sessionId?: string;
        signal?: AbortSignal;
    }): Promise<boolean>;
}
/**
 * 企业 DLP 场景开关读取器。
 *
 * 语义：**企业版** 且 `wbdlp.sqlite` 场景开关 `gatewayOn || promptOn` 任一为 true
 * 时返回 true（即「DLP 策略 ok」）；其余情况（非企业版、无 uid、库读取失败）返回
 * false。与 `workbuddy-server/src/security-center/service.ts` 的
 * `createEnterpriseDlpSwitchReader`（返回 `{gatewayOn, promptOn}`，此处取其
 * `gatewayOn || promptOn`）口径一致，仅此处不要求调用方已持有 uid。
 */
export interface WbdlpSwitchStateReader {
    isEnterpriseDlpSwitchOn(request?: {
        signal?: AbortSignal;
        /** 本会话上游透传的企业身份（account 缺失时的第一级回退，env 仅作第二级）。 */
        sessionIdentity?: {
            uid?: string;
            enterpriseId?: string;
        };
    }): Promise<boolean>;
}
export type SensitiveToolCallReviewInputProjection = {
    status: 'projected';
    localInput: unknown;
    reviewerInput: unknown;
} | {
    status: 'incomplete';
};
export interface SensitiveModelBoundary {
    /** Register available item-local mappings; unmapped historical values stay encrypted. */
    protectRequest<Body>(request: {
        sessionId: string;
        body: Body;
        ciphertexts?: readonly string[];
        entries?: ReadonlyArray<Readonly<CipherEntry>>;
        signal?: AbortSignal;
    }): Promise<Body>;
    /** Decorate a session-bound model with incremental response restoration. */
    wrapModel<T>(model: T, sessionId: string, captureReviewInput?: boolean): T;
    /** Return the existing model-safe projection for one restored Tool Call, if any. */
    getToolCallReviewInputProjection(sessionId: string, toolCallId: string): SensitiveToolCallReviewInputProjection | undefined;
}
export type { CipherEntry, SensitiveDetectionMode, SensitiveApprovalDecision, SensitiveDetectionPolicy, SensitiveCipherHit, SensitiveDetectionOutcome } from '../../workspace/sandbox-cli/lib/node/approval/sensitive-detection.js';
export interface SensitiveApprovalPort {
    requestApproval(request: {
        detectionRef: string;
        ruleContext?: SandboxRuleContext;
        direction: SensitiveReviewRequest['direction'];
        source: SensitiveApprovalSource;
        allowedChoices: SensitiveApprovalChoice[];
        sessionId: string;
        toolCallId?: string;
        /** Opaque HMAC key used to reuse allow-original across worker restarts. */
        originalGrantKey?: string;
        plaintexts: string[];
        ruleNames?: string[];
        maskedSummary?: string;
        destinationKey?: string;
        assistedMode?: 'risk_hint';
        signal?: AbortSignal;
    }): Promise<SensitiveApprovalChoice>;
    /**
     * Best-effort registration over the existing permission transport. Hosts that implement
     * this method must resolve it without surfacing a user approval prompt.
     */
    registerAutomaticProtectionGrant?(request: {
        sessionId: string;
        grantKey: string;
        signal?: AbortSignal;
    }): Promise<void>;
}
export type SandboxCenterPort = SharedSandboxCenterPort;
