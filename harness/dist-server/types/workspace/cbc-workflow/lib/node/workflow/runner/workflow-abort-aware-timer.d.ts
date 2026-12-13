/**
 * WorkflowAbortAwareTimer —— sandbox 里 setTimeout/clearTimeout 的安全替身。
 *
 * 单一职责:产出一对 setTimeout/clearTimeout 函数,让 sandbox 里的代码:
 * - 调用 setTimeout(cb, ms):正常等到 ms 后跑 cb;但 abort 时立即把所有未触发的 cb 一次性跑完(以避免
 *   await new Promise(r => setTimeout(r, ms)) 这种模式 hang 死)。
 * - 调用 clearTimeout(handle):标准行为。
 * - ms 上限钳到 60s(防止脚本 setTimeout(fn, Infinity) 把宿主拖死)。
 *
 * 不负责:race(topLevel, abort) —— 那是 AbortRacer 的事。
 */
export declare class WorkflowAbortAwareTimer {
    private readonly abortSignal;
    private readonly pending;
    private nextId;
    private readonly abortListener;
    private disposed;
    constructor(abortSignal: AbortSignal);
    /**
     * 暴露给 sandbox 的 setTimeout 函数。返回不透明 id(数字),避免泄露真 NodeJS.Timeout。
     */
    readonly setTimeoutFn: (cb: () => void, ms: number) => number;
    /**
     * 暴露给 sandbox 的 clearTimeout 函数。
     */
    readonly clearTimeoutFn: (id: number) => void;
    /**
     * runner finally 阶段调,清掉残留 timer。
     */
    dispose(): void;
    private flushAllOnAbort;
}
