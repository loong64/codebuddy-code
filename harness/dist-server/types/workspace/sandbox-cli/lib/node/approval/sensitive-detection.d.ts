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
        sessionId: string;
        signal?: AbortSignal;
    }): Promise<CipherEntry[]>;
}
export declare function excludeDetectedPlaintexts(detection: Extract<SensitiveDetectionOutcome, {
    kind: 'detected';
}>, excludedPlaintexts: readonly string[]): Extract<SensitiveDetectionOutcome, {
    kind: 'detected';
}>;
