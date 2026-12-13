/**
 * WorkflowSandboxBuilder —— 构造 sandbox 全局对象 + 创建 vm.Context + 跑 prelude。
 *
 * 单一职责:vm.createContext 的"装配工"。所有"暴露什么、不暴露什么"决策内聚在这里:
 * - 暴露:agent / parallel / pipeline / phase / log / args / console / setTimeout / clearTimeout /
 *        Promise / Symbol / Map / Set / JSON / RegExp / Number / Math(已被 prelude 替换)/Date(同上)
 * - 不暴露:require / process / fs / Buffer / global / globalThis / __dirname / __filename
 *
 * 不负责:race abort / 跑用户脚本(Runner 主控)。
 */
import * as vm from 'vm';
import { WorkflowExecution } from '../workflow-execution.js';
import { WorkflowRunRequest } from '../workflow-protocol.js';
import { WorkflowRuntimePrelude } from '../workflow-runtime-prelude.js';
export interface BuiltSandbox {
    /** 已注入 prelude 的 vm.Context */
    context: vm.Context;
    /** 在 finally 阶段调的清理函数 */
    dispose(): void;
}
export declare class WorkflowSandboxBuilder {
    private readonly prelude;
    constructor(prelude: WorkflowRuntimePrelude);
    build(request: WorkflowRunRequest, execution: WorkflowExecution): BuiltSandbox;
    /**
     * 装配 sandbox global 对象。把"哪些 hooks/utility 出现在 globalThis"集中在这里,
     * 后续要改暴露面只动这一个方法。
     */
    private composeGlobals;
    private toJsonSafe;
}
