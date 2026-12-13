/**
 * Daemon Auto-Restart — 更新后空闲自动重启
 *
 * 由 AutoUpdateService 安装更新成功后调用 schedulePendingRestart()，
 * 然后每 10 秒轮询空闲状态，确认空闲后执行 graceful restart（一直等到空闲或被手动重启，不超时放弃；
 * 自动重启关闭时只保持待重启状态，等用户手动重启）：
 * 保存端口 + channel 列表 → stop 长连接 → 注销 PID → 非托管时 fork，systemd 下交回 supervisor
 */
import { ServerAware } from '@celljs/web/lib/node';
import type { Server } from 'http';
import { type DaemonConfig, type DaemonRestartNowResult, type DaemonRestartStatus, type IDaemonAutoRestart } from './daemon-protocol.js';
export declare class DaemonAutoRestartImpl implements IDaemonAutoRestart, ServerAware {
    private readonly logger;
    private readonly registry;
    private readonly processManager;
    private readonly acpAgentManager?;
    private readonly gatewayAcpBridge?;
    private readonly wakeDetector?;
    private readonly channelAutoConnect?;
    private readonly settingsManager?;
    private readonly cronIdleGuard?;
    private pendingRestart;
    private idleCheckTimer;
    private pendingSince;
    private restartInFlight;
    private httpServer?;
    private readonly sockets;
    setServer(server: Server): Promise<void>;
    start(): void;
    stop(): void;
    schedulePendingRestart(): void;
    getStatus(): Promise<DaemonRestartStatus>;
    /**
     * 立即优雅自重启（Web UI "重启 daemon" 按钮路径，#72979）。
     *
     * 延迟 RESTART_RESPONSE_FLUSH_DELAY_MS 再动手，让调用方（daemon 自己）
     * 先把当前 restart 的 HTTP 响应发出去。真正的互斥在 performGracefulRestart
     * 入口（覆盖 auto-update idle 路径与本路径的交叉竞态）；这里的检查只是
     * 提前挡掉明显重复的调用。
     */
    restartNow(config?: Partial<DaemonConfig>): DaemonRestartNowResult;
    private startIdleCheck;
    /**
     * 待重启期间的一次轮询。每次都重新读取开关：运行中开启自动重启后，下一次空闲即生效；
     * 关闭时保持待重启，等用户手动重启。不设等待上限：新版本已装到磁盘，放弃等待会让 daemon 一直停在旧版本。
     */
    private checkIdleAndRestart;
    /** 环境变量 CODEBUDDY_DAEMON_AUTO_RESTART_DISABLED 强制关闭；否则读 user settings `daemon.autoRestartOnUpdate`，默认开。 */
    private isAutoRestartEnabled;
    private clearIdleCheck;
    /**
     * 判断 daemon 是否空闲。daemon 自身的注册状态只在启动时写一次，不能代表
     * 它承载的会话；这里检查所有活跃 session/job 的权威注册状态。未知状态按忙处理，
     * 防止状态上报暂时缺失时误切正在运行的任务。
     */
    private isIdle;
    private isSystemdManaged;
    private isLegacySystemdUnit;
    /**
     * Graceful Restart:
     * 1. 读取端口配置（override 优先，其次 PID 文件快照）
     * 2. 收集已连接 channel
     * 3. 停止唤醒检测和防休眠
     * 4. 注销 PID
     * 5. Fork 新 daemon（相同端口 + channel 恢复列表）
     * 6. 退出旧进程
     */
    private performGracefulRestart;
    private releaseHttpServerForRestart;
    private destroyTrackedSockets;
    private parseUrl;
}
