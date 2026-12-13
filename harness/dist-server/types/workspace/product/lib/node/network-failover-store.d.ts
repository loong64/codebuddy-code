import { type ConfigFetchAttemptOptions, type NetworkFailoverRuntime } from '../common/network-failover-runtime.js';
import type { FallbackAddressConfig } from './network-address/types.js';
export type FailoverFileMode = 'disabled' | 'shadow' | 'active';
export interface FailoverFileHealth {
    failures: number[];
    failedRecoveryCount: number;
    lastFailureAt?: number;
    lastSuccessAt?: number;
    openUntil?: number;
}
export interface FailoverFileSnapshot {
    schemaVersion: 1;
    mode: FailoverFileMode;
    trustedOrigins: string[];
    capabilities: {
        configFailover: boolean;
        chatPreselect: boolean;
    };
    fallbackAddresses: FallbackAddressConfig;
    circuit: {
        failureWindowMs: number;
        infraFailureThreshold: number;
        openDurationMs: number;
        failedProbeBackoffMs: readonly number[];
    };
    health: Record<string, FailoverFileHealth>;
    updatedAt: number;
}
export interface FailoverFilePolicy {
    mode: FailoverFileMode;
    trustedOrigins: readonly string[];
    capabilities?: Partial<FailoverFileSnapshot['capabilities']>;
    fallbackAddresses?: FallbackAddressConfig;
    circuit?: Partial<FailoverFileSnapshot['circuit']>;
}
export type FailoverFileOperation = 'config.fetch' | 'chat.stream';
export declare function getFailoverJsonPath(): string;
export declare function getConfigFetchCooldownPath(): string;
export declare function resetFailoverFileForTests(): void;
export declare function readFailoverFile(): FailoverFileSnapshot | undefined;
export declare function writeFailoverFile(input: {
    policy?: FailoverFilePolicy;
    health?: Record<string, FailoverFileHealth>;
    now?: number;
}): FailoverFileSnapshot | undefined;
export declare function writeFailoverPolicy(policy: FailoverFilePolicy, now?: number): FailoverFileSnapshot | undefined;
export declare function selectFailoverOrigin(originalOrigin: string, operation: FailoverFileOperation, now?: number): {
    mode: FailoverFileMode;
    selectedOrigin: string;
    reason: string;
};
export declare function recordFailoverOutcome(url?: string, error?: unknown, now?: number): void;
export declare function executeFailoverConfigOperation<T>(execution: {
    originalOrigin: string;
    send(origin: string, timeoutMs: number, options?: ConfigFetchAttemptOptions): Promise<T>;
    deadlineMs?: number;
    now?: () => number;
}): Promise<T>;
export declare function pinFailoverChatOrigin(requestUrl?: string): string;
export declare function isActiveConfigFailover(): boolean;
export declare function readConfigFetchFailureAt(): number;
export declare function markConfigFetchFailure(at?: number): void;
export declare function clearConfigFetchFailure(): void;
export declare const fileNetworkFailoverRuntime: NetworkFailoverRuntime;
