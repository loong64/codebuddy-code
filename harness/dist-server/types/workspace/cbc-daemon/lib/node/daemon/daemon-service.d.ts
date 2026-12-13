import { type DaemonConfig, type DaemonInfo, type DaemonWorkspaceSwitchResult, type IDaemonService } from './daemon-protocol.js';
/**
 * Daemon supervisor 生命周期管理
 *
 * start: fork detached 子进程 → 子进程以 --serve 模式启动 HTTP → 注册 PID 文件
 * stop:  SIGTERM → 等待退出 → 超时则 SIGKILL → 清理 PID 文件
 * runAsSupervisor: 由 fork 出的子进程内部调用，初始化 HTTP/ACP 服务并保持存活
 */
export declare class DaemonServiceImpl implements IDaemonService {
    private readonly registry;
    private readonly processManager;
    private readonly endpointProvider?;
    private readonly gatewayAuth?;
    private readonly corsService?;
    private readonly acpServer?;
    private readonly autoRestart?;
    private selfStopScheduled;
    start(config?: Partial<DaemonConfig>): Promise<DaemonInfo>;
    stop(options?: {
        keepWorkers?: boolean;
        terminateSelf?: boolean;
    }): Promise<void>;
    status(): Promise<DaemonInfo>;
    restart(config?: Partial<DaemonConfig>): Promise<DaemonInfo>;
    switchWorkspace(cwd: string): Promise<DaemonWorkspaceSwitchResult>;
    /**
     * 当前进程作为 daemon supervisor 运行。
     *
     * 由 fork 出的子进程调用（启动参数为 --serve + CODEBUDDY_SESSION_KIND=daemon）。
     * 流程：注册 PID → 等待 HTTP 就绪 → 初始化认证/CORS/ACP → 更新 endpoint → 保持存活。
     *
     * 注意：daemon 增强功能（防休眠/唤醒检测/自动重启/channel 自动连接）
     * 由 DaemonEnhancementsLifecycle 自动管理，无需在此手动启动。
     */
    runAsSupervisor(): Promise<void>;
    /** 当前进程是否就是注册表里的 daemon（restart/stop 打在自己身上的判定） */
    private isRunningAsDaemon;
    /**
     * The daemon HTTP endpoint can receive its own stop request. The process
     * manager intentionally refuses self-signals, so defer SIGTERM until the
     * HTTP response has been written instead of waiting for a timeout while
     * leaving the daemon alive.
     */
    private scheduleSelfStop;
    private findRunningDaemon;
    private mergeConfig;
    /**
     * 在 `restart()` 中先于 `stop()` 调用，抓取当前在跑 daemon 的启动参数与端口快照。
     *
     * 没有 daemon 在跑、或 PID 文件里没记录 startupArgs（旧版本写出的 PID 文件）时返回空对象，
     * 此时 restart 行为退化为"用当前 process.argv 重新计算"，与历史行为兼容。
     */
    private snapshotPreviousStartup;
    private waitForPidFile;
}
