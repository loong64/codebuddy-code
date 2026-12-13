/**
 * SessionStart hook：在 session 恢复（`source === 'resume'` / `'compact'`）
 * 时，根据 `session.meta.activeGoal` 重新注册 prompt-type Stop hook，并让未暂停的
 * 目标提交一轮自动续跑，和 Codex 的 thread resume 语义一致。
 *
 * 走 internal Hook 路径而非命令拦截器，是因为：
 *   1. SESSION_START 事件已经是 hooks 系统的标准入口；不必为 /goal 专门接
 *      session-manager 生命周期。
 *   2. Hook 自带 priority + source 匹配，与 `StructuredOutputSessionStartHook`
 *      模式一致，新增/移除都是局部改动，可维护。
 *   3. 单测时只需 mock GoalService，断言 restoreFromMeta 是否被调用。
 *
 * 不抛错 / 不阻塞：恢复失败不应阻断 session 启动，只记录 warn。
 */
import { Hook, HookInput, HookPriority } from '../../../../../node/hooks/hook-protocol.js';
import { HookEvent, HookExecutionResult } from '../../../../../vendor/cbc-shared/node/index.js';
import { Logger } from '../../../../telemetry/lib/common/index.js';
import { GoalService } from './goal-protocol.js';
export declare class GoalSessionStartHook implements Hook {
    readonly event = HookEvent.SESSION_START;
    readonly priority = HookPriority.Normal;
    protected readonly logger: Logger;
    protected readonly goalService: GoalService;
    protected init(): void;
    execute(input: HookInput): Promise<HookExecutionResult | undefined>;
}
