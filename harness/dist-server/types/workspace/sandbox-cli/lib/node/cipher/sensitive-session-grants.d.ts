import type { ManagedCipherEntry } from './cipher-entry-policy.js';
/**
 * Remembers explicit ingress choices for the lifetime of this process. Grants
 * are isolated by logical session ID and never persist the sensitive plaintext
 * itself.
 */
export declare class SensitiveSessionGrants {
    private readonly resolveFingerprintSecret?;
    private readonly fallbackFingerprintSecret;
    constructor(resolveFingerprintSecret?: (() => Buffer | undefined) | undefined);
    private readonly sessions;
    /**
     * Trusted automatic-protection provenance is deliberately separate from user grants.
     * Recording it must never suppress a foreground ingress approval; it is consumed only by
     * explicitly opted-in egress destinations.
     */
    private readonly automaticProtectionSessions;
    private readonly executionSessions;
    /** Builds stable per-value opaque fingerprints for subset comparisons. */
    fingerprintPlaintexts(sessionId: string, plaintexts: readonly string[]): string[];
    /** Builds an order-independent opaque cache key whose value does not contain plaintext. */
    fingerprintPlaintextSet(sessionId: string, plaintexts: readonly string[]): string;
    /** Builds a worker-stable key used only for automatic-protection egress reuse. */
    fingerprintAutomaticProtection(sessionId: string, plaintext: string): string;
    filterOriginal(sessionId: string, plaintexts: readonly string[]): string[];
    hasAllProtected(sessionId: string, plaintexts: readonly string[]): boolean;
    filterProtected(sessionId: string, plaintexts: readonly string[]): string[];
    matchesAllProtected(sessionId: string, entries: ReadonlyArray<Readonly<ManagedCipherEntry>>): boolean;
    rememberOriginal(sessionId: string, plaintexts: readonly string[]): void;
    rememberProtected(sessionId: string, entries: ReadonlyArray<Readonly<ManagedCipherEntry>>): void;
    rememberAutomaticallyProtected(sessionId: string, entries: ReadonlyArray<Readonly<ManagedCipherEntry>>): void;
    filterAutomaticallyProtected(sessionId: string, plaintexts: readonly string[]): string[];
    hasAllExecution(sessionId: string, decisionScopeId: string | undefined, destinationKey: string | undefined, plaintexts: readonly string[]): boolean;
    rememberExecution(sessionId: string, decisionScopeId: string | undefined, destinationKey: string | undefined, plaintexts: readonly string[]): void;
    clearSession(sessionId: string): void;
    forget(sessionId: string, plaintexts: readonly string[]): void;
    private remember;
    private touchSession;
    private touchExecutionSession;
    private executionFingerprint;
    private fingerprint;
    private fingerprintSecret;
}
