/**
 * Worktree 遥测事件定义
 *
 * 用于跟踪 worktree 功能的使用情况和性能指标。
 */
import { Logger } from '../../../../telemetry/lib/common/index.js';
export declare const WorktreeTelemetry: unique symbol;
/**
 * Worktree 创建事件数据
 */
export interface WorktreeCreatedEventData {
    /** worktree 名称 */
    name: string;
    /** 是否复用已有 worktree */
    reused: boolean;
    /** 是否为 PR 模式 */
    isPRMode: boolean;
    /** PR 编号（PR 模式时） */
    prNumber?: number;
    /** 创建耗时（毫秒） */
    durationMs: number;
    /** 是否使用 tmux */
    useTmux: boolean;
}
/**
 * Worktree 退出决策事件数据
 */
export interface WorktreeExitDecisionEventData {
    /** 退出决策 */
    decision: 'keep' | 'remove' | 'keep-kill-tmux';
    /** 是否有变更 */
    hasChanges: boolean;
    /** 未提交文件数 */
    uncommittedFiles: number;
    /** 未推送提交数 */
    unpushedCommits: number;
    /** worktree 存活时长（毫秒） */
    lifetimeMs: number;
}
/**
 * Worktree 遥测服务接口
 */
export interface IWorktreeTelemetry {
    /**
     * 记录 worktree 创建事件
     */
    trackWorktreeCreated(data: WorktreeCreatedEventData): void;
    /**
     * 记录 worktree 退出决策事件
     */
    trackWorktreeExitDecision(data: WorktreeExitDecisionEventData): void;
    /**
     * 记录 worktree 检测事件（检测到在 worktree 中运行）
     */
    trackWorktreeDetected(): void;
}
export declare class WorktreeTelemetryImpl implements IWorktreeTelemetry {
    protected readonly logger: Logger;
    /**
     * 记录 worktree 创建事件
     */
    trackWorktreeCreated(data: WorktreeCreatedEventData): void;
    /**
     * 记录 worktree 退出决策事件
     */
    trackWorktreeExitDecision(data: WorktreeExitDecisionEventData): void;
    /**
     * 记录 worktree 检测事件
     */
    trackWorktreeDetected(): void;
}
