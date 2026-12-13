/**
 * SubagentStallWatchdog —— 周期性检查 lastActivityAt,超 stallMs 无活动 → abort。
 *
 * 单一职责:监视一个 SubagentExecution 的活跃度。
 *
 * 行为(对齐 Claude Code VUO=180000):
 * - 默认 180_000 ms 无 tool 调用 → abort('stalled')
 * - 监视周期:max(stallMs / 6, 5_000) ms,且至少 5s 一次
 * - dispose() 停止监视(在 wait() 完成后立刻调)
 *
 * 不负责:决定 stall 后该不该重试(那是 ThrottleRetry / 调用方的事)。
 */
import { SubagentExecution } from '../workflow-protocol.js';
export declare class SubagentStallWatchdog {
    private readonly execution;
    private readonly stallMs;
    private readonly clock;
    private timer;
    private disposed;
    constructor(execution: SubagentExecution, stallMs?: number, clock?: () => number);
    dispose(): void;
    private scheduleCheck;
    private check;
}
