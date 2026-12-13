import { type OpenSessionRequest, type OpenSessionResponse } from '../../common/protocol.generated.js';
import { type SandboxCliClient, type SandboxCliClientLogger } from './sandbox-cli-client.js';
export interface SandboxCliLifecycleRuntimeOptions {
    client: SandboxCliClient;
    stopProcess: () => Promise<void>;
    logger?: SandboxCliClientLogger;
    initialReadyGeneration?: number;
}
export interface SandboxCliLifecycleOpenOptions {
    sessionId: string;
    workingDir: string;
    startProcess: () => Promise<string>;
    markSessionEstablished?: () => void;
    connectTimeoutMs?: number;
    onStartExit?: (listener: (reason: Error) => void) => () => void;
    onHandshake?: () => void;
    onOpenSession?: () => void;
    /** Runs after connect, before OpenSession and readiness publication (also on restart). */
    prepareOpenSession?: () => Promise<Pick<OpenSessionRequest, 'box'>>;
}
/**
 * Shared process/session handshake used by host adapters.
 *
 * The host still owns process discovery and product-specific startup options.
 * This runtime owns the IPC connect, OpenSession, ping, close, and readiness
 * generation that must stay identical across hosts.
 */
export declare class SandboxCliLifecycleRuntimeImpl {
    private readonly options;
    private openedSessionId;
    private readyGeneration;
    constructor(options: SandboxCliLifecycleRuntimeOptions);
    openSession(options: SandboxCliLifecycleOpenOptions): Promise<OpenSessionResponse>;
    closeSession(): Promise<void>;
    ping(): Promise<void>;
    getClient(): SandboxCliClient;
    getOpenedSessionId(): string | undefined;
    getReadyGeneration(): number;
}
export { SandboxLifecycleRecovery } from './sandbox-lifecycle-recovery.js';
