/**
 * WorkflowAbortRacer —— Promise.race(topLevel, abortPromise) 的封装。
 *
 * 单一职责:把"用户脚本 returned 的 Promise"与"abortSignal 触发"做一次 race;
 * - 脚本先 settle:返回脚本结果。
 * - abort 先 settle:抛 WorkflowAbortedError。
 *
 * 实现要点:
 * - 监听 abort 后必须解绑(用 Promise.race + try/finally)。
 * - 仅在 topLevel 是 PromiseLike 时进入 race;否则直接 returned。
 */
export declare class WorkflowAbortRacer {
    private readonly abortSignal;
    constructor(abortSignal: AbortSignal);
    race<T>(topLevel: T | PromiseLike<T>): Promise<T>;
}
