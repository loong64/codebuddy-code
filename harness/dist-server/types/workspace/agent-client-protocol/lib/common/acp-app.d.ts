/**
 * 官方 ACP SDK 2.x app API 之上的连接装配层。
 *
 * SDK 2.x 移除了 `AgentSideConnection` / `ClientSideConnection` 等废弃连接类，
 * 只保留 `agent()` / `client()` 两个 app builder：先按方法名注册 handler，
 * 再 `connect(stream)` 拿到 `AgentConnection` / `ClientConnection`，出站调用统一
 * 走 `connection.client.request|notify`（client 侧是 `connection.agent.*`）。
 *
 * 本文件只做 **handler 注册映射**，不复刻任何废弃连接类：
 * - 入站：把仓库既有的 handler 形状注册到 `onRequest` / `onNotification`；
 * - 出站：调用方直接用 `connection.client.*` / `connection.agent.*`；
 * - 扩展方法（本仓库私有 wire）用 `'*'` 回退承载，保留原来的 extMethod /
 *   extNotification 语义，不再依赖对 SDK 打补丁。
 */
import type { AgentConnection, AuthenticateRequest, AuthenticateResponse, CancelNotification, ClientConnection, CompleteElicitationNotification, CreateElicitationRequest, CreateElicitationResponse, CreateTerminalRequest, CreateTerminalResponse, InitializeRequest, InitializeResponse, KillTerminalRequest, KillTerminalResponse, LoadSessionRequest, LoadSessionResponse, LogoutRequest, LogoutResponse, NewSessionRequest, NewSessionResponse, PromptRequest, PromptResponse, ReadTextFileRequest, ReadTextFileResponse, ReleaseTerminalRequest, ReleaseTerminalResponse, RequestPermissionRequest, RequestPermissionResponse, ResumeSessionRequest, ResumeSessionResponse, SessionNotification, SetSessionConfigOptionRequest, SetSessionConfigOptionResponse, SetSessionModeRequest, SetSessionModeResponse, Stream, TerminalOutputRequest, TerminalOutputResponse, WaitForTerminalExitRequest, WaitForTerminalExitResponse, WriteTextFileRequest, WriteTextFileResponse } from '@agentclientprotocol/sdk/unstable' with { 'resolution-mode': 'import' };
export type { AgentConnection, ClientConnection };
/**
 * 运行时 SDK 模块。本包是 CJS，SDK 是 ESM，因此运行期一律由调用方动态
 * `import('@agentclientprotocol/sdk/unstable')` 后注入，不做静态值导入。
 *
 * 选 `unstable` 入口：本仓库用到 `mcp/message`、`auth/status`、`session/set_title`
 * 等扩展方法，stable 入口不含这些方法（官方迁移指南要求用到 unstable 特性时
 * 整条链路统一该入口）。
 */
export type AcpSdk = typeof import('@agentclientprotocol/sdk/unstable', { with: { 'resolution-mode': 'import' } });
export interface AcpAgentHandlers {
    initialize(params: InitializeRequest): Promise<InitializeResponse> | InitializeResponse;
    newSession(params: NewSessionRequest): Promise<NewSessionResponse> | NewSessionResponse;
    prompt(params: PromptRequest): Promise<PromptResponse> | PromptResponse;
    cancel(params: CancelNotification): Promise<void> | void;
    authenticate?(params: AuthenticateRequest): Promise<AuthenticateResponse | void> | AuthenticateResponse | void;
    logout?(params: LogoutRequest): Promise<LogoutResponse | void> | LogoutResponse | void;
    loadSession?(params: LoadSessionRequest): Promise<LoadSessionResponse | void> | LoadSessionResponse | void;
    resumeSession?(params: ResumeSessionRequest): Promise<ResumeSessionResponse> | ResumeSessionResponse;
    setSessionMode?(params: SetSessionModeRequest): Promise<SetSessionModeResponse | void> | SetSessionModeResponse | void;
    setSessionConfigOption?(params: SetSessionConfigOptionRequest): Promise<SetSessionConfigOptionResponse> | SetSessionConfigOptionResponse;
    /** 私有扩展请求（原 `extMethod`）。 */
    extRequest?(method: string, params: Record<string, unknown>): Promise<unknown>;
    /** 私有扩展通知（原 `extNotification`）。 */
    extNotification?(method: string, params: Record<string, unknown>): Promise<void> | void;
}
/** Client 实现方关心的入站请求/通知（与旧 `Client` 接口一一对应）。 */
export interface AcpClientHandlers {
    sessionUpdate(params: SessionNotification): Promise<void> | void;
    requestPermission(params: RequestPermissionRequest): Promise<RequestPermissionResponse> | RequestPermissionResponse;
    createElicitation?(params: CreateElicitationRequest): Promise<CreateElicitationResponse> | CreateElicitationResponse;
    completeElicitation?(params: CompleteElicitationNotification): Promise<void> | void;
    readTextFile?(params: ReadTextFileRequest): Promise<ReadTextFileResponse> | ReadTextFileResponse;
    writeTextFile?(params: WriteTextFileRequest): Promise<WriteTextFileResponse | void> | WriteTextFileResponse | void;
    createTerminal?(params: CreateTerminalRequest): Promise<CreateTerminalResponse> | CreateTerminalResponse;
    terminalOutput?(params: TerminalOutputRequest): Promise<TerminalOutputResponse> | TerminalOutputResponse;
    releaseTerminal?(params: ReleaseTerminalRequest): Promise<ReleaseTerminalResponse | void> | ReleaseTerminalResponse | void;
    waitForTerminalExit?(params: WaitForTerminalExitRequest): Promise<WaitForTerminalExitResponse> | WaitForTerminalExitResponse;
    killTerminal?(params: KillTerminalRequest): Promise<KillTerminalResponse | void> | KillTerminalResponse | void;
    /** 私有扩展请求（原 `extMethod`）。 */
    extRequest?(method: string, params: Record<string, unknown>): Promise<unknown>;
    /** 私有扩展通知（原 `extNotification`）。 */
    extNotification?(method: string, params: Record<string, unknown>): Promise<void> | void;
}
export interface AcpAppOptions {
    /** 诊断用的 app 名称。 */
    name?: string;
    /** 连接建立后回调，用于把连接交给实现方（等价旧 `toAgent(this)`）。 */
    onConnect?: (connection: AgentConnection) => void;
}
export interface AcpClientAppOptions {
    name?: string;
    onConnect?: (connection: ClientConnection) => void;
}
/**
 * 按官方 app API 装配 agent 侧连接。
 *
 * 已知方法逐个注册；未注册的已知方法报 -32601，未知方法落到 `extRequest` /
 * `extNotification`（保留原 extMethod / extNotification 的私有 wire 语义）。
 */
export declare function connectAcpAgent(sdk: AcpSdk, stream: Stream, handlers: AcpAgentHandlers, options?: AcpAppOptions): AgentConnection;
/**
 * 按官方 app API 装配 client 侧连接。
 *
 * `session/update` 用原样透传的 parser 注册：宿主 / agent 会发本仓库私有扩展
 * 更新（如 terminal_update），官方 zod 校验会丢掉未知 kind；私有 wire 由仓库
 * 自己的校验器把关，不在这里二次裁剪。
 */
export declare function connectAcpClient(sdk: AcpSdk, stream: Stream, handlers: AcpClientHandlers, options?: AcpClientAppOptions): ClientConnection;
