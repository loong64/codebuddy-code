/**
 * 敏感数据审批回调 server（workbuddy-desktop 主进程）。
 *
 * 背景：Windows / Linux 上 tsbx 在文件 Open hook 中拦截，经 sandbox-cli 以 forOpenDecision 调
 * sandbox-center 检测；命中后 center 作为 client 反向连接 approval.callbackAddress，发出
 * `sandbox.cipher.approval.request_sensitive_approval`，同步等待业务侧返回三态 decision
 * （deny / allow_plaintext / allow_cipher）。本 server 就是 bind 那个地址、接收并应答的一端。
 *
 * 职责边界（只做传输与校验，不做审批决策）：
 *   - 解析 CenterIpcMessage 信封、校验 command / messageId / detectionId / uid；
 *   - 命中项只转发本地审批 UI 所需的 plaintext / ruleName / askOptions，且不落盘、不打日志；
 *   - 转发 daemon（securityCenterRequestSensitiveApproval）拿到用户三态选择；
 *   - 把 choice 映射为 center 的 ApprovalDecision，回写 socket。
 * 审批 UI 唯一实现在 agent-cli 的 SensitiveApprovalPort（复用 mac 链路），本 server 不渲染 UI。
 *
 * 平台范围：仅 win32 + linux 启动；macOS 不启用此审批回调 server。
 *
 * 生命周期与时序：本 server 生命周期跟随 center 实例，由 SandboxCenterProcessService 驱动——
 * 每次拉起新 center 前，先在 win32/linux 起一个配套 server（实例级新地址，pid+序号派生）并
 * listen 就绪，把实际地址注入 config.approval.callbackAddress 再 spawn center；center 销毁
 * （stop / 意外退出 / spawn 失败）前先 dispose 对应 server。listen 失败时 center 照拉但不注入
 * approval（纯检测继续，不阻断）。
 *
 * Fail-closed：解析/校验失败、无活跃会话、无 ACP UI 连接、超时、daemon 不可达、异常，
 * 一律回 decision=deny（能配对 messageId + detectionId 时 success=true + decision=deny；
 * 无法配对时才 success=false），且每个失败分支打 warn 日志（sessionId / detectionId / reason，不含明文）。
 */
import { type ApprovalDecision } from '../../common/cipher-protocol.generated.js';
/** 与 SandboxCenterProcessLogger 同口径：只打非敏感项，绝不打 uid、明文、文件内容。 */
export interface SensitiveApprovalServerLogger {
    info?(message: string): void;
    warn?(message: string): void;
    error?(message: string): void;
}
/** daemon 路由返回的用户三态选择（与 agent-cli SensitiveApprovalChoice 对齐的子集）。 */
export type SensitiveApprovalChoice = 'allow-original' | 'allow-and-protect' | 'allow-execution' | 'deny';
/** daemon securityCenterRequestSensitiveApproval 的返回结构。 */
export interface SensitiveApprovalRouteResult {
    choice: SensitiveApprovalChoice;
    /** 失败原因码（fail-closed 时为 deny 附带），仅用于日志，不透出明文。 */
    reason?: string;
}
/** 转发给 daemon 的本地审批请求。 */
export interface SensitiveApprovalRoutePayload {
    approvalId: string;
    detectionId: string;
    sessionId?: string;
    items: SensitiveApprovalItem[];
    timeoutMs: number;
    /**
     * 信封 uid 校验通过后写入的当前登录 uid。daemon 据此做二次校验——
     * 不传则 daemon 一律 uid_mismatch → deny，整条链路断裂（CR Blocker）。
     */
    uid: string;
}
export interface SensitiveApprovalItem {
    plaintext: string;
    ruleName?: string;
    askOptions?: ApprovalDecision[];
}
/** 单方法接口：把审批请求路由到对应 agent session 的审批 UI，返回用户选择。 */
export interface SensitiveApprovalRouter {
    route(payload: SensitiveApprovalRoutePayload, context: {
        signal: AbortSignal;
    }): Promise<SensitiveApprovalRouteResult>;
}
export interface SensitiveApprovalCallbackServerOptions {
    /** app_home 真源，用于派生 socket 地址（与注入 center 的地址同源）。 */
    resolveAppHome(): string;
    /** 当前登录 uid 真源（懒读），用于校验 CenterIpcMessage.uid。 */
    getCurrentUid(): string | undefined;
    /** 把审批请求路由到 daemon → agent-cli 审批 UI。 */
    router: SensitiveApprovalRouter;
    logger?: SensitiveApprovalServerLogger;
    /** 单条审批请求的总超时（含 daemon 往返 + 用户决策），默认 120s（对齐 SENSITIVE_APPROVAL_TIMEOUT_MS）。 */
    approvalTimeoutMs?: number;
    /** 单帧字节上限，超限断连，默认 8 MiB（与 sandbox-center client 对齐）。 */
    maxFrameBytes?: number;
    /** 测试接缝：覆盖平台判定。默认 process.platform。 */
    platform?: NodeJS.Platform;
    /** 测试接缝：覆盖 socket 路径派生。默认 resolveSensitiveApprovalSocketPath。 */
    resolveSocketPath?: (appHome: string, platform: NodeJS.Platform) => string;
    /**
     * 测试接缝（BL-CLI-06）：覆盖 socket 属主三态判定。默认
     * statSync(socketPath).uid === process.getuid() 真实现——跨 uid 场景
     * CI 单测造不出来（需 root/多用户），用例注入 foreign/unreadable 模拟。
     */
    checkSocketOwnership?: (socketPath: string) => 'owned-by-us' | 'foreign-owner' | 'unreadable';
}
export declare class SensitiveApprovalCallbackServer {
    private readonly options;
    private server;
    private socketPath;
    private startPromise;
    private readonly sockets;
    private disposed;
    constructor(options: SensitiveApprovalCallbackServerOptions);
    private get platform();
    /** 本 server 是否应在当前平台启动（仅 win32 + linux）。 */
    isSupportedPlatform(): boolean;
    /**
     * 幂等启动，返回 listen 就绪的 socket 路径。
     * 非目标平台直接抛错（调用方据此 skip，不 spawn center 的审批路径）。
     * listen 失败抛错（调用方据此不 spawn center，fail-closed）。
     */
    ensureStarted(): Promise<string>;
    private start;
    private listenWithRetry;
    /**
     * socket 文件属主三态（仅 unix；win32 无文件系统属主语义不调用）：
     * - 'owned-by-us'：stat 成功且 uid === 本进程 uid；
     * - 'foreign-owner'：stat 成功但 uid 不同——他用户的文件，绝不 rm/抢绑
     *   （BL-CLI-06：他用户在 server 重建窗口抢绑后，`probeAlive` 连得上就
     *   throw、chmod 永不执行，攻击者即可消费审批明文并盲答 center）；
     * - 'unreadable'：stat 失败（权限不足/竞态消失）——按他人文件保守处理。
     */
    private checkSocketOwnership;
    private tryListen;
    /** 探活：能连上说明有活 server 在 listen 该地址。 */
    private probeAlive;
    private handleConnection;
    private writeLineResponse;
    /**
     * 处理一条请求行，返回响应信封。fail-closed 口径：
     *  - 能解析出 messageId：无论成功与否都回一个带 messageId 的响应，优先
     *    success=true + decision=deny（CR#2——center 只认 data.decision，success=false
     *    会让 center 超时/按 IPC 失败处理，与「明确 deny」不一致）；
     *  - 无法解析 JSON / 无 messageId：无法配对，才回 success=false。
     */
    private handleLine;
    private routeRequest;
    private buildDecisionResponse;
    /** 能配对 messageId 时的明确 deny：success=true + decision=deny（center 只认 data.decision）。 */
    private buildDenyResponse;
    /** 无法配对（无 messageId / JSON 解析失败）时的兜底：success=false。 */
    private buildErrorResponse;
    dispose(): Promise<void>;
    private closeServer;
    private removeSocketFile;
}
export interface SensitiveApprovalCallbackServerHandle {
    /** bind 并 listen 就绪；非目标平台或 listen 失败会抛错。 */
    ensureStarted(): Promise<string>;
    /** 停 server + 断开所有连接 + 清理 socket 文件（linux）。 */
    dispose(): Promise<void>;
    /** 当前是否应在本平台启动。 */
    isSupportedPlatform(): boolean;
}
export declare function createSensitiveApprovalCallbackServer(options: SensitiveApprovalCallbackServerOptions): SensitiveApprovalCallbackServerHandle;
/** 审批 server 的最小生命周期接口（供进程服务按实例持有/回收）。 */
export interface ApprovalServerLifecycle {
    ensureStarted(): Promise<string>;
    dispose(): Promise<void>;
}
/**
 * 供 SandboxCenterProcessService.approvalServerFactory 使用的工厂生成器。
 * 封装平台 gate（仅 win32/linux 返回 server，mac 返回 undefined → 不注入 approval）与
 * instanceId 地址派生（每次实例新地址）。uid / router / logger 由调用方一次性提供。
 */
export declare function makeApprovalServerFactory(deps: {
    getCurrentUid(): string | undefined;
    router: SensitiveApprovalRouter;
    logger?: SensitiveApprovalServerLogger;
    approvalTimeoutMs?: number;
    platform?: NodeJS.Platform;
}): (hint: {
    appHome: string;
    instanceId: string;
}) => ApprovalServerLifecycle | undefined;
