/**
 * ACP transport 连接诊断：每条到沙箱的 SSE 连接的建立、重连、断开、关闭都记一条，
 * 并维护一张存活连接表，供宿主定时打快照。
 *
 * 沙箱是否被保活只看服务端还有没有连接；客户端哪个调用方忘了断开、或断开后在后台
 * 无限重连（`maxRetries` 默认 Infinity），只有在 transport 这一层才看得全。
 *
 * 状态挂在 globalThis：MF 远程模块可能各自打包一份本库，必须共用同一张表和同一个出口。
 * 本包不依赖任何日志实现，宿主通过 `setAcpTransportDiagSink` 注入；未注入时不输出。
 */
export interface AcpTransportDiagContext {
    /** 谁建的这条连接，如 `ce-cloud`、`project-chat`、`im-buddy-task:detail` */
    owner: string;
    /** 调用方已知的会话 id；不传时从出站 ACP 消息的 params.sessionId 里取 */
    sessionId?: string;
    /** 已知时带上，服务端日志按 sandboxId 检索 */
    sandboxId?: string;
}
export type AcpTransportDiagSink = (event: string, payload: Record<string, unknown>, level: 'info' | 'warn') => void;
export interface AcpTransportLiveEntry {
    tid: number;
    owner: string;
    host: string;
    sessionId?: string;
    sandboxId?: string;
    connectionId?: string;
    state: 'connecting' | 'open' | 'reconnecting';
    createdAt: number;
    openedAt?: number;
    reconnects: number;
}
export declare function setAcpTransportDiagSink(sink: AcpTransportDiagSink | undefined): void;
/**
 * 宿主进程启动时调一次：注入日志出口，并按分钟打存活连接快照（`acp_transport.alive`）。
 * 快照只在有连接时输出；某条连接本该释放却一直出现在快照里，就是它在保活沙箱。
 */
export declare function installAcpTransportDiagnostics(sink: AcpTransportDiagSink): () => void;
/** 当前进程内还没关闭的连接（含正在重连的）。 */
export declare function snapshotLiveAcpTransports(now?: number): Array<Record<string, unknown>>;
export interface AcpTransportDiag {
    /** 写一条事件，自动带上 tid / owner / host / sessionId / connectionId */
    emit(event: string, payload?: Record<string, unknown>, level?: 'info' | 'warn'): void;
    /** 从出站消息里认 sessionId（仅在调用方没传时） */
    observeOutbound(message: unknown): void;
    opened(connectionId: string): void;
    reconnecting(): void;
    /** 连接彻底结束（主动关闭或重连循环退出），移出存活表 */
    stopped(): void;
}
export declare function createAcpTransportDiag(endpoint: string, context: AcpTransportDiagContext | undefined): AcpTransportDiag;
