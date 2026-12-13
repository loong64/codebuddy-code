/**
 * StructuredOutputRetryPolicy —— 一次失败后让子 agent 用追加的"修正提示"再跑一次。
 *
 * 单一职责:策略对象。把"校验失败 → 是否重试 + 怎么改 prompt"内聚在这里。
 *
 * 与 SubagentThrottleRetry 的差别:
 * - throttle:跑两遍同一份 spec,中间睡 45s
 * - schema:第二次跑时 prompt 末尾追加"上次输出不合法,请只返回符合 schema 的 JSON"
 */
import { WorkflowSubagentSpec } from '../workflow-protocol.js';
import { StructuredOutputValidationError } from './structured-output-validator.js';
export declare class StructuredOutputRetryPolicy {
    /**
     * 决定是否重试。仅在 spec.schema 存在 + 已重试次数未到上限时返回新 spec。
     */
    next(spec: WorkflowSubagentSpec, attempt: number, error: StructuredOutputValidationError): WorkflowSubagentSpec | null;
    private buildCorrectionPrompt;
}
