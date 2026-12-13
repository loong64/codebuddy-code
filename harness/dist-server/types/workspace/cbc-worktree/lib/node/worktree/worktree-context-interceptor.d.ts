/**
 * Worktree 上下文拦截器
 *
 * 在 Agent 拦截器管道中注入 worktree 上下文提示。
 * 让 LLM 知道自己在隔离的 worktree 环境中运行，避免 cd 到主仓库。
 *
 * 优先级：1190（在 SystemReminderContext 之后，TeamContext 之前）
 */
import { AgentRunInterceptor, AgentRunInterceptorPriority, AgentRunRequest } from '../../../../../vendor/cbc-core/node/index.js';
import { Logger } from '../../../../telemetry/lib/common/index.js';
import type { IWorktreeSessionManager } from './worktree-protocol.js';
export declare class WorktreeContextInterceptor implements AgentRunInterceptor {
    priority: AgentRunInterceptorPriority;
    protected readonly logger: Logger;
    protected readonly worktreeSessionManager?: IWorktreeSessionManager;
    /**
     * 拦截请求，注入 worktree 上下文
     */
    intercept(request: AgentRunRequest): Promise<void>;
    /**
     * 判断是否需要注入 worktree 提示
     *
     * 只在以下情况注入：
     * 1. 第一条消息
     * 2. 恢复会话时
     * 3. 历史消息中没有 worktree 提示（可能被压缩）
     */
    private shouldInjectWorktreePrompt;
}
