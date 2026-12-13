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
    /**
     * 该次启动是否仍是当前轮次。为 false 时本次启动已过期（被更新的一轮取代），
     * 不得再 connect / 发 OpenSession / 发布 generation——否则过期轮次会覆盖
     * 新一轮写回的 generation，审批与 MCP 手里的代次随之错位（#204524）。
     */
    isCurrent?: () => boolean;
}
/** 启动在过程中被更新一轮取代；不是故障，调用方按"本轮作废"处理即可。 */
export declare class SandboxStartupSupersededError extends Error {
    constructor();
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
    /** 最近一次收到 sandbox-cli 报文的时刻；host 用它给心跳超时做二次判据。 */
    getLastInboundAtMs(): number | undefined;
    getClient(): SandboxCliClient;
    getOpenedSessionId(): string | undefined;
    getReadyGeneration(): number;
}
export { SandboxLifecycleRecovery } from './sandbox-lifecycle-recovery.js';
