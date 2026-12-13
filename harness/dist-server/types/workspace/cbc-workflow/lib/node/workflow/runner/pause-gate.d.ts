/**
 * PauseGate —— per-run 的暂停闸门。
 *
 * 单一职责:让 sandbox 内的 agent() 入口在用户按下 `p` 时挂起,直到用户再按 `p` 恢复。
 *
 * 语义(对齐 CC `pause/resume the run`):
 * - **只挡新 agent 的 spawn**。已经在飞的 agent 不中止、跑完进 cache。
 * - 对外只暴露三个动作:`pause()` / `resume()` / `await waitIfPaused(signal?)`。
 * - 已 paused 时再 pause = 幂等 no-op;未 paused 时 resume = 幂等 no-op。
 *
 * 为什么不复用 Semaphore:
 * - Semaphore 是 N-槽并发限制器,每个 agent 占一个槽,acquire/release 配对。
 * - PauseGate 是全局开关,不绑 token、不计数,所有挂起的 agent 在 resume 时**一起**放行。
 * - 强行复用会让"暂停 = 把所有槽吞掉"语义混乱(还要管释放),不如单独写。
 *
 * 不复用 abort 桥接:
 * - abort 是单向终止,resolve 后无法取消。
 * - pause 需要"等待恢复信号继续",二者方向相反。
 */
export declare class PauseGate {
    private paused;
    /** 当前挂起的 resolver 列表。resume 时一次性全部 resolve。 */
    private readonly waiters;
    /** 当前是否处于 paused 态。UI 用它切换 hint bar 文案。 */
    isPaused(): boolean;
    /**
     * 进入 paused 态。后续 `waitIfPaused()` 会挂起,直到 `resume()` 被调用。
     * 已 paused 时 no-op,返回 false 标识"无变化";新进入 paused 返回 true。
     */
    pause(): boolean;
    /**
     * 退出 paused 态,唤醒所有挂起的 waiter。
     * 已 running 时 no-op,返回 false;成功恢复返回 true。
     *
     * 实现细节:resolve waiters 时**先清空数组再逐个调**,避免 waiter 内若立刻又 await
     * waitIfPaused() 时把自己 push 回去导致死循环(虽然语义上 paused=false 时 waitIfPaused
     * 会立刻返回,但留个心眼)。
     */
    resume(): boolean;
    /**
     * 若当前 paused,挂起直到 resume();否则立即返回。
     *
     * `signal` 可选:挂起期间若 signal 被 abort,Promise 会 reject AbortError 让上层
     * 走原本的 abort 路径(callAgent 已 catch)。这避免 pause 期间用户按 x 全停时,
     * pause-gate 把 abort 信号吞了导致脚本"假冻"。
     */
    waitIfPaused(signal?: AbortSignal): Promise<void>;
}
