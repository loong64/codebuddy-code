/**
 * Worktree 核心服务实现
 *
 * 负责 Git worktree 的创建、删除、列表等核心操作
 */
import type { IWorktreeService, WorktreeCreateOptions, WorktreeCreateResult, WorktreeRemoveOptions } from './worktree-protocol.js';
export declare class WorktreeServiceImpl implements IWorktreeService {
    private initializer;
    private cwdService;
    /**
     * 创建 worktree
     *
     * 注意：复用已有 worktree 时，跳过全部初始化步骤：
     * - 不会重新复制 settings.local.json
     * - 不会重新创建 symlink 目录
     * - 不会重新处理 .worktreeinclude
     * - 不会重新配置 core.hooksPath
     */
    create(name: string, options?: WorktreeCreateOptions): Promise<WorktreeCreateResult>;
    /**
     * 检查 worktree 是否存在
     */
    exists(name: string): Promise<boolean>;
    /**
     * 删除 worktree
     */
    remove(worktreePath: string, options?: WorktreeRemoveOptions): Promise<void>;
    /**
     * 列出所有 worktree
     */
    list(): Promise<string[]>;
    /**
     * 获取 Git 仓库根目录
     */
    findGitRoot(cwd: string): Promise<string | undefined>;
    /**
     * cwd 是否在一个 linked worktree 内（非主工作树）。
     *
     * 主工作树的 git-dir 就是 common-dir；linked worktree 的 git-dir 指向
     * `<主仓>/.git/worktrees/<name>`，两者必然不同。这比路径特征判断可靠：
     * 用户自建的 worktree 可以在任意目录。
     */
    isLinkedWorktree(cwd: string): Promise<boolean>;
    /**
     * 获取当前分支名
     */
    getCurrentBranch(cwd: string): Promise<string>;
    /**
     * 获取当前 HEAD commit hash
     */
    getHeadCommit(cwd: string): Promise<string>;
    /**
     * 确定基准分支
     *
     * 标准模式下基于远程默认分支创建 worktree，确保起点始终是干净的主干。
     * 降级链：远程默认分支 → 常见主干分支名探测 → 当前 HEAD
     *
     * GitLab MR 支持注意事项：
     * - 要求当前仓库的 remote origin 指向 GitLab 服务器
     * - GitLab 需要配置允许 fetch merge request refs
     * - 如果条件不满足，fetch 会失败并回退到标准模式
     */
    private determineBaseBranch;
    /**
     * 获取远程默认分支名
     *
     * 优先级：
     * 1. git symbolic-ref refs/remotes/origin/HEAD（本地缓存的远程 HEAD 指向）
     * 2. git ls-remote --symref origin HEAD（直接查询远程，需要网络）
     * 3. 顺序探测常见主干分支名：main, master, develop, trunk
     * 4. 最终降级到当前分支
     */
    private getRemoteDefaultBranch;
    private findPrimaryWorktree;
    /**
     * 删除分支（如果存在）
     */
    private deleteBranchIfExists;
    /**
     * 回滚失败的 git worktree add：此时 worktree 可能未完整检出，
     * 不能依赖从 worktreePath 反查仓库，统一以主仓库为准清理目录、记录和分支。
     */
    private rollbackFailedAdd;
    /**
     * 带重试的分支删除
     * git worktree remove 后文件系统可能尚未释放锁，
     * 立即执行 git branch -D 可能失败，需要重试。
     */
    private deleteBranchWithRetry;
    /**
     * 获取 Git 环境变量
     * 禁用交互式提示，避免 fetch 时卡住
     */
    private getGitEnv;
    /**
     * 执行 Git 命令
     */
    private executeGitCommand;
}
