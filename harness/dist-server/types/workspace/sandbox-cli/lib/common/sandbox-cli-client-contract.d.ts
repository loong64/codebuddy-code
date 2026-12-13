import type { IpcMessage, JsonValue, SandboxCommand } from './protocol.generated.js';
export interface SandboxCliClientConfig {
    sessionId: string;
    address: string;
    connectTimeoutMs?: number;
    requestTimeoutMs?: number;
    heartbeatIntervalMs?: number;
    heartbeatTimeoutMs?: number;
    autoReconnect?: boolean;
    maxReconnectAttempts?: number;
    /** 管道就绪重试间隔，默认 10ms。 */
    connectRetryIntervalMs?: number;
    /** 当前启动进程退出时中止连接重试。 */
    onStartExit?: (listener: (reason: Error) => void) => () => void;
}
export interface SandboxCliReverseListenerOptions {
    commands: string[];
}
export interface SandboxCliRequestContext<T> {
    conversationRequestId?: string;
    timeoutMs?: number;
    /**
     * Synchronous setup after a successful response, before resolving the Promise
     * or dispatching the next wire message. Use this to register handles for
     * immediately following events. Runs in the caller's async context;
     * a thrown error rejects the request.
     * Returning undefined deliberately excludes async callbacks.
     */
    onResponse?: (response: T) => undefined;
}
export interface SandboxCliClient {
    connect(config: SandboxCliClientConfig): Promise<void>;
    disconnect(): Promise<void>;
    isConnected(): boolean;
    sendRequest<T = JsonValue>(sessionId: string, command: SandboxCommand, data?: JsonValue, context?: SandboxCliRequestContext<T>): Promise<T>;
    getPendingConversationRequestIds(): string[];
    onReverseRequest(handler: (message: IpcMessage) => Promise<JsonValue | undefined>): void;
    addReverseListener(options: SandboxCliReverseListenerOptions, handler: (message: IpcMessage) => void | Promise<void>): () => void;
    onDisconnect(handler: () => void): () => void;
    ping(): Promise<void>;
}
export declare const DEFAULT_SANDBOX_CLI_CONFIG: SandboxCliClientConfig;
