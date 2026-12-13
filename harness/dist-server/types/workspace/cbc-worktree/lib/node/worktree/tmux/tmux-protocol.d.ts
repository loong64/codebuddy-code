/**
 * Tmux 服务协议定义
 */
export declare const TmuxService: unique symbol;
/**
 * Tmux 会话创建选项
 */
export interface TmuxSessionOptions {
    /** worktree 工作目录 */
    worktreePath: string;
    /** worktree 分支名 */
    worktreeBranch: string;
    /** 仓库名称（用于生成会话名） */
    repoName: string;
    /** 使用经典模式（非 iTerm2 集成） */
    useClassic?: boolean;
}
/**
 * Tmux 可用性检查结果
 */
export interface TmuxAvailability {
    /** 是否可用 */
    available: boolean;
    /** 错误信息（不可用时） */
    error?: string;
}
/**
 * Tmux 服务接口
 */
export interface ITmuxService {
    /**
     * 检查 tmux 是否可用
     */
    isAvailable(): Promise<TmuxAvailability>;
    /**
     * 创建并连接 tmux 会话
     * @returns 会话名称
     */
    createSession(options: TmuxSessionOptions): Promise<string>;
    /**
     * 关闭 tmux 会话
     */
    killSession(sessionName: string): Promise<void>;
    /**
     * 检查会话是否存在
     */
    sessionExists(sessionName: string): boolean;
    /**
     * 获取当前 tmux prefix 键
     */
    getPrefix(): string;
    /**
     * 检测是否在 iTerm2 中运行
     */
    isITerm2(): boolean;
    /**
     * 检测是否已在 tmux 会话中
     */
    isInsideTmux(): boolean;
}
