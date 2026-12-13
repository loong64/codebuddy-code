/**
 * REPL 展示附属记录仅由宿主实际执行边界生产；读取器不授予权限或证明来源可信。
 * rawInput/rawOutput/rawResponse 必须先经过既有安全准入，不能直接复制原工具结果。
 */
export declare const REPL_PRESENTATION_VERSION: 1;
export declare const REPL_PRESENTATION_MAX_CALLS = 256;
export declare const REPL_PRESENTATION_MAX_BYTES: number;
export declare const REPL_PRESENTATION_MAX_INPUT_BYTES: number;
export declare const REPL_PRESENTATION_MAX_TOTAL_INPUT_BYTES: number;
export declare const REPL_PRESENTATION_MAX_OUTPUT_BYTES: number;
export declare const REPL_PRESENTATION_MAX_TOTAL_OUTPUT_BYTES: number;
export declare const REPL_PRESENTATION_MAX_ERROR_LENGTH = 500;
export type ReplPresentationStatus = 'pending' | 'in_progress' | 'completed' | 'failed';
export type ReplPresentationJsonValue = null | boolean | number | string | ReplPresentationJsonValue[] | {
    [key: string]: ReplPresentationJsonValue;
};
export interface ReplToolOrigin {
    /** 真实外层工具调用 ID，不是 worker cell、RPC、pending 或 Agent task ID。 */
    containerToolCallId: string;
    /** 容器内开始顺序，不按完成时间重排。 */
    sequence: number;
    /** 调用时的模式快照；普通 REPL、Minimal、mcp-only 不自动参与提升。 */
    codeMode: 'all';
}
/** 只由可信内置 Agent 结果归一化，不接收 prompt、worktree 或任意 renderer 字段。 */
export interface ReplAgentRendererValue {
    taskId: string;
    alreadyLive?: boolean;
    agentId?: string;
    name?: string;
    teamName?: string;
    displayName?: string;
    subagentType?: string;
    agentType?: string;
    description?: string;
    color?: string;
    renamedFrom?: string;
    status?: string;
    duration?: number;
    toolCallCount?: number;
    error?: string;
}
export interface ReplAgentRenderer {
    type: 'agent-spawned' | 'team-member-spawned' | 'agent-output';
    value: ReplAgentRendererValue;
}
export interface ReplSubagentIdentity {
    type: string;
    description: string;
    isBackground: boolean;
    memberName?: string;
}
export interface ReplPresentationToolMetaData {
    replAgentRenderer?: ReplAgentRenderer;
    replSubagentIdentity?: ReplSubagentIdentity;
}
/**
 * 仅可信内置 Agent 的实际 ToolResult 可生产此历史切片，不接收工具自报来源。
 * 读取器只验证结构，不授予可信来源；历史加载仍由既有 owner 验证授权。
 */
export interface ReplSubAgentSlice {
    sessionId: string;
    afterId?: string;
    lastId?: string;
    /** 仅保留实际提供且已安全化的 descriptor，不补造缺失信息。 */
    descriptor?: ReplPresentationJsonValue;
}
export interface ReplPresentationCall {
    /** 真实内部执行 ID，与标准 ACP toolCallId、Hook 和审批工具关联一致。 */
    toolCallId: string;
    name: string;
    sequence: number;
    status: ReplPresentationStatus;
    startedAt: number;
    durationMs?: number;
    /** ACP v1 没有 cancelled 状态，取消使用 failed 加此事实。 */
    cancelled?: boolean;
    terminationReason?: string;
    error?: string;
    rawInput?: ReplPresentationJsonValue;
    /** 参数超限或未能安全展示时显式省略，不用空对象冒充原参数。 */
    rawInputOmitted?: boolean;
    rawInputBytes?: number;
    rawOutput?: ReplPresentationJsonValue;
    /** 仅保存既有工具展示所必需、已安全化且有界的响应元数据。 */
    rawResponse?: ReplPresentationJsonValue;
    toolMetaData?: ReplPresentationToolMetaData;
    subAgent?: ReplSubAgentSlice;
    /** 只表达真正的 Agent 父关系，与 REPL 容器关系正交。 */
    parentToolCallId?: string;
}
export interface ReplPresentation {
    version: typeof REPL_PRESENTATION_VERSION;
    containerToolCallId: string;
    codeMode: 'all';
    calls: ReplPresentationCall[];
    /** 超出记录预算而省略的真实调用数，不合成缺失调用。 */
    omitted: number;
}
/** 父工具只携带容器运行/异常/省略事实，不在心跳中反复发送全部 calls。 */
export interface ReplContainerMetadata {
    version: typeof REPL_PRESENTATION_VERSION;
    containerToolCallId: string;
    codeMode: 'all';
    status?: ReplPresentationStatus;
    cancelled?: boolean;
    terminationReason?: string;
    error?: string;
    omitted?: number;
    /** 已开始的真实调用数，不据此合成缺失的 children。 */
    callsCount?: number;
}
/** 读取字段值本身：wire 位于 _meta['codebuddy.ai'].toolMetaData.replOrigin。 */
export declare function readReplToolOrigin(value: unknown): ReplToolOrigin | undefined;
export declare function readReplContainerMetadata(value: unknown): ReplContainerMetadata | undefined;
/**
 * 验证已安全化的持久字段；版本不支持或事实损坏时保留外层 REPL 兜底。
 * 不解析旧 replToolCalls 摘要，不猜 ID、执行结果或未知终态。
 */
export declare function readReplPresentation(value: unknown): ReplPresentation | undefined;
