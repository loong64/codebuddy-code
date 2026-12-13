/**
 * WorktreeIsolationStrategy —— 子 agent 走 worktree 隔离的策略。
 *
 * 单一职责:借/还 worktree,把 worktree 路径作为 cwd 透传给子 agent 期间。
 *
 * 行为(对齐深度文档 isolation:'worktree'):
 * - 借 worktree 名 `wf-<runId-short>-<index>` 避免冲突
 * - 子 agent 运行期间 cwd 改向 worktree 路径(由 caller 包 cwdService.runWithCwd)
 * - 子 agent 完成后:
 *     - 若无变更:`remove({ deleteBranch: true })` 清掉
 *     - 若有变更:保留 worktree,记日志
 * - 任意一步失败都不影响子 agent 主流程(降级到 inherit)
 *
 * 不负责:实际 spawn(那是 spawner 的事)。
 */
import { IWorktreeChangeDetector, IWorktreeService } from '../../../../../cbc-worktree/lib/node/index.js';
import { Logger } from '../../../../../telemetry/lib/common/index.js';
export interface IsolationLease {
    /** 子 agent 应当切到的 cwd(failed → undefined,caller 走默认 cwd) */
    cwd: string | undefined;
    /** 子 agent 完成后调一次,把资源还回去 */
    release(): Promise<void>;
}
export declare class WorktreeIsolationStrategy {
    private readonly worktreeService;
    private readonly changeDetector;
    private readonly runId;
    private readonly logger;
    private nextIndex;
    constructor(worktreeService: IWorktreeService, changeDetector: IWorktreeChangeDetector | undefined, runId: string, logger: Logger);
    /**
     * 借 worktree。失败时返回 cwd=undefined + no-op release(不阻断 spawn)。
     */
    lease(): Promise<IsolationLease>;
    private releaseWorktree;
    private detectChanges;
}
