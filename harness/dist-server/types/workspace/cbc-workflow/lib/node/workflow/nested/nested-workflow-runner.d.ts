/**
 * NestedWorkflowRunner —— 在父 workflow 内联跑保存的子 workflow。
 *
 * 单一职责:把 (childName, childArgs, parentExecution) → 子 workflow 的最终输出。
 *
 * 关键约束(对齐深度文档 §"嵌套规则"):
 * - **只允许一层嵌套**:子 workflow 里再调 workflow() → 立即抛错。
 *   实现方式:子 sandbox 不暴露 `workflow` hook(由 callerExecution 注入与否控制)。
 * - 子 workflow 不开新 phase 计数:phase 在子 sandbox 里降级为 no-op。
 *   实现方式:在 buildSandbox 时把 `phase` 替换成 pass-through。
 * - log/console 加 `[<childName>]` 前缀,与父分隔。
 * - 父 abort 一并停子:共享 abortSignal。
 * - cache key 链共享:子 workflow 的 agent() 链接到父链上。
 *   实现方式:复用父 Execution 的 callAgent,而不是新建 child Execution。
 *   也就是说子 workflow 是"在父 sandbox 上跑一段不同的脚本",共享所有 hook 与 budget。
 *
 * 不负责:解析 / 编译子脚本(走标准 Resolver+Parser+Compiler 链);也不负责 args 透传到 sandbox。
 */
import type { WorkflowExecution } from '../workflow-execution.js';
import type { WorkflowCompileResult, WorkflowRunRequest } from '../workflow-protocol.js';
import { WorkflowRuntimePrelude } from '../workflow-runtime-prelude.js';
export interface NestedRunRequest {
    /** 子 workflow 名字(给 log 前缀用) */
    name: string;
    /** 编译好的子 workflow 脚本 */
    compiled: WorkflowCompileResult;
    /** 透传给子 sandbox 的 `args` 全局值 */
    args: unknown;
    /** 父 workflow 的 RunRequest;共享 abortController */
    parentRequest: WorkflowRunRequest;
    /** 父 workflow 的 Execution;子 workflow 的 hooks 复用它(共享 cache 链 + budget + journal) */
    parentExecution: WorkflowExecution;
}
export declare class NestedWorkflowRunner {
    private readonly prelude;
    constructor(prelude: WorkflowRuntimePrelude);
    run(req: NestedRunRequest): Promise<unknown>;
    /**
     * 构造嵌套 sandbox 的全局对象。
     * - agent / parallel / pipeline 复用父 Execution
     * - phase 退化为 no-op(直接调 body)
     * - workflow 不暴露(防套娃)
     * - log 加前缀
     */
    private composeNestedSandbox;
    private awaitTopLevel;
    private toJsonSafe;
}
