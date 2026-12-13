/**
 * Worktree 会话管理服务
 *
 * 负责 worktree 会话的生命周期管理：
 * - 创建会话（解析名称、创建 worktree、切换目录）
 * - 退出处理（变更检测、显示选项、执行清理）
 * - 状态维护
 */
import type { IWorktreeSessionManager, WorktreeExitChoice, WorktreeExitOperationResult, WorktreeSessionState } from './worktree-protocol.js';
export declare class WorktreeSessionManagerImpl implements IWorktreeSessionManager {
    private worktreeService;
    private changeDetector;
    private nameGenerator;
    private prParser;
    private sessionManager;
    private tmuxService?;
    private cwdService;
    private hookManager;
    private sessionStore;
    /**
     * 当前 worktree 会话状态
     * 在进程生命周期内维护
     */
    private currentSession;
    /** 当前进行中的删除操作，避免重复退出事件并发删除同一个 worktree。 */
    private removeOperation;
    private setSessionProgress;
    /**
     * 创建 worktree 会话
     */
    createSession(worktreeName: string | boolean, options?: {
        sessionId?: string;
        tmuxSessionName?: string;
        baseBranch?: string;
    }): Promise<WorktreeSessionState>;
    /**
     * 附加到一个已存在的 git worktree 并切换进入。
     *
     * 不创建新 worktree；先校验路径确实是当前仓库的 linked worktree（且非主工作树），
     * 通过后构造会话状态并 chdir，标记 `attached: true` 使退出时永不自动删除。
     */
    attachSession(worktreePath: string, options?: {
        sessionId?: string;
        tmuxSessionName?: string;
    }): Promise<WorktreeSessionState>;
    /**
     * 校验附加目标：必须是当前仓库 `git worktree list` 中的一个 linked worktree，
     * 且不是主工作树（附加到主工作树没有隔离意义）。
     */
    private validateAttachTarget;
    /**
     * 获取当前会话
     */
    getCurrentSession(): WorktreeSessionState | null;
    /**
     * 检查是否在 worktree 会话中
     */
    isInWorktreeSession(): boolean;
    /**
     * 保留 worktree（退出时）
     */
    keepWorktree(): Promise<WorktreeExitOperationResult | undefined>;
    /**
     * 删除 worktree（退出时）
     *
     * 执行顺序：
     * 1. 检测变更（在 worktree 目录内，确保 git 命令正确执行）
     * 2. 执行删除（hook 可能需要访问 worktree 中的文件）
     * 3. 切换回原目录（worktree 已删除后再切换）
     * 4. 清除会话状态
     */
    removeWorktree(): Promise<WorktreeExitOperationResult | undefined>;
    private performRemoveWorktree;
    /**
     * 处理退出
     * 检测变更并根据情况显示退出选项或自动清理
     */
    handleExit(): Promise<WorktreeExitChoice>;
    /**
     * 根据用户选择执行退出操作
     */
    executeExitChoice(choice: WorktreeExitChoice): Promise<WorktreeExitOperationResult | undefined>;
    /**
     * 通过 WorktreeCreate hook 创建 worktree 会话
     */
    private createSessionWithHook;
    /**
     * 从 hook stdout 提取 worktree 路径
     * 取最后一个非空行作为路径
     */
    private extractWorktreePathFromStdout;
    /**
     * 通过 WorktreeRemove hook 删除 worktree
     * 失败只记录警告，不阻塞退出
     */
    private resolveEnteredCwd;
    private resolveHookEnteredCwd;
    private formatKeepWorktreeMessage;
    private removeWorktreeWithHook;
    /**
     * 关闭 tmux 会话
     */
    private killTmuxSession;
}
