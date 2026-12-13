import { type IpcMessage, type JsonValue, type SandboxCommand } from '../../common/protocol.generated.js';
import { DEFAULT_SANDBOX_CLI_CONFIG, type SandboxCliClient, type SandboxCliClientConfig, type SandboxCliRequestContext, type SandboxCliReverseListenerOptions } from '../../common/sandbox-cli-client-contract.js';
export { DEFAULT_SANDBOX_CLI_CONFIG };
export type { SandboxCliClient, SandboxCliClientConfig, SandboxCliReverseListenerOptions, SandboxCliRequestContext, } from '../../common/sandbox-cli-client-contract.js';
/** sandbox-cli 失败响应携带的结构化错误码（与 Rust 侧 `types.rs` 的 `ERR_*` 对齐）。 */
export declare const SANDBOX_CLI_ERROR_CODE: {
    /**
     * 未分类错误：失败响应**不带** `errorCode` 字段
     * （`error.errorCode === undefined`），不是某个具体数值。
     * 判断请用 `=== undefined`。
     */
    readonly UNCLASSIFIED: undefined;
    /** 可执行文件在沙箱可见 PATH 中不存在。 */
    readonly EXECUTABLE_NOT_FOUND: 5;
    /** center 规则快照不可用，RunExecutable fail-closed 拒绝执行。 */
    readonly CENTER_SNAPSHOT_UNAVAILABLE: -2010;
    /** 获批执行的 token 不可用，宿主可回退本地执行。 */
    readonly TOKEN_UNAVAILABLE: -2011;
    /** token 专属代理/桥接不可用。 */
    readonly TOKEN_PROXY_UNAVAILABLE: -2012;
    /**
     * 流式请求被顶层禁运**同步拒绝**（仅 Linux 预检路径）。
     *
     * 语义：命令命中禁运程序，**进程从未启动**——响应里既没有 `processId`，
     * 也不会有 `ProcessExit`。`data.decisionRecords` 携带拒绝原因。
     */
    readonly TOP_LEVEL_FORBIDDEN: -2013;
};
/**
 * sandbox-cli 的失败响应。
 *
 * 改造前 `success:false` 只 `reject(new Error(message.error))`，把 `errorCode`
 * 与 `data` 一并丢掉——宿主导不出错误类别，也拿不到顶层禁运的
 * `decisionRecords`。全部有语义的失败都应抛出本类。
 */
export declare class SandboxCliResponseError extends Error {
    readonly command: string;
    /** Rust 侧结构化错误码；`undefined` = 未分类（不携带）。 */
    readonly errorCode?: number | undefined;
    /** 失败响应携带的 `data`（如顶层禁运的 `{ decisionRecords }`）。 */
    readonly data?: JsonValue | undefined;
    constructor(message: string, command: string, 
    /** Rust 侧结构化错误码；`undefined` = 未分类（不携带）。 */
    errorCode?: number | undefined, 
    /** 失败响应携带的 `data`（如顶层禁运的 `{ decisionRecords }`）。 */
    data?: JsonValue | undefined);
}
export interface SandboxCliClientLogger {
    info?(message: string): void;
    error?(message: string): void;
}
export type SandboxCliReverseListener = (message: IpcMessage) => void | Promise<void>;
export declare function isSandboxCLIConnectTimeoutError(error: unknown): boolean;
export declare function createSandboxCliClient(logger?: SandboxCliClientLogger): SandboxCliClient;
export declare function resolveSandboxCliIpcPath(address: string, platform?: NodeJS.Platform): string;
/** sandbox-cli NDJSON client shared by agent-cli and daemon runtimes. */
export declare class SandboxCliClientImpl implements SandboxCliClient {
    protected logger: SandboxCliClientLogger | undefined;
    private _connected;
    private _messageCounter;
    private _socket;
    private _lineBuffer;
    /** 最近一次收到任意 IPC 报文的时刻（心跳的第二证据，见 getLastInboundAtMs）。 */
    private _lastInboundAtMs;
    private _config;
    private readonly _pendingRequests;
    private _reverseRequestHandler?;
    private readonly _reverseListeners;
    private readonly _disconnectListeners;
    constructor(logger?: SandboxCliClientLogger);
    protected setLogger(logger: SandboxCliClientLogger): void;
    connect(config: SandboxCliClientConfig): Promise<void>;
    disconnect(): Promise<void>;
    isConnected(): boolean;
    sendRequest<T = JsonValue>(sessionId: string, command: SandboxCommand, data?: JsonValue, context?: SandboxCliRequestContext<T>): Promise<T>;
    getPendingConversationRequestIds(): string[];
    onReverseRequest(handler: (message: IpcMessage) => Promise<JsonValue | undefined>): void;
    addReverseListener(options: SandboxCliReverseListenerOptions, handler: SandboxCliReverseListener): () => void;
    onDisconnect(handler: () => void): () => void;
    ping(): Promise<void>;
    /** 最近一次收到报文的时间；断连后清空，避免陈旧时间戳让死亡判定被推迟。 */
    getLastInboundAtMs(): number | undefined;
    private _tryConnect;
    private _onSocketData;
    private _handleMessage;
    private _sendResponse;
    private _rejectAllPending;
    private _cleanupSocket;
    private _handleDisconnect;
    private _fireDisconnectListeners;
}
