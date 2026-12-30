/**
 * usage_update 派生构造器。
 *
 * 抽取自 `AcpUsagePublisher.doPublish` 的 `used` / `size` / `usageByCategory`
 * 计算逻辑，供**非 ACP 连接**路径复用（如 `/api/v1/sessions/:id/replay`）：
 * WorkBuddy Desktop 切换历史对话走 CLI HTTP replay，不经过 ACP `loadSession()`，
 * 因此需要在 replay 结果里补一条派生的 `usage_update`（含 `usageByCategory`），
 * 让上下文环 popover 在历史对话恢复后可用。
 *
 * 严格只读：不修改 `session.usage` / `session.history`，与 publisher 红线一致。
 */
import { type ContextWindowPreference, type ModelContextWindowLike, type Session } from '../../vendor/cbc-core/node/index.js';
import { type ToolLike, type UsageByCategory } from './usage-by-category-calculator';
/**
 * 客户端能力位：`initialize.clientCapabilities._meta['codebuddy.ai'].modelCallMetrics`。
 *
 * 声明后 `usage_update._meta.usage` 才带 `model_calls`（每次模型调用的耗时 / TTFT /
 * 结果 / 尝试次数 / finish_reason / 模型，#179641）。未声明的客户端报文与改造前一致：
 * 字段是纯增量，但老客户端没必要为不渲染的明细付带宽。
 */
export declare function clientSupportsModelCallMetrics(capabilities: unknown): boolean;
/** ACP `update._meta` 命名空间：上下文消耗 5 类目细拆（与 publisher 保持一致）。 */
export declare const META_KEY_CONTEXT_USAGE_BY_CATEGORY = "codebuddy.ai/usageByCategory";
/** Shared request/model-generation attribution for ACP and stream-json usage events. */
export declare const META_KEY_CONVERSATION_REQUEST_ID = "codebuddy.ai/requestId";
export declare const META_KEY_CONVERSATION_MESSAGE_ID = "codebuddy.ai/messageId";
/**
 * `usage_update._meta` 下的轮次积分累计快照：`{ [conversationRequestId]: totalCredit }`。
 * 实时帧携带本帧所属轮次的累计值，回放帧携带历史中各轮次的累计值；值为快照语义，
 * 消费方按 requestId 取大合并即可，重复投递不会重复计费。
 */
export declare const META_KEY_REQUEST_CREDITS = "codebuddy.ai/requestCredits";
/** 积分保留两位小数，避免长会话浮点累加误差。 */
export declare function roundCredit(value: number): number;
/**
 * 按 conversationRequestId 汇总历史中已结算的积分：
 * - 主模型调用：输出条目 / `model-usage` 上的 `providerData.rawUsage.credit`，同一次调用拆出的
 *   多个条目共用 messageId，只计一次；
 * - 子代理 / 生成工具：`credit-usage` 条目的 `providerData.credit`，按 stageId 去重。
 * 调用方负责筛出活跃分支（回放视图会剔除自定义条目，需另行补回积分类条目）。
 */
export declare function collectRequestCreditsFromHistory(history: readonly unknown[]): Record<string, number>;
/**
 * `_meta` 命名空间：当前上下文占用 token（= `getLatestUsage().inputTokens`）。
 *
 * 主要给 stream-json `result._meta` 用（ACP 链路的 used 走 `usage_update.used`
 * 顶层字段，无需此键）。CC stream-json 无独立「当前占用」字段——前端靠
 * `modelUsage[model].contextWindow` 反推；cbc 直接给出便于面板作分子。
 */
export declare const META_KEY_CONTEXT_USED = "codebuddy.ai/contextUsed";
/**
 * `_meta` 键：本轮实际生效的上下文预算 token 数（Issue #145200，面板分母）。
 *
 * 与 ACP `usage_update.size` 同一计算（`resolveSessionContextSize`，含会话档位）。
 * `modelUsage[model].contextWindow` 仍是模型物理窗口（对齐 CC），二者不可混用。
 * 算不出时不写该键，与 ACP 跳过推送一致。
 */
export declare const META_KEY_CONTEXT_WINDOW = "codebuddy.ai/contextWindow";
/** calculator 只消费日志的 `info`，此处收敛为最小契约。 */
export interface UsageUpdateBuilderLogger {
    info?: (message: string) => void;
    warn?: (message: string) => void;
    debug?: (message: string) => void;
}
/** 统计口径所需的最小 agent 视图（兼容真实 Agent 实例与测试桩）。 */
export interface UsageAgentLike {
    name: string;
    instructions?: unknown;
    tools?: unknown;
    getSystemPrompt?(runContext: unknown): Promise<unknown> | unknown;
    getAllTools?(runContext: unknown): Promise<ReadonlyArray<unknown>> | ReadonlyArray<unknown>;
}
/** builder 依赖的 AgentManager 子集（仅取模型信息，避免耦合完整实现）。 */
export interface UsageUpdateBuilderAgentManager {
    getDefault(): Promise<UsageAgentLike>;
    /** 按会话当前 Agent 名解析活跃 Agent（缺省回退默认 Agent）。 */
    get?(agentName: string): Promise<unknown>;
    /**
     * 会话档工具视图（session-agent-view）：会话级 deferred 连接器 / 技能 / 工具白名单
     * 只体现在视图重渲染后的工具描述里，进程级 agent.tools 看不到。
     *
     * 缺省（或返回基座）时退回进程级快照——历史调用方与测试桩无需实现。
     */
    sessionScopedAgentView?(session: Session, base: UsageAgentLike): Promise<UsageAgentLike>;
    /**
     * run 作用域克隆（合并会话 lane MCP / 模式工具投影），其 `getAllTools(new RunContext(session))`
     * 与模型实际请求同源：已应用 isEnabled / defer_loading / MCP toolFilter 过滤。
     */
    createRunScopedAgent?(agent: unknown, session?: Session): Promise<unknown>;
    /**
     * 会话 lane MCP 工具定义（`mcp__<server>__<tool>`）。它们不写进 `agent.tools`，
     * 只能由此按工具来源归入 mcp 类目（#174522）。
     */
    sessionScopedMcpTools?(session: Session): Promise<ReadonlyArray<ToolLike>>;
    /**
     * 按 id 在【全量模型目录】解析模型（与 getConfigOptions 的 getCurrentModelLanguageConfig
     * 及 pre-message-compact-interceptor 同源）。用它替代旧的 getModels(agent).find，避免
     * 会话模型不在默认 agent 子集时回退默认模型、算错 ring 分母。
     */
    resolveModel(modelStr: string): Promise<{
        id?: string;
        maxInputTokens?: number;
        contextWindow?: ModelContextWindowLike;
    } | undefined>;
    getModel(agentName: string): Promise<{
        id?: string;
        maxInputTokens?: number;
        contextWindow?: ModelContextWindowLike;
    } | undefined>;
}
/** 构造成功时的派生结果。 */
export interface BuiltSessionUsageUpdate {
    used: number;
    size: number;
    usageByCategory?: UsageByCategory;
}
export interface UsageUpdateBuilderSessionManager {
    getOverrideContextWindow(sessionId: string): number | undefined;
    getConfiguredContextWindowPreference?(session: Session, modelId?: string): ContextWindowPreference | undefined;
}
/**
 * 解析 session 当前选中模型的 context size（= 生效预算，含会话 override / 配置偏好 / 远端默认档）。
 * 无法确定时返回 undefined，调用方据此跳过派生（避免假分母）。
 */
export declare function resolveSessionContextSize(session: Session, agentManager: UsageUpdateBuilderAgentManager, logger?: UsageUpdateBuilderLogger, overrideContextWindow?: number, sessionManager?: UsageUpdateBuilderSessionManager): Promise<number | undefined>;
/**
 * 把 agent 的系统提示词 resolve 成纯字符串。
 *
 * 优先走 `agent.getSystemPrompt(RunContext)`（与模型请求同源，包含会话级
 * systemPrompt / appendSystemPrompt 与当前工具模式的追加指令）；否则回退读取
 * `instructions`（string 或惰性函数），同样传入真实 RunContext。
 */
export declare function resolveSystemInstructions(agent: unknown, session: Session): Promise<string>;
/** 提取 agent 当前装载的 tool 数组（calculator 仅消费 name/description/schema）。 */
export declare function resolveActiveTools(agent: unknown): ToolLike[];
/**
 * 解析会话当前活跃 Agent 的基座（不套会话视图、不合并 run 作用域 MCP）。
 * session.agentName 记录会话实际运行的 Agent（含 @agent / 站立模式切换）；解析失败
 * 或测试桩未提供 get() 时回落默认 Agent。
 */
export declare function resolveUsageBaseAgent(agentManager: Pick<UsageUpdateBuilderAgentManager, 'getDefault' | 'get'>, session: Session): Promise<UsageAgentLike>;
/**
 * 解析「统计口径」用的 agent：活跃 Agent 基座 + 会话视图。
 *
 * 2026-12 起统计优先走 run 作用域 Agent（见 resolveSessionUsageStatics），本函数保留
 * 给需要会话工具视图的回退路径与历史调用方。
 */
export declare function resolveUsageAgentView(agentManager: Pick<UsageUpdateBuilderAgentManager, 'getDefault' | 'get' | 'sessionScopedAgentView'>, session: Session): Promise<UsageAgentLike>;
/**
 * 统计侧读取模型可见定义（run 作用域克隆 / getAllTools / MCP listTools）的**总**耗时预算。
 * 统计是旁路能力，MCP 慢或断连时必须降级，不能拖住 usage_update 的发布，更不能长时间
 * 阻塞 turn 起点的缓存预热（sessions.ts 在 dispatch 前 await 它）。各步骤共享同一个
 * deadline，整条链最坏也只多等这一段时间，而不是各步超时相加。
 */
export declare const USAGE_STATICS_TIMEOUT_MS = 5000;
export type UsageCategoryAgentManager = Pick<UsageUpdateBuilderAgentManager, 'getDefault' | 'get' | 'sessionScopedAgentView' | 'createRunScopedAgent' | 'sessionScopedMcpTools'>;
/**
 * 解析模型实际请求装载的工具定义：
 * 优先 `runAgent.getAllTools(new RunContext(session))`——SDK 同一套过滤链已剔除
 * 禁用工具、defer_loading 内置工具与被 MCP toolFilter 过滤的延迟连接器工具。
 * 宿主未提供该方法时退回原始 `agent.tools` + 会话 MCP 工具，保持旧行为。
 *
 * `options.runScoped === false` 表示 agent 不是 run 克隆（降级为基座/会话视图），其
 * `getAllTools` 看不到会话 lane MCP，需按工具名去重后补齐 `sessionScopedMcpTools`，
 * 避免「连接器及 MCP」在降级路径漏计（#174522）。缺省视为 run 克隆，不补。
 */
export declare function resolveUsageTools(agentManager: Pick<UsageUpdateBuilderAgentManager, 'sessionScopedMcpTools'>, session: Session, agent: UsageAgentLike, logger?: UsageUpdateBuilderLogger, options?: {
    runScoped?: boolean;
    deadline?: number;
}): Promise<ToolLike[]>;
/**
 * 解析分类统计的静态部分（systemPrompt + 模型实际可见工具）。全量与增量路径共用，
 * 保证口径一致。
 */
export declare function resolveSessionUsageStatics(session: Session, agentManager: UsageCategoryAgentManager, logger?: UsageUpdateBuilderLogger): Promise<{
    systemPrompt: string;
    tools: ToolLike[];
}>;
/**
 * 当前模型可见窗口内的对话历史：去掉 /clear 前的历史，并只保留最近一次自动压缩
 * 边界之后的内容（历史窗口与 estimateSessionInputTokens 同口径；estimate 侧的工具集
 * 仍取原始 `agent.tools`，不在本函数范围内）。
 */
export declare function resolveUsageHistory(session: Session): Session['history'];
/**
 * 会话 lane MCP 工具定义：不写进 `agent.tools`，只在 run 克隆的 `mcpServers` 上，
 * 统计必须单独取，否则「连接器及 MCP」漏掉直连工具（#174522）。
 * 失败只降级为「不统计这部分」，不影响对话与其它类目。
 */
export declare function resolveSessionMcpTools(agentManager: Pick<UsageUpdateBuilderAgentManager, 'sessionScopedMcpTools'>, session: Session, deadline?: number, logger?: UsageUpdateBuilderLogger): Promise<ToolLike[]>;
/**
 * 计算 session 的 5 类目 usageByCategory。任何步骤抛错都吞掉 + warn，返回
 * undefined（调用方据此不写 usageByCategory 字段）。
 */
export declare function computeSessionUsageByCategory(session: Session, agentManager: UsageCategoryAgentManager, used: number, logger?: UsageUpdateBuilderLogger): Promise<UsageByCategory | undefined>;
/**
 * 估算「本轮将发给模型的输入总 token」，用于 prompt_start / compacted 占位帧
 * （此刻 getLatestUsage 拿不到 fresh usage / 仍是压缩前旧值）。
 *
 * 用 `TokenUtils.estimateTokensRough`——cbc-core 判断压缩阈值的同一把尺子，比 byCategory
 * 相对权重更贴近系统认知。输入 = systemPrompt + tools + 清空及压缩后的 history（逐项剥图片避免
 * base64 爆表）+ 可选 pendingInputText，再乘保守系数。任何步骤抛错则 warn 并返回 0
 * （调用方跳过、不推假值）。
 *
 * @param options.pendingInputText prompt_start 时当前用户输入尚未写入 session.history
 *   （publish 早于 promptEvent.next 触发的 admission），显式计入避免大输入 / 队列 prompt
 *   期间环显示上一轮旧占用。
 * @param options.requireCompactionBoundary compacted 帧专用。blocking 压缩不往运行态
 *   history 写 isCompacted/isSummary 边界（summary 在下一轮 view 层注入），此时
 *   `filterBeforeCompactedMessage` 原样返回全量历史 → 估算读到压缩前历史、偏高。识别到
 *   「无边界」（filter 返回原引用）即返回 0，让调用方跳过占位推送，避免把偏高值推给环
 *   并污染 high-water；环等下一轮真实 usage 回填。有边界的自动压缩（MaxToken/PreMessage）
 *   则正常估算，环压缩后立即下降。
 */
export declare function estimateSessionInputTokens(session: Session, agentManager: UsageUpdateBuilderAgentManager, logger?: UsageUpdateBuilderLogger, options?: {
    pendingInputText?: string;
    requireCompactionBoundary?: boolean;
}): Promise<number>;
/**
 * 基于 session 现有 usage 派生一条 `usage_update` 载荷（used + size + usageByCategory）。
 *
 * - `used` 在 /clear 后只取当前上下文用量，未测量时返回 undefined。
 * - `size` 取当前模型 `maxInputTokens`；缺失时返回 undefined（不造假分母）。
 * - `usageByCategory` calculator 降级失败时字段缺省，不影响 used/size。
 */
export declare function buildSessionUsageUpdate(session: Session, agentManager: UsageUpdateBuilderAgentManager, logger?: UsageUpdateBuilderLogger, overrideContextWindow?: number, sessionManager?: UsageUpdateBuilderSessionManager): Promise<BuiltSessionUsageUpdate | undefined>;
