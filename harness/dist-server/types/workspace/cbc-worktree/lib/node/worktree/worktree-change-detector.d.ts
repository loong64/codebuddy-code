/**
 * Worktree 变更检测服务
 *
 * 检测 worktree 中的变更：
 * - 未提交的文件（工作区 + 暂存区）
 * - 未推送的提交（相对于原始 HEAD）
 * - 变更文件列表
 */
import type { IWorktreeChangeDetector, WorktreeChangeInfo } from './worktree-protocol.js';
export declare class WorktreeChangeDetectorImpl implements IWorktreeChangeDetector {
    /**
     * 检测 worktree 中的变更
     */
    detect(worktreePath: string, originalHeadCommit?: string): Promise<WorktreeChangeInfo>;
    /**
     * 获取 git status 输出
     */
    private getGitStatus;
    /**
     * 获取工作区修改的文件（未暂存）
     */
    private getModifiedFiles;
    /**
     * 获取已暂存的文件
     */
    private getStagedFiles;
    /**
     * 获取未推送的提交数
     */
    private getUnpushedCommitCount;
}
