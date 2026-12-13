import { type BgSessionOptions, type DaemonConfig, type IDaemonProcessManager } from './daemon-protocol.js';
/**
 * 子进程管理器 — fork detached 进程、信号处理、存活检测
 *
 * 负责 daemon supervisor 和后台会话的进程创建与管理。
 * 所有 fork 出的子进程都是 detached 模式，父进程可以立即退出。
 */
export declare class DaemonProcessManagerImpl implements IDaemonProcessManager {
    private readonly sessionRegistry?;
    private readonly settingsManager?;
    private readonly logger?;
    private bgPrewarmPool?;
    forkDaemon(config: DaemonConfig, extraEnv?: Record<string, string>, extraStdio?: readonly number[]): Promise<{
        pid: number;
        logPath: string;
    }>;
    /**
     * 构造 daemon 子进程的 CLI 参数。抽离成独立方法是为了：
     * 1) `forkDaemon` 主流程更清晰；
     * 2) 单测可以直接覆盖参数装配规则（-y vs --permission-mode 优先级、startupArgs 回放等）
     *    而无需 stub child_process.fork。
     */
    buildDaemonChildArgs(config: DaemonConfig): string[];
    forkBgSession(args: string[], options: BgSessionOptions): Promise<{
        pid: number;
        logPath: string;
    }>;
    /**
     * headless job worker 派发时优先 activate 预热待命进程；同时把池补到目标大小。
     * 任何不满足命中条件的情况（池关闭 / env 不匹配 / 无空闲条目 / 激活失败）都返回 undefined，
     * 调用方走原冷启动路径。
     */
    private tryBgPrewarm;
    private resolveBgPrewarmSize;
    private getBgPrewarmPool;
    private spawnBgStandby;
    sendSignal(pid: number, signal: NodeJS.Signals): boolean;
    isProcessRunning(pid: number): boolean;
    waitForExit(pid: number, timeoutMs?: number): Promise<boolean>;
    private getLogDir;
    /**
     * 确定 CLI 入口路径。
     * 使用当前进程的启动脚本路径（process.argv[1]），确保 fork 出的子进程
     * 使用和当前进程相同的入口文件，不受 __dirname 打包路径影响。
     */
    private getEntryPath;
    /**
     * 创建 detached 子进程的统一方法。
     * stdout/stderr 重定向到日志文件，IPC 通道创建后立即断开。
     *
     * Bun SFE 下不能用 `fork()`：它无条件把「模块路径」塞进子进程 argv[1]
     * （`fork(modulePath, args)` 等价于 `spawn(execPath, [modulePath, ...args])`），
     * 而 Bun 编译出的可执行文件本身就是完整入口——那个「模块路径」在Bun SFE 下
     * 是 `process.argv[1]` 的虚拟路径（`/$bunfs/root/<bin>`），被当成参数续传给
     * 子进程后会落进 commander 的位置参数（`argv[2]` 起），子进程又把它当 CLI
     * 入口重新拼进自己的 argv——递归下去 argv 逐代累积虚拟路径（对齐
     * `PathUtils.buildRespawnArgs` 修复的同一类问题，issue #82398）。这里改用
     * `spawn()` 手动带 `'ipc'` stdio（等价于 fork 的 IPC 语义），配合
     * `PathUtils.buildRespawnArgs` 决定要不要把 entry 塞进 argv——本方法只调了
     * `.unref()` + `.disconnect()`，从未用 `.send()`/`.on('message')`，
     * 换成 `spawn` 不影响现有语义。
     */
    protected forkDetached(args: string[], opts: {
        env: Record<string, string>;
        logPath: string;
        cwd: string;
        extraStdio?: readonly number[];
    }): Promise<{
        pid: number;
        logPath: string;
    }>;
    /**
     * 从 args 中移除 --bg, --background, --name <value> 参数。
     * 后台会话不需要这些标志 — 它们已经通过环境变量传递。
     */
    private filterBgArgs;
    /** 确保 args 中包含指定参数（两个别名都检查） */
    private ensureArg;
    private stripDefaultPermissionMode;
    /**
     * 判断 args 中是否已经传入了带值的 flag（同时支持 `--key value` 与 `--key=value` 两种形式）。
     */
    private hasFlagWithValue;
    /**
     * Extract inheritable CLI arguments from the parent process.
     * Skips daemon-specific args and mode/lifecycle args that don't apply to the child.
     *
     * 公开为 public：`daemon-service` 在 `runAsSupervisor()` 时需要拿到这份"原始用户参数"
     * 持久化到 PID 文件，供后续 `daemon restart` / auto-restart 还原。
     */
    getInheritableArgs(): string[];
}
