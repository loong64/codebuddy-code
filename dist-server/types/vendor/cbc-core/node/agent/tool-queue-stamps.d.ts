/**
 * 工具排队戳记的契约半边（#220489）。
 *
 * SDK 调度器在提交与获准执行两个时刻把毫秒时间戳写进 `toolCall.__codebuddyLocal`，
 * 同时记下它对「本次入参是否并发安全」的判定。这里只定义键名与只读解析，不产生数据：
 * 真实值由 `@openai/agents-core` 的 `codebuddyExecuteToolRunsInModelOrder` 写入。
 *
 * 该 sideband 不会进入 provider payload（`sdk-session-resume.spec` 有断言），也能随
 * `RunState` 往返存活，与 `argumentsRepaired` 同一机制，因此不需要另建通道。
 */
/** 一次工具调用的调度观测结果。 */
export interface ToolQueueObservation {
    /**
     * 从提交到获准执行的毫秒数；非负整数。
     * 只有确实开始执行才有值——排队中取消、审批未回或延后重入队的调用没有。
     */
    waitMs?: number;
    /** 调度器对本次入参的实际判定，宿主不重复计算。 */
    concurrencySafe?: boolean;
}
/**
 * 读取调用真实的排队等待与并发判定。
 *
 * `waitMs` 需要两个戳记都落在同一次调用上：只有入队戳记（等待中被取消、延后审批）
 * 时返回 undefined，让调用方省略字段而不是写 0。时钟回拨按 0 计，不写负数。
 */
export declare function readToolQueueObservation(toolCall: unknown): ToolQueueObservation;
//# sourceMappingURL=tool-queue-stamps.d.ts.map