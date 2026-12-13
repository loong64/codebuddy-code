/**
 * Tmux 服务实现
 *
 * 提供 tmux 会话管理功能，支持在独立终端窗口中运行 worktree 会话。
 * 特别针对 iTerm2 提供了集成支持。
 */
import type { ITmuxService, TmuxAvailability, TmuxSessionOptions } from './tmux-protocol.js';
export declare class TmuxServiceImpl implements ITmuxService {
    /**
     * 检查 tmux 是否可用
     */
    isAvailable(): Promise<TmuxAvailability>;
    /**
     * 创建并连接 tmux 会话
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
    /**
     * 显示 iTerm2 集成提示
     */
    private showITerm2Tip;
    /**
     * 创建新的 tmux 会话
     */
    private createTmuxSession;
    /**
     * 连接到现有的 tmux 会话
     */
    private attachTmuxSession;
}
