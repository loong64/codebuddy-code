/**
 * SessionEnd hook：会话结束时把运行态目标转为暂停并落盘。
 *
 * 目标的运行态（Stop hook + 续跑）只存在于进程内。进程退出、会话被释放或切换到别的会话之后，
 * 没有任何东西在驱动它——所以它在数据里就必须是「暂停」，下次 resume 时才不会自己续跑，
 * 用户明确继续（`/goal resume` / 继续按钮）才恢复。覆盖 TUI、旧 ACP、server（harness）三条链路：
 * 它们的会话结束都经 `SessionHookManager.executeSessionEndHooks`。
 *
 * `clear` 例外：`/goal` 的清屏路径自己处理目标，这里不重复动作。被 SIGKILL / 崩溃杀掉的进程走不到
 * 这里，恢复路径（`restoreFromMeta` / `reconcileFromHistory`）会保留上一进程遗留的 active
 * 目标，并在冷恢复时自动提交下一轮；只有显式暂停或正常退出时落盘的 paused 状态才保持暂停。
 *
 * 不抛错 / 不阻塞退出：失败只记录 warn。
 */
import { Hook, HookInput, HookPriority } from '../../../../../node/hooks/hook-protocol.js';
import { HookEvent, HookExecutionResult } from '../../../../../vendor/cbc-shared/node/index.js';
import { Logger } from '../../../../telemetry/lib/common/index.js';
import { GoalService } from './goal-protocol.js';
export declare class GoalSessionEndHook implements Hook {
    readonly event = HookEvent.SESSION_END;
    readonly priority = HookPriority.Normal;
    protected readonly logger: Logger;
    protected readonly goalService: GoalService;
    protected init(): void;
    execute(input: HookInput): Promise<HookExecutionResult | undefined>;
}
