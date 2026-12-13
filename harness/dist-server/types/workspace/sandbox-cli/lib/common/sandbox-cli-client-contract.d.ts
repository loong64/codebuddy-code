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
    /**
     * 最近一次从 sandbox-cli 收到任意 IPC 报文（响应或反向事件）的时间。
     *
     * 心跳判活的第二证据：Ping 的超时计时器与响应跑在同一条 JS 事件循环上，
     * 主线程被模型流/大量子 agent 打满时，timer 会被饿住、响应也会晚到——
     * 单次 Ping 超时不能证明进程死亡（#204524）。连接断开后清空。
     */
    getLastInboundAtMs?(): number | undefined;
}
export declare const DEFAULT_SANDBOX_CLI_CONFIG: SandboxCliClientConfig;
