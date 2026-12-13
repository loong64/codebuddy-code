import { type IBgSessionHandler } from './daemon-protocol.js';
/**
 * 后台会话命令处理器 — ps / logs / attach / kill / --bg
 *
 * 所有命令都是轻量级短生命周期操作，直接读取 PID 注册表完成。
 */
export declare class BgSessionHandlerImpl implements IBgSessionHandler {
    private readonly registry;
    private readonly processManager;
    private readonly consoleManager;
    private readonly jobStore;
    private readonly directoryTrust?;
    ps(args: string[]): Promise<void>;
    logs(pidOrName: string): Promise<void>;
    /**
     * `codebuddy attach <id>` —— 接管一个后台会话。
     *
     * 先按 job 找：agent view 派发出来的会话是 broker 托管的，能连上它自己
     * 持有的 PTY，拿到的是一个**可以打字的完整交互会话**。
     * 以前这里对 bg session 一律 `tailFollow(logPath)`，那只是只读地看日志，
     * 与命令名承诺的「接管」完全是两回事。
     *
     * 进程已经退出的 job 也走这条路：broker.attach() 会按 `--resume` 把它
     * 重新拉起来再接管，对话不丢。只有压根不是 job 的后台进程
     * （旧的 `--bg`、`--serve` 之类没有 PTY 的）才退回日志。
     */
    attach(pidOrName: string): Promise<void>;
    /**
     * detach 后**在当前进程原地**打开 agent view，并让 Esc/← 回到刚 attach 的会话。
     *
     * 绝不fork 子进程：`codebuddy attach` 是控制终端的前台进程组 leader，
     * spawn 出来的子进程不在前台组，Ink 挂载时对 tty 做 `setRawMode`
     * （tcsetattr）会被内核 EIO 拒绝——无论子进程继承 fd0 还是自开
     * `/dev/tty` 都拒（fd 有效但不是它前台组的控制终端）。而本进程刚才
     * 在 pipeTerminal 里 setRawMode 是成功的，说明它就是前台、就握着终端，
     * 所以直接在这里挂载 agent view。复用 `codebuddy agents` 那条同一渲染路径。
     */
    private openAgentViewAfterDetach;
    kill(pidOrName: string): Promise<void>;
    handleBgFlag(args: string[]): Promise<void>;
    remove(idOrName: string | undefined): Promise<void>;
    respawn(idOrName: string | undefined): Promise<void>;
    /**
     * `codebuddy respawn --all` —— 重启每个运行中的会话。
     *
     * 典型用途：升级 CLI 二进制后把所有后台会话一次性搬到新版。
     * 只重启进程还活着的会话（对齐文档 "every running session"）；
     * shell 作业（state.exec）不是模型会话，跳过。单个失败不中断其余。
     */
    respawnAll(): Promise<void>;
    /**
     * 和 {@link resolveJob} 一样按 id/name/sessionId 找，但找不到时不报错。
     *
     * `attach` 要先试 job、再退回 PID 注册表，中途不能先喷一句
     * "Session not found" 又接着成功 —— 那比不打印还让人困惑。
     */
    private resolveJobQuietly;
    /** 按 job 短 id / 会话名 / sessionId 定位一个 job，并合并进程存活信息 */
    private resolveJob;
    private resolveSession;
    /** 断言 entry 非空，用于流式调用链中（resolve 后立即 require） */
    private requireSession;
    /**
     * fork 前确认目录已被信任；未信任则在前台终端问一次并持久化，返回是否可继续。
     *
     * `-p/--print`、`--acp` 的 worker 本身跳过 directoryTrust，不需要问。
     * 没有交互终端、目录是家目录 / 系统目录、或 worker 读不到 USER 档设置时，
     * 信任传不到 worker：直接拒绝并提示，而不是 fork 一个必然卡死的 worker。
     */
    protected ensureDirectoryTrusted(cwd: string, args: string[]): Promise<boolean>;
    /** cwd 所在 git 仓库根；不在仓库里返回 undefined（worktree 模式随后会自己报错） */
    protected findGitRoot(cwd: string): Promise<string | undefined>;
    /**
     * args 里是否开启了某个布尔 flag。
     *
     * 跳过所有必带值 flag 的值（避免 `--name -p` 里的值被当 flag）；
     * `--flag=false` 视为未开启（commander 对布尔 flag 的 `=value` 不会当 true）。
     */
    private hasFlag;
    private log;
    private error;
    private formatRow;
    private truncatePath;
    private formatTimeAgo;
    /** 从 args 中提取 --session-id 的值（用户可能自己传了一个） */
    private extractSessionIdArg;
    /**
     * 确保 args 里带上 --session-id。
     *
     * agent view 需要在 fork 之前就知道会话 id 才能建好 job 目录，
     * 所以这里主动把它固定下来而不是让子进程自己随机生成。
     */
    private ensureSessionIdArg;
    /** 取第一个非 flag 位置参数作为原始 prompt（用于 job 的 intent） */
    private extractPromptArg;
    /** 从 args 里抽 `--exec <cmd>` / `--exec=<cmd>`（未给出时返回 undefined） */
    private extractExecArg;
    /** 从 args 中提取 --name <value> 或 --name=<value> */
    private extractNameArg;
    /**
     * 持续跟踪日志文件输出（类似 tail -f）。
     * 使用 fs.watch 监听文件变化，增量读取新内容。
     * Ctrl+C 断开时只退出当前进程，不影响后台会话。
     */
    private tailFollow;
}
