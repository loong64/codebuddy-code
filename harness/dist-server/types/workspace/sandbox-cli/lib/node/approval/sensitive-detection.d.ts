import { type SandboxRuleContext } from '../../common/sandbox-rule-context.js';
import type { ManagedCipherEntry } from '../cipher/cipher-entry-policy.js';
export type CipherEntry = ManagedCipherEntry;
export type SensitiveDetectionMode = 'forward' | 'reverse';
export type SensitiveApprovalDecision = 'deny' | 'allow_plaintext' | 'allow_cipher';
export interface SensitiveDetectionPolicy {
    plaintext: string;
    askOptions: SensitiveApprovalDecision[];
}
export interface SensitiveCipherHit {
    cipher: string;
    plaintext: string;
}
export type SensitiveDetectionOutcome = {
    kind: 'clean';
} | {
    kind: 'detected';
    detectionRef: string;
    ruleContext?: SandboxRuleContext;
    ruleMatches?: Array<{
        plaintext: string;
        ruleContext: SandboxRuleContext;
    }>;
    plaintexts: string[];
    /** 无可用密文条目的命中，仅作疑似提示展示，不参与加密/替换。 */
    unprotectablePlaintexts?: string[];
    /** Matched rule names safe to present in approval UI. */
    ruleNames?: string[];
    /** Only an explicit true allows the "allow and protect" choice. */
    canProtect?: boolean;
    /** Center-normalized approval options for each detected plaintext. */
    policies?: SensitiveDetectionPolicy[];
    /** Optional redacted summary safe to present in approval UI. */
    maskedSummary?: string;
    /** Reverse detection hits returned by sandbox-center; absent for forward detection. */
    cipherHits?: SensitiveCipherHit[];
} | {
    kind: 'unsupported';
    code: string;
}
/**
 * DLP 直连（wbdlp，263 规则）命中拦截：center 已判定 intercept，直接 deny 不弹框。
 * `message` 为 wbdlp 返回的拦截文案，进对话流 UI 展示。
 */
 | {
    kind: 'intercepted';
    message: string;
}
/**
 * DLP 直连命中脱敏：center 已用 cipher 可逆加密生成脱敏后完整 prompt（maskedContent），
 * 消费方据此直接替换用户输入、不弹审批框。cipher 条目已由 center 落库 + 记 session 授权。
 * `entries` 为本次落库/复用的 cipher 条目（含最终密文），供前端挂载敏感保护元数据
 * （protectionId/plaintext/cipher）以支持点击还原明文；老 center 不回传时缺省。
 */
 | {
    kind: 'masked';
    maskedContent: string;
    detectionRef: string;
    entries?: CipherEntry[];
    /** maskEntries 被 center 截断（映射不完整）：依赖 entries 做逐字段替换的路径需先按 truncatedEntryIds 补拉完整映射。 */
    entriesTruncated?: boolean;
    /** 被截断条目的 id 列表（供 queryEntries 按 id 补拉完整映射）。 */
    truncatedEntryIds?: string[];
};
export interface SandboxCenterPort {
    detectSensitiveContent(request: {
        source: {
            kind: 'text';
            content: string;
        };
        correlation: {
            sessionId: string;
            originalToolCallId?: string;
            stage: 'user-input' | 'tool-result' | 'egress';
        };
        detectMode?: SensitiveDetectionMode;
        /** 可选单次 IPC 检测超时（毫秒）；未传时沿用底层客户端默认 4s，仅企业 DLP 场景显式传 65s。 */
        timeoutMs?: number;
        signal?: AbortSignal;
    }): Promise<SensitiveDetectionOutcome>;
    notifyEncryptionChoice(request: {
        detectionRef: string;
        plaintexts: string[];
        sessionId: string;
        signal?: AbortSignal;
    }): Promise<{
        entries: CipherEntry[];
    }>;
    queryEntries(request: {
        plaintexts?: string[];
        ciphertexts?: string[];
        /** 按条目 id 精确查询（截断条目补拉映射用）。与 plaintexts/ciphertexts 互斥。 */
        ids?: string[];
        sessionId: string;
        signal?: AbortSignal;
    }): Promise<CipherEntry[]>;
}
export declare function excludeDetectedPlaintexts(detection: Extract<SensitiveDetectionOutcome, {
    kind: 'detected';
}>, excludedPlaintexts: readonly string[]): Extract<SensitiveDetectionOutcome, {
    kind: 'detected';
}>;
