import type { AtRestFailureCategory } from './contract.js';
import type { WithFileLock } from './protected-file-store.js';
export type AtRestFailureOperation = 'read' | 'write' | 'migrate' | 'bootstrap';
export type AtRestProcessRole = 'main' | 'daemon' | 'cbc' | 'sidecar' | 'prewarm';
export interface AtRestFailureInput {
    resourceId: string;
    adapter: string;
    operation: AtRestFailureOperation;
    category: AtRestFailureCategory;
}
export type AtRestFailureSelector = Pick<AtRestFailureInput, 'resourceId' | 'adapter' | 'operation'>;
export interface AtRestFailureRegistryOptions {
    configDir: string;
    processRole: AtRestProcessRole;
    withFileLock: WithFileLock;
    logger: {
        warn(message: string): void;
        info?(message: string): void;
    };
    now?: () => number;
}
export declare function createExternalAtRestResourceId(target: string): string;
export declare class AtRestFailureRegistry {
    readonly filePath: string;
    private readonly configDir;
    private readonly logger;
    private readonly now;
    private readonly processRole;
    private readonly withFileLock;
    private operationTail;
    constructor(options: AtRestFailureRegistryOptions);
    record(input: AtRestFailureInput): Promise<void>;
    clear(selector: AtRestFailureSelector): Promise<void>;
    clearOrdered(selector: AtRestFailureSelector): Promise<void>;
    shouldRetry(selector: AtRestFailureSelector, now?: number): Promise<boolean>;
    shouldRetrySync(selector: AtRestFailureSelector, now?: number): boolean;
    hasFailureSync(selector: AtRestFailureSelector): boolean;
    private recordNow;
    private clearNow;
    private shouldRetryNow;
    private enqueue;
    private readRegistry;
    private parseRegistry;
    private writeRegistry;
    private retryDelay;
    private validateInput;
    private validateSelector;
    private safeWarn;
    private safeInfo;
}
