/**
 * Daemon 模块协议定义
 *
 * 遵循项目 protocol pattern：所有 DI Symbols 和 interface 定义在此文件中，
 * 实现类在独立文件中 import 这些定义。
 */
import type { ProcessIdentity } from '../../../../../node/utils/process-identity.js';
import type { Subject } from 'rxjs';
export declare const DaemonService: unique symbol;
export declare const SessionRegistry: unique symbol;
export declare const DaemonProcessManager: unique symbol;
export declare const BgSessionHandler: unique symbol;
export declare const WakeDetector: unique symbol;
export declare const DaemonAutoRestart: unique symbol;
export declare const DaemonCronIdleGuard: unique symbol;
export declare const DaemonChannelAutoConnect: unique symbol;
export declare const SystemService: unique symbol;
/** PID 文件名匹配模式：仅匹配 `<数字>.json` 和 `manual-<id>.json` 格式 */
export declare const PID_FILE_PATTERN: RegExp;
/** Worker 心跳间隔 (30s) */
export declare const WORKER_HEARTBEAT_INTERVAL_MS = 30000;
/** Worker 心跳超时 (2min) — 超时的手动 worker 视为已死 */
export declare const WORKER_HEARTBEAT_TIMEOUT_MS: number;
/** 后台会话管理子命令（BgSessionStrategy 匹配用） */
export declare const BG_SESSION_COMMANDS: readonly ['ps', 'logs', 'attach', 'kill', 'stop', 'rm', 'respawn'];
/** 不需要注册 PID 文件的短生命周期子命令 */
export declare const SHORT_LIVED_COMMANDS: readonly ["ps", "logs", "attach", "kill", "stop", "rm", "respawn", "daemon", "project"];
export declare const ENV_SESSION_KIND = "CODEBUDDY_SESSION_KIND";
export declare const ENV_SESSION_NAME = "CODEBUDDY_SESSION_NAME";
export declare const ENV_SESSION_LOG = "CODEBUDDY_SESSION_LOG";
export declare const ENV_DAEMON_RESTORE_CHANNELS = "CODEBUDDY_DAEMON_RESTORE_CHANNELS";
/** 设置为 '1' 或 'true' 禁用防休眠（允许系统正常进入 idle sleep） */
export declare const ENV_DAEMON_ALLOW_SLEEP = "CODEBUDDY_DAEMON_ALLOW_SLEEP";
/**
 * Bundled browser-only Web Mods switch (`1` on, `0` off). The daemon process gets `1` by default because it serves the
 * Web UI and CodeBuddy Desktop; a value already set by the caller wins. Plain CLI processes leave it unset (off).
 */
export declare const ENV_BUILTIN_WEB_MODS = "CODEBUDDY_BUILTIN_WEB_MODS";
/** 设置为 '0' 或 'false' 禁用 daemon 启动时自动连接 channel */
export declare const ENV_DAEMON_AUTO_CONNECT_CHANNELS = "CODEBUDDY_DAEMON_AUTO_CONNECT_CHANNELS";
/** daemon 启动时请求的原始端口；SERVER__PORT 在绑定后会被改写为实际端口 */
export declare const ENV_DAEMON_CONFIGURED_PORT = "CODEBUDDY_DAEMON_CONFIGURED_PORT";
/**
 * 会话类型
 * - interactive: 用户终端交互（默认）
 * - bg: 后台会话（用户可管理：ps/attach/kill）
 * - daemon: 守护进程 supervisor（长生命周期）
 * - daemon-worker: daemon 分配的 worker 子进程（预留）
 * - teammate: 独立进程 teammate（由 team leader fork）
 * - prewarm: 已付清冷启动成本、挂起等待 IPC activate 的预热进程
 *            （meta 暴露 prewarmId / socketPath / status，供 cbc-prewarm list 发现）
 */
export type SessionKind = 'interactive' | 'bg' | 'daemon' | 'daemon-worker' | 'teammate' | 'prewarm';
export type SessionStatus = 'busy' | 'idle' | 'waiting' | 'stopped';
export type DaemonStatus = 'stopped' | 'starting' | 'running' | 'stopping';
/**
 * 每个进程的 PID 注册信息，存储在 ~/.codebuddy/sessions/<pid>.json
 */
export interface PidFileEntry {
    /** 进程 PID */
    pid: number;
    /** 启动身份，用于防止 PID 复用后误识别/误杀。旧记录可能没有该字段。 */
    processIdentity?: ProcessIdentity;
    /** 会话唯一标识 */
    sessionId: string;
    /** 启动时的工作目录 */
    cwd: string;
    /** 启动时间戳 (ms) */
    startedAt: number;
    /** 最后更新时间戳 (ms) */
    updatedAt?: number;
    /** 会话类型 */
    kind: SessionKind;
    /** 用户可见名称（用于 ps/logs/kill 查找） */
    name?: string;
    /** 输出日志文件路径（bg 会话必填） */
    logPath?: string;
    /** 当前运行状态 */
    status?: SessionStatus;
    /** 等待描述（如 tool:Bash, user-input） */
    waitingFor?: string;
    /** HTTP 服务端口 */
    port?: number;
    /** HTTP endpoint URL */
    endpoint?: string;
    /** HTTP 服务完整 URL（含 host:port，用于跨实例访问） */
    url?: string;
    /** 网络模式 */
    mode?: 'local' | 'tunnel';
    /** 认证密码（手动添加的远程 worker） */
    password?: string;
    /** 是否手动添加的远程 worker（非本地进程） */
    manual?: boolean;
    /** CLI 版本号 */
    version?: string;
    /** 操作系统 */
    os?: string;
    /** CPU 架构 */
    arch?: string;
    /** 主机名 */
    hostname?: string;
    /** 自定义元数据（如 currentTopic） */
    meta?: Record<string, string>;
    /** 最后心跳时间戳 (ms) */
    lastHeartbeat?: number;
    /** 是否为当前进程（API 返回时动态计算，不持久化） */
    isCurrent?: boolean;
    /** daemon 启动时的原始端口配置（用于 restart 端口复用） */
    configuredPort?: number;
    /** daemon 启动时的原始 host 配置（用于 restart host 复用） */
    configuredHost?: string;
    /** daemon 已连接的 channel IDs（用于 restart 后恢复，格式：'wechat:id' | 'wecom:id'） */
    connectedChannels?: string[];
    /**
     * daemon 首次启动时由用户传入的可继承 CLI 参数（已过滤掉子命令/lifecycle flag）。
     *
     * 用途：`daemon restart` 不带参数时从这里恢复，保证用户首次 `daemon start --model X -y`
     * 设置的模型/权限模式等行为在重启后仍然生效，避免回退成默认权限模式 / 默认模型。
     *
     * 仅对 `kind === 'daemon'` 的条目有意义。
     */
    startupArgs?: string[];
}
/** Daemon 默认端口 */
export declare const DEFAULT_DAEMON_PORT = 9527;
/** Daemon supervisor 配置 */
export interface DaemonConfig {
    /** HTTP 端口（0 = 自动分配，默认 9527） */
    port: number;
    /** 绑定地址 */
    host: string;
    /** PID 文件目录（运行时填充） */
    sessionsDir: string;
    /** 日志文件目录（运行时填充） */
    logDir: string;
    /** Permission mode for daemon sessions；'default' 不落进程参数，交给 settings `permissions.defaultMode` */
    permissionMode?: string;
    /**
     * 显式提供给 daemon 子进程的启动参数（不再从 `process.argv` 推断）。
     *
     * - `daemon start` 路径：通常不传，由 `forkDaemon` 内部读取 `process.argv` 推断；
     * - `daemon restart` / auto-restart 路径：必须传上一次持久化的 `startupArgs`，
     *   保证重启后用户原始的 `--model` / `-y` 等参数得到继承。
     */
    startupArgs?: string[];
    /**
     * daemon 子进程的工作目录（主智能体、新会话、文件树、终端都以它为准）。
     * 缺省沿用发起方进程的 cwd：CLI `daemon start/restart` 是执行命令的目录，自重启是 daemon 当前目录。
     */
    cwd?: string;
}
export declare const DEFAULT_DAEMON_CONFIG: DaemonConfig;
/** daemon status 查询结果 */
export interface DaemonInfo {
    status: DaemonStatus;
    pid?: number;
    endpoint?: string;
    startedAt?: number;
}
/** fork 后台会话的选项 */
export interface BgSessionOptions {
    /** 用户可见会话名 */
    name?: string;
    /** 工作目录 */
    cwd?: string;
    /** 不自动加 -y（用于 teammate Permission Bridge 场景） */
    skipAutoApprove?: boolean;
    /** 不自动加 -p（子进程需要完整 HTTP 服务，如 --serve 模式） */
    skipPrintMode?: boolean;
    /** 外层 detached 进程作为 PTY broker 托管完整交互会话 */
    jobWorker?: boolean;
    /** Web UI 后台智能体：不加载 PTY，直接运行完整交互 CLI */
    headlessJobWorker?: boolean;
    /** 附加环境变量（合并到子进程 env） */
    extraEnv?: Record<string, string>;
}
/** Daemon supervisor 生命周期管理 */
export interface IDaemonService {
    /** 启动 daemon（如已运行则返回现有实例信息） */
    start(config?: Partial<DaemonConfig>): Promise<DaemonInfo>;
    /**
     * 停掉 daemon。
     *
     * 默认连同 daemon 名下的 worker（prewarm / daemon-worker）与后台会话
     * worker（bg）一起停；非 Windows 平台 `keepWorkers` 时保留 bg worker —— 它们是 detached
     * 进程，下一个 daemon 靠 sessions/<pid>.json 注册表重连（对齐 Claude 的
     * `daemon stop --keep-workers`）。
     * `terminateSelf` 仅供显式 HTTP stop 请求使用；普通生命周期调用不终止调用进程。
     */
    stop(options?: {
        keepWorkers?: boolean;
        terminateSelf?: boolean;
    }): Promise<void>;
    /** 查询 daemon 运行状态 */
    status(): Promise<DaemonInfo>;
    /** 先 stop 再 start */
    restart(config?: Partial<DaemonConfig>): Promise<DaemonInfo>;
    /**
     * 把当前 daemon 切到另一个工作目录：校验目录后以新 cwd 优雅自重启（保留后台会话 worker）。
     * 只能由 daemon 自己处理；目标与当前目录相同时不重启。
     */
    switchWorkspace(cwd: string): Promise<DaemonWorkspaceSwitchResult>;
    /** 当前进程作为 daemon supervisor 运行（由 fork 出的子进程调用） */
    runAsSupervisor(): Promise<void>;
}
/** PID 文件注册表 — 进程发现和管理 */
export interface ISessionRegistry {
    /** 注册当前进程，写入 PID 文件 */
    register(entry: Omit<PidFileEntry, 'pid'>): Promise<void>;
    /** 注销当前进程，删除 PID 文件 */
    unregister(): Promise<void>;
    /** 更新当前进程的字段（best-effort） */
    update(patch: Partial<Pick<PidFileEntry, 'sessionId' | 'status' | 'waitingFor' | 'name' | 'updatedAt' | 'endpoint' | 'url' | 'mode' | 'meta' | 'lastHeartbeat' | 'version' | 'os' | 'arch' | 'hostname' | 'configuredPort' | 'configuredHost' | 'connectedChannels' | 'startupArgs'>>): Promise<void>;
    /** 列出所有活跃会话（进程存活的） */
    list(filter?: {
        kind?: SessionKind;
    }): Promise<PidFileEntry[]>;
    /** 按 PID（纯数字）或 name/sessionId 查找 */
    find(pidOrName: string): Promise<PidFileEntry | undefined>;
    /** 清理已死进程的 PID 文件，返回清理数量 */
    cleanup(): Promise<number>;
    /** 获取 sessions 目录路径 */
    getSessionsDir(): string;
    /** 手动添加远程 worker（无本地进程，通过 URL 访问） */
    addManual(entry: Omit<PidFileEntry, 'pid'> & {
        url: string;
    }): Promise<PidFileEntry>;
    /** 删除手动添加的远程 worker */
    removeManual(idOrName: string): Promise<void>;
    /** 启动当前进程的心跳定时器（定期更新 lastHeartbeat） */
    startHeartbeat(): void;
    /** 停止心跳定时器 */
    stopHeartbeat(): void;
    /** 获取当前进程 PID（用于标记 isCurrent） */
    getCurrentPid(): number;
    /** 严格校验注册条目仍然属于原进程；无法证明时返回 false。 */
    isProcessIdentityCurrent?(entry: PidFileEntry): Promise<boolean>;
}
/** 子进程 fork / 信号 / 存活检测 */
export interface IDaemonProcessManager {
    /** Fork detached daemon supervisor 子进程 */
    forkDaemon(config: DaemonConfig, extraEnv?: Record<string, string>, extraStdio?: readonly number[]): Promise<{
        pid: number;
        logPath: string;
    }>;
    /** Fork detached 后台会话子进程 */
    forkBgSession(args: string[], options: BgSessionOptions): Promise<{
        pid: number;
        logPath: string;
    }>;
    /** 向指定进程发送信号，返回是否成功 */
    sendSignal(pid: number, signal: NodeJS.Signals): boolean;
    /** 检查进程是否存活（通过 kill -0） */
    isProcessRunning(pid: number): boolean;
    /** 轮询等待进程退出，返回是否在超时前退出 */
    waitForExit(pid: number, timeoutMs?: number): Promise<boolean>;
    /**
     * 从当前进程的 process.argv 中抽取出"可被 daemon 子进程继承"的 CLI 参数。
     * 已剥离 daemon 子命令、模式 flag（--serve/--print/--acp 等）、生命周期 flag、
     * 以及 `--port`/`--host`（由 env 变量传递）。
     *
     * 暴露此方法是为了让 `daemon-service` 在 `runAsSupervisor()` 时把这份"原始用户参数"
     * 持久化到 PID 文件，从而 `daemon restart` / auto-restart 可以原样继承。
     */
    getInheritableArgs(): string[];
    /**
     * 构造 daemon 子进程的完整 CLI 参数（含 `--serve` 与权限兜底逻辑）。
     * 对外暴露主要方便单测验证参数装配规则。
     */
    buildDaemonChildArgs(config: DaemonConfig): string[];
}
/** 后台会话命令处理器（ps / logs / attach / kill / stop / rm / respawn / --bg） */
export interface IBgSessionHandler {
    /** 列出所有活跃会话（codebuddy ps） */
    ps(args: string[]): Promise<void>;
    /** 查看会话日志输出（codebuddy logs <id>） */
    logs(pidOrName: string): Promise<void>;
    /** 附加到运行中的会话（codebuddy attach <id>） */
    attach(pidOrName: string): Promise<void>;
    /** 终止会话进程（codebuddy kill <id>） */
    kill(pidOrName: string): Promise<void>;
    /** 从 agent view 列表移除会话（codebuddy rm <id>），对话记录保留在本机 */
    remove(idOrName: string): Promise<void>;
    /** 保留对话重启会话（codebuddy respawn <id>） */
    respawn(idOrName: string): Promise<void>;
    /** 重启所有运行中的会话（codebuddy respawn --all），如换新二进制后整体迁移 */
    respawnAll(): Promise<void>;
    /** 处理 --bg 标志：fork 后台会话并输出信息 */
    handleBgFlag(args: string[]): Promise<void>;
}
/** 唤醒检测 + 防 idle sleep */
export interface IWakeDetector {
    /** 启动检测（含平台防休眠 + 定时器跳跃检测） */
    start(): void;
    /** 停止检测并释放防休眠子进程 */
    stop(): void;
    /** 系统唤醒事件（携带估算休眠时长） */
    readonly onWake: Subject<{
        sleepDurationMs: number;
    }>;
}
/** 更新后空闲自动重启 */
export interface IDaemonAutoRestart {
    /** 启动自动重启监听 */
    start(): void;
    /** 停止监听 */
    stop(): void;
    /** 触发待重启（由 AutoUpdateService 调用） */
    schedulePendingRestart(): void;
    /**
     * 立即执行一次优雅自重启（不等 idle）：关闭 HTTP → 注销 PID → fork 新 daemon → exit。
     *
     * 供"restart 请求打到 daemon 自己身上"的路径使用（Web UI POST /api/v1/daemon/restart，
     * issue #72979）：本进程不能 stop() 自己（sendSignal 的自身 PID 守卫，#73790），
     * 必须先让当前 HTTP 响应发出，再在后台完成换进程。
     * config 为显式覆盖项（port/host/startupArgs），未提供的字段从 PID 文件快照恢复。
     * 返回是否已受理：被安全拒绝（如旧式 systemd unit）时 started=false 并带原因。
     */
    restartNow(config?: Partial<DaemonConfig>): DaemonRestartNowResult;
    /** 更新后重启的状态，供 `/api/v1/info.autoUpdate` 展示 */
    getStatus(): Promise<DaemonRestartStatus>;
}
/** 更新后重启的状态 */
export interface DaemonRestartStatus {
    /** 更新就绪后是否在空闲时自动重启：settings `daemon.autoRestartOnUpdate`（默认开），环境变量可强制关闭 */
    autoRestart: boolean;
    /** 新版本已就绪、等待重启的起始时间（ms）；没有待重启时为空 */
    pendingSince?: number;
    /** 正在重启 */
    restarting: boolean;
    /** 等待重启期间是否有任务在运行（立即重启会中断它们）；没有待重启时为空 */
    busy?: boolean;
}
/** restartNow 受理结果；in-flight 的重复调用视为已受理（重启已在进行）。 */
export type DaemonRestartNowResult = {
    started: true;
} | {
    started: false;
    reason: DaemonRestartRefusedReason;
    message: string;
};
export type DaemonRestartRefusedReason = 'legacy-systemd-unit' | 'systemd-fixed-cwd';
/** daemon 自重启被安全拒绝；调用方可按 code 识别并映射为 409。 */
export declare class DaemonRestartRefusedError extends Error {
    readonly reason: DaemonRestartRefusedReason;
    readonly code = "DAEMON_RESTART_REFUSED";
    constructor(reason: DaemonRestartRefusedReason, message: string);
}
/** 切换工作目录的结果；`cwd` 为解析符号链接后的真实路径。 */
export interface DaemonWorkspaceSwitchResult {
    status: 'starting' | 'unchanged';
    cwd: string;
}
export type DaemonWorkspaceErrorReason = 'invalid-directory' | 'not-daemon';
/** 工作目录切换请求不合法（目录不可用 / 当前进程不是 daemon）。 */
export declare class DaemonWorkspaceError extends Error {
    readonly reason: DaemonWorkspaceErrorReason;
    readonly code = "DAEMON_WORKSPACE_INVALID";
    constructor(reason: DaemonWorkspaceErrorReason, message: string);
}
/** Channel 自动连接与恢复 */
export interface IDaemonChannelAutoConnect {
    /** 自动连接所有有保存凭证的 channel 实例 */
    connectSavedChannels(): Promise<void>;
    /** 恢复指定的 channel 连接（从 restart 恢复） */
    restoreChannels(channelIds: string[]): Promise<void>;
    /** 获取当前已连接的 channel ID 列表（格式：'clientType:instanceId'） */
    getConnectedChannelIds(): string[];
}
/** 系统服务状态 */
export interface SystemServiceStatus {
    /** 是否已安装为系统服务 */
    installed: boolean;
    /** 平台后端类型 */
    backend: 'launchd' | 'systemd' | 'task-scheduler' | 'unsupported';
    /** 服务配置文件路径（已安装时） */
    configPath?: string;
}
/** 系统服务注册/注销 — 将 daemon 注册为操作系统级服务（登录自启） */
export interface ISystemService {
    /** 注册为系统服务（开机/登录自启） */
    install(options?: {
        port?: number;
        permissionMode?: string;
    }): Promise<void>;
    /** 移除系统服务注册 */
    uninstall(): Promise<void>;
    /** 查询系统服务状态 */
    status(): Promise<SystemServiceStatus>;
}
/** 定时任务空闲守卫：有活跃内存定时任务或在途定时执行时，推迟更新后的自动重启。 */
export interface IDaemonCronIdleGuard {
    hasBlockingCronActivity(): boolean;
}
