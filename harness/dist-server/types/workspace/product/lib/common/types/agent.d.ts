import { ReasoningEffortLevel } from './language-model.js';
export type AgentMcpServerConfig = Record<string, unknown>;
export type AgentMcpServerSpec = string | Record<string, AgentMcpServerConfig>;
/**
 * agent 定义接口，描述 agent 的基本属性、能力和上下文需求。
 */
export interface Agent {
    /**
     * 用户可见的、用于标识 agent 的名称。必须唯一。
     * 使用简短名称，不要包含 "Agent" 或 "Chat"（如需添加更多属性请使用 `tags`）。
     */
    readonly name: string;
    /** agent 功能及其涉及隐私的需求的 markdown 描述，包括会自主访问数据的函数调用处理器。 */
    readonly description: string;
    /** agent 需要的变量标识符列表，用于明确其上下文需求。 */
    readonly variables?: ContextVariable[];
    /** 可选变量，控制选择入口 */
    readonly optionalVariables?: string[];
    /** agent 使用的系统提示词模板或者提示词模版名称。 */
    readonly instructions?: string;
    /** 追加到 instructions 后的额外系统提示词，用于运行时动态拼接。 */
    readonly appendInstructions?: string;
    /**
     * 所需的语言模型列表。
     * 数组元素可以是：
     * - 模型 ID（如 "gpt-5.1-codex"）
     * - 模型场景类型（如 "lite"、"reasoning"），会根据主模型的 relatedModels 动态解析
     */
    models?: string[];
    /**
     * sub agent 的 reasoning 强度（对齐 Claude subagent 的 effort）。
     * 取值：minimal/low/medium/high/xhigh/max（{@link ReasoningEffortLevel}）。
     * 对所有 sub agent（含 custom/plugin）生效；省略则继承会话/模型默认，不做干预。
     * 与 `thinkingEnabled: false` 互斥，关闭优先。
     */
    readonly effort?: ReasoningEffortLevel;
    /**
     * sub agent 的 thinking 开关（对齐 Claude thinkingEnabled）。
     * false = 该 sub agent 运行时强制关闭 thinking（不带 reasoning，即使模型 onlyReasoning）。
     * 省略 = 不干预，走会话/模型默认。
     * 仅对内置 sub agent 生效（避免外部来源绕过模型 onlyReasoning 产品语义）。
     */
    readonly thinkingEnabled?: boolean;
    /** 指定需要的指令 */
    readonly commands?: string[];
    /**
     * 用于筛选 agent 及在 UI 展示能力的标签列表。
     * 支持 "model:" 前缀来筛选模型，例如：
     * - "model:craft" - 筛选带有 "craft" tag 的模型
     * - "!model:lite" - 排除带有 "lite" tag 的模型
     */
    readonly tags?: string[];
    /** agent 需要的全局工具标识符列表，用于明确其上下文需求。 */
    readonly tools?: string[];
    /**
     * Subagent-scoped MCP server declarations.
     *
     * - string: borrow an already configured global MCP server by name.
     * - single-key object: create an inline MCP server owned by this subagent run.
     *
     * This is definition data only. Runtime isolation, validation and cleanup live
     * in agent-cli, not in the product package.
     */
    readonly mcpServers?: AgentMcpServerSpec[];
    /**
     * 该 agent 运行时被禁用的工具列表（agent 级 deny 规则）。
     * 与 ``session.options.disallowedTools``（session 级）并集生效；
     * 实际过滤逻辑见 ``AgentManager.isToolDisallowed``。
     */
    readonly disallowedTools?: string[];
    /** 描述 agent 移交（handoff）场景的说明，例如何时需要人工介入或转交其他 agent。 */
    readonly handoffDescription?: string;
    /** agent 支持的移交目标列表（如其他 agent 或人工服务），用于定义可移交的对象标识符。*/
    readonly handoffs?: string[];
    /** agent 的参数配置字符串 */
    readonly parameters?: string;
    readonly asTool?: boolean;
    /** 权限模式: default/acceptEdits/bypassPermissions/plan/ignore */
    readonly permissionMode?: string;
    /** 技能列表，子代理启动时自动加载 */
    readonly skills?: string[];
    /**
     * 隔离模式，指定子代理的运行环境隔离方式
     * - 'worktree': 在独立的 git worktree 中运行，防止多 Agent 间文件冲突
     * - undefined: 不隔离，与主 Agent 共享工作目录
     */
    readonly isolation?: 'worktree';
    /** 发布者类型 */
    readonly publisherType?: AgentPublisherType;
    /** 颜色标识 */
    readonly color?: string;
    /** 来源 */
    readonly source?: string;
    /**
     * Frontmatter hooks 配置（可选）
     * 来自 `.codebuddy/agents/*.md` 的 frontmatter.hooks 字段，
     * 结构同 settings.json 的 hooks 段（Record<HookEvent, HookConfig[]>）。
     * agent 启动时注册为 scope-scoped hook，agent 结束自动清理。
     *
     * 用泛化类型避免 product 包依赖 agent-cli 的 HookSettings。
     * 运行时解析在 agent-cli 侧完成（parseFrontmatterHooks）。
     */
    readonly hooks?: Record<string, unknown>;
}
export type ContextVariable = string | {
    name: string;
    resolveOptions?: Record<string, any>;
};
export declare enum AgentPublisherType {
    User = "user",
    Global = "Global",
    Enterprise = "enterprise"
}
