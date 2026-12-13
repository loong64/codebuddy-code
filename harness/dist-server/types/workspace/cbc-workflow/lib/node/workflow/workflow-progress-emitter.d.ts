/**
 * WorkflowProgressEmitter —— workflow 进度事件总线 + 16ms 防抖。
 *
 * 单一职责:把模块内部产生的 progress event 广播给订阅者(UI、ACP、命令面板)。
 * 不与 telemetry 的 EventService 强耦合(后者用 enum,事件名不可任意扩展);
 * 真正落埋点由 Manager 在 run 起止处调用 telemetry,这里只做模块内事件总线。
 *
 * 实现:基于 Node.js 自带 EventEmitter,包一层接口暴露给上层。
 */
import type { WorkflowProgressEmitter, WorkflowProgressEvent } from './workflow-protocol.js';
export declare class WorkflowProgressEmitterImpl implements WorkflowProgressEmitter {
    private readonly bus;
    private pending;
    private flushTimer;
    constructor();
    emit(event: WorkflowProgressEvent): void;
    /** 订阅所有 workflow 进度事件 */
    on(handler: (event: WorkflowProgressEvent) => void): () => void;
    /** 仅测试用:立即 flush 并清空 timer */
    flushNow(): void;
    /**
     * OOM 防护 —— 由 WorkflowManager.finalizeRun 在 run 结束时调用。
     *
     * 语义变化：过去是"直接丢弃 pending"，会让订阅端观察到 `workflow_agent_finished`
     * 事件不必达（16ms debounce 窗口内落地的 event 会被吃掉）。现改为"flush 一次再
     * 归零"，同时在 dispatch 前剥掉 `agent.result` 大字段，两个目标同时满足：
     *   - 事件必达（stdio / ACP / completion dispatcher 都能拿到 agent_finished）
     *   - 不阻止 GC（`execution.dispose()` 释放的大对象不会被 listener 闭包持住）
     *
     * 注:listener 不清。listener 是订阅者(ACP bridge / completion dispatcher /
     * memory probe / print handler)的生命周期,跟着进程走,不属于 run 级资源。
     */
    /**
     * 在 run 结束时被 `WorkflowManager.finalizeRun` 调用。
     *
     * 语义（修复前 → 修复后）：
     *   - 修复前：把 pending 数组直接丢弃。副作用是 `workflow_agent_finished` 事件在
     *     16ms debounce 窗口末尾正好赶上 run 结束时会被吞掉，订阅端（stdio/ACP/completion
     *     dispatcher）**无法**依赖 `agent_finished` 必达。
     *   - 修复后：先 flush 一次把 pending 事件同步派发出去，再清空 timer/数组。这样：
     *       * 订阅者拿到所有 `agent_finished` 事件；
     *       * pending 数组和 timer 归零，emitter 不再跨 run 累积任何引用；
     *       * OOM 大头（`agent.result`，几十 KB×N）在 dispatch 前被剥离到一次性
     *         shallow copy 里，原 `WorkflowAgentRecord` 上的 result 引用由订阅者
     *         决定生命周期，emitter 自身不再持有；
     *       * `execution.dispose()` 稍后清空 execution 内部集合时不会与订阅者抢跑
     *         —— 因为 flush 是同步的，本函数返回时所有 handler 已经处理完。
     */
    cancelPending(): void;
    /**
     * 在派发给订阅者前把 `agent_finished` 事件里的 `agent.result` 字段剥掉。
     *
     * 背景：`WorkflowAgentRecord.result` 是子 agent 的完整输出（几十 KB JSON），
     * 用于 journal / cache 比对；UI/stdio/ACP 订阅者只需要 `resultPreview`。跨
     * run 复用的 emitter 一旦让事件带着 `result` 转手给 listener 闭包，就会阻止
     * `execution.dispose()` 释放这块内存 —— 这是 debounce 队列被强制丢弃的原始
     * 动机。改成 flush 之前主动剥离，两全其美（事件必达 + 不阻止 GC）。
     */
    private stripHeavyRefs;
    private isCriticalEvent;
    private scheduleFlush;
    private flushPending;
    private dispatch;
}
