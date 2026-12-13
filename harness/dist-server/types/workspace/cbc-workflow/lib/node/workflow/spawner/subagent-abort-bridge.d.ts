/**
 * SubagentAbortBridge —— 把 workflow abortSignal 桥到 SubagentExecution.abort。
 *
 * 单一职责:抓 spec.abortSignal 的 'abort' 事件,转发到 execution.abort()。
 * 提供 dispose() 解绑 listener,避免泄漏。
 */
import { SubagentExecution } from '../workflow-protocol.js';
export declare class SubagentAbortBridge {
    private readonly signal;
    private listener;
    constructor(signal: AbortSignal, execution: SubagentExecution);
    dispose(): void;
}
