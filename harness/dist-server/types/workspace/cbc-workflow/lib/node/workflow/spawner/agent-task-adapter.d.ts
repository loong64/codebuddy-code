/**
 * AgentTaskAdapter —— 把 WorkflowSubagentSpec 翻成 AgentTask + 提供 SubagentExecution 形态。
 *
 * 单一职责:适配。只做:
 * - new AgentTask(从 DI)
 * - init() prompt + agentType + model + maxTurns
 * - registerTask(skip status)
 * - wait():await task.execute(),把结果包成 WorkflowSubagentResult
 * - abort():调 task.abortController.abort()
 * - lastActivityAt:从 task.toolCallHistory 末项时间戳推
 *
 * 不负责:
 * - schema 校验(Validator 干)
 * - stall watchdog(Watchdog 干)
 * - throttle retry(ThrottleRetry 干)
 * - abort 桥接(AbortBridge 干)
 */
import { SubagentExecution, SubagentExecutionFactory, WorkflowSubagentSpec } from '../workflow-protocol.js';
import { SubagentPromptBuilder } from '../workflow-subagent-prompts.js';
export declare class AgentTaskExecutionFactory implements SubagentExecutionFactory {
    protected readonly promptBuilder: SubagentPromptBuilder;
    create(spec: WorkflowSubagentSpec, parentSession: unknown): SubagentExecution;
}
