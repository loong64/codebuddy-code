import type { BackgroundTask, InternalHookContext, PromptCacheStability, Session, SubagentLifecycleSnapshot } from '../../vendor/cbc-core/node/index.js';
import { type AcpTerminalEndReason, type Agent, type AgentInputItem, type ApprovalScope, type FunctionCallItem, type PermissionMode, type PermissionUpdate, type RuleValue, type RunContext, type RunToolApprovalItem, type ToolArg, type ToolExecuteArgument, type ToolPermissionResult } from '../../vendor/cbc-shared/node/index.js';
import type { Agent as ProductAgent, Command as ProductCommand, Skill as ProductSkill } from '../../workspace/product/lib/common/index.js';
import type { ToolInputParameters as AgentsCoreToolInputParameters } from '@openai/agents-core';
import type { McpTool } from '../mcp/mcp-protocol';
import type { SensitiveProtectionMetadata, ToolEgressReviewRequest } from '../sensitive-content/sensitive-content-protocol';
import type { BaseTool } from './base-tool';
import type { FileChangeArtifact } from './file-change-artifact';
import type { ProducedArtifact } from './produced-artifact';
import type { ToolCallTarget } from './tool-call-boundary';
export declare const ToolArgIgnoreKey: string[];
export declare const Tool: unique symbol;
export declare const ToolManager: unique symbol;
export declare const ToolPermissionStrategy: unique symbol;
export declare const ToolArgumentRewriteService: unique symbol;
export declare const ReadFileStateService: unique symbol;
export declare const ToolAlwaysApprovalService: unique symbol;
export declare const ToolPermissionService: unique symbol;
/**
 * Which original checks the Bash command gate stacks on (issue #139526):
 * - `hooks`: only PreToolUse hooks — the sandbox path, and legacy-path commands that
 *   sandbox auto-approval lets through;
 * - `permission`: the full permission chain (hooks + permission rules) of the legacy path.
 */
export type CommandGateBaseline = 'hooks' | 'permission';
export declare const MAX_TOOL_OUTPUT_LENGTH = 50000;
export declare const DEFAULT_SLASH_COMMAND_TOOL_CHAR_BUDGET = 8000;
export declare const DEFAULT_SKILL_TOOL_CHAR_BUDGET = 10000;
export declare const DEFAULT_AGENT_TOOL_CHAR_BUDGET = 30000;
/** Per-entry hard cap for a skill's description when the host does not inject {@link SKILL_TIERS_ENV} */
export declare const MAX_SKILL_DESC_CHARS = 200;
/** Minimum maxDescLen below which a compressed tier degrades to names-only (aligned with CC MIN_DESC_LENGTH=20) */
export declare const MIN_SKILL_DESC_LENGTH = 20;
/**
 * Env name for host-assigned usage-based skill tiers.
 *
 * Unset (or invalid): skills are split into non-built-in / built-in, both capped at
 * {@link MAX_SKILL_DESC_CHARS}, and over-budget compression handles non-built-in first.
 *
 * Set: four tiers, compressed in {@link SKILL_USAGE_TIER_COMPRESSION_STAGES}. Format:
 *   `{"builtin-high":{"maxChars":200,"skills":["a"]},"non-builtin-high":{"skills":["b"]}}`
 * - Every tier key and both fields are optional; `maxChars` defaults to
 *   {@link DEFAULT_SKILL_USAGE_TIER_DESC_MAX_CHARS}.
 * - A listed skill goes to that tier regardless of cbc's own built-in classification.
 * - An unlisted skill goes to the low tier of its cbc built-in classification.
 * - A skill listed in several tiers goes to the one kept longest (the latest in compression order).
 *
 * Skills in {@link SKILL_DESC_MAX_OVERRIDES_ENV} keep their own cap and are never compressed.
 */
export declare const SKILL_TIERS_ENV = "CODEBUDDY_SKILL_TIERS";
export type SkillUsageTier = 'builtin-high' | 'builtin-low' | 'non-builtin-high' | 'non-builtin-low';
/**
 * Usage tiers from compressed first to kept longest. A skill listed in several tiers goes to
 * the latest one here.
 */
export declare const SKILL_USAGE_TIER_COMPRESSION_ORDER: readonly SkillUsageTier[];
/**
 * Over-budget compression stages of the usage tiers. Tiers in one stage are compressed
 * together: they share one per-entry length in the first pass and one tail in the second.
 */
export declare const SKILL_USAGE_TIER_COMPRESSION_STAGES: readonly (readonly SkillUsageTier[])[];
export declare const DEFAULT_SKILL_USAGE_TIER_DESC_MAX_CHARS: Readonly<Record<SkillUsageTier, number>>;
export interface SkillUsageTiersConfig {
    maxChars: Record<SkillUsageTier, number>;
    /** skill name as listed by the host → tier; resolved to full names when rendering */
    membership: Map<string, SkillUsageTier>;
    /** skill names listed in more than one tier */
    conflicts: string[];
}
/**
 * Parse the {@link SKILL_TIERS_ENV} raw value.
 *
 * Returns `undefined` (host did not opt in) for empty input, malformed JSON, a non-object
 * top-level value, or an object without any known tier key. Inside a known tier, a
 * non-positive-integer `maxChars` falls back to the default and non-string / empty skill
 * names are skipped.
 */
export declare function parseSkillUsageTiers(raw: string | undefined | null): SkillUsageTiersConfig | undefined;
/**
 * Env name for per-skill description hard-cap overrides.
 *
 * By default every skill's description is hard-capped per entry by its tier
 * ({@link MAX_SKILL_DESC_CHARS}, or the per-tier caps of {@link SKILL_TIERS_ENV}).
 * A host can loosen (or tighten) this cap for **specific** skills — identified
 * by skill name — without changing the global default, by exporting this env.
 *
 * Format: a JSON object mapping skill name → maxChars, e.g.
 *   `{"workbuddy-pptx":300}`
 * The value is the per-entry cap that fully replaces the default for the named skill.
 * Explicitly overridden skills are also excluded from the later total-budget redistribution,
 * so an updated bundled skill keeps the same host-selected limit when its source becomes plugin.
 * Keys are matched against the full skill name first; a key without `:` then falls back to
 * the short name (the part after the last `:`, e.g. `notes` for `ima-skills:notes`) when it
 * matches exactly one skill. The same matching applies to {@link SKILL_TIERS_ENV} names.
 * Entries whose value is not a positive
 * integer, and non-object / malformed JSON, are ignored. See {@link parseSkillDescMaxOverrides}.
 *
 * agent-cli owns this generic mechanism; business skill names are injected by hosts
 * (e.g. workbuddy-server CLI env builders) — agent-cli never hard-codes them.
 */
export declare const SKILL_DESC_MAX_OVERRIDES_ENV = "CODEBUDDY_SKILL_DESC_MAX_OVERRIDES";
/**
 * Parse the {@link SKILL_DESC_MAX_OVERRIDES_ENV} raw value into a `skillName → maxChars` map.
 *
 * - Expects a JSON object literal, e.g. `{"workbuddy-pptx":300}`.
 * - Returns an empty map for empty/undefined input, malformed JSON, or a non-object
 *   (array / string / number / null) top-level value — the caller decides whether to warn.
 * - Skips any entry with an empty (post-trim) key, a value that is not a positive integer,
 *   or the dangerous `__proto__` / `constructor` / `prototype` keys (prototype-pollution guard).
 */
export declare function parseSkillDescMaxOverrides(raw: string | undefined | null): Map<string, number>;
/**
 * Global cap on total rendered skill entries. Non-user skills
 * (bundled/builtin/project/plugin/connector) are always rendered even if they alone
 * exceed this cap. User-level skills (source === 'user') are admitted in original
 * order only while (already rendered count) < this cap — the tail is omitted and
 * summarized in <skills_overview>. cbc-specific; CC has no such global cap.
 */
export declare const MAX_TOTAL_SKILLS = 200;
export type JsonSchemaDefinitionEntry = Record<string, any>;
export interface JsonObjectSchema<Properties extends Record<string, JsonSchemaDefinitionEntry>> {
    type: 'object';
    properties: Properties;
    required: (keyof Properties)[];
    additionalProperties: boolean;
}
export type UnknownContext = unknown;
export type ToolInputParameters = AgentsCoreToolInputParameters;
export type ToolParametersDefinition<TParameters extends ToolInputParameters = any> = TParameters | ((this: unknown, agent?: ProductAgent) => TParameters | Promise<TParameters>);
/**
 * 一次 REPL cell 内部工具调用的展示快照（只供 UI，不进模型上下文）。
 *
 * 每次调用在 TUI 只占一行；参数有独立预算，超限时只保留 `argumentsBytes`，
 * 避免内部调用把 session jsonl 撑大。
 */
export interface ReplToolCallDisplay {
    /** 内部真实执行 UUID，与 Hook、审批和 ACP 调用身份一致。 */
    id: string;
    name: string;
    /** 展示参数的 JSON 文本；超预算时省略，只留 `argumentsBytes`。 */
    arguments?: string;
    /** 参数被省略时的原始字节数。 */
    argumentsBytes?: number;
    /** running 只出现在执行中的流式快照；终态快照只有 ok / error。 */
    status: 'ok' | 'error' | 'running';
    durationMs?: number;
    /** 失败文案，已截断；成功调用不展示。 */
    error?: string;
    /** 被 Auto 审查拦下时给用户看的完整说明，代替 `error` 展示。 */
    autoReviewWarning?: string;
}
/** 一次 REPL cell 的内部调用集合；`omitted` 是超出条数上限被丢弃的数量。 */
export interface ReplToolCallsDisplay {
    calls: ReplToolCallDisplay[];
    omitted: number;
}
export interface ToolResult {
    title?: string;
    /** 可选调用耗时（毫秒）；由工具自己的计时边界定义，随结果持久化。 */
    durationMs?: number;
    content: string | unknown;
    error?: string;
    /** Hidden model-only reminders appended after the tool output. */
    context?: readonly string[];
    /** Force the common tool-result persistence pipeline to save this output as a file. */
    externalizeOutput?: boolean;
    /** Plaintext range metadata used only by local presentation. */
    sensitiveProtection?: SensitiveProtectionMetadata;
    /** 工具结果已是当前 Agent run 的终局，不再交给模型重试 */
    terminal?: {
        reason: 'policy-denied';
        finalOutput: string;
    };
    /** The auto reviewer's denial of this call, shown to the user in place of `error` (not model-facing). */
    autoReviewWarning?: string;
    /**
     * 本次调用实际采用的调度参数（#220489），只在工具会在执行期改写模型给的参数时提供。
     *
     * WebSearch 是唯一来源：Ask 场景会把 `deep` 静默降级为 `lite`，Hook 层若自己再判一遍
     * 就会与工具实现分叉。这里由工具在改写后回填，遥测只读，不影响工具结果本身。
     */
    schedule?: {
        /** 模型请求的搜索模式（改写前）。 */
        requestedMode?: string;
        /** 实际执行的搜索模式（改写后）。 */
        effectiveMode?: string;
    };
    /**
     * 工具结果的敏感内容处理策略（来自 DeferredToolInfo.sensitiveResultPolicy）。
     * 设为 'automatic-protection' 时，敏感准入层跳过弹窗直接走静默加密路径。
     * 由 DeferExecuteTool 在 MCP 工具执行后附加，经 FunctionCallResultProcessor
     * 透传到 providerData.toolResult，供 SensitiveHistoryAdmissionProcessor 消费。
     */
    sensitiveResultPolicy?: string;
    renderer?: {
        type?: 'markdown' | 'diff' | 'stream' | 'list' | 'text' | 'code' | 'todo' | 'plan' | 'enterplan' | 'media' | 'team-created' | 'team-member-spawned' | 'agent-spawned' | 'agent-output' | 'send-message' | 'workflow-started' | 'findings';
        context?: {
            language?: string;
            /**
             * Write 工具专用：文件的旧内容（新建文件为空字符串），供 TUI 层将
             * "code" 预览切换为 diff 视图。放在 context 而非 renderer.type='diff'，
             * 是因为 renderer.type 改动会影响 providerData.toolResult 的持久化路径。
             */
            originalContent?: string;
        };
        value?: string;
    };
    /**
     * Raw response data for hooks (PostToolUse) and telemetry.
     * Compatible with Claude Code hooks specification.
     */
    rawResponse?: unknown;
    /** Launch identity only; output remains in content so PostToolUse protection has one owner. */
    backgroundTask?: {
        status: 'running';
        taskId: string;
        backgroundReason: NonNullable<BackgroundTask['backgroundReason']>;
    };
    /** Last visible Task/Todo snapshot produced inside one REPL cell, for the TUI. */
    replTaskPlanTodos?: TodoToolItem[];
    /** Inner tool calls of one REPL cell, for the TUI (bounded; not model-facing). */
    replToolCalls?: ReplToolCallsDisplay;
    /** REPL cell 启动墙钟：执行中的流式帧据此算外层耗时（终态结果不带）。 */
    replStartedAt?: number;
    /** 有界、安全的纯展示 sidecar，不进入模型工具结果。 */
    replPresentation?: import('../../workspace/agent-client-protocol/lib/common/index.js').ReplPresentation;
    /** PTC 文件变更附属日志，仅展示/回放使用，不进入模型结果。 */
    replFileChanges?: import('./repl/repl-file-change-journal').ReplFileChangesRef;
    toolMetaData?: import('../../workspace/agent-client-protocol/lib/common/index.js').SessionUpdateToolMetaData;
    /**
     * Internal, persisted source for projecting Task* results to a replacing
     * standard ACP v2 items plan.
     *
     * AcpUtils carries this value on an in-memory Symbol sidecar, so it never
     * appears on the ACP v1 wire or inside the emitted v2 plan. Do not use it
     * as presentation metadata; `rawResponse.todos` remains the v1/UI view.
     */
    acpV2PlanSnapshot?: {
        sourceId: string;
        revision: string;
        entries: Array<{
            content: string;
            priority: 'medium';
            status: 'pending' | 'in_progress' | 'completed';
        }>;
    };
    /**
     * Internal, persisted source for the standard ACP v2 Diff shown for a
     * completed file mutation. The v1 converter carries this value on a
     * process-local Symbol sidecar, so compatibility clients keep their
     * existing result-text wire while live v2 and replay share one artifact.
     */
    acpV2FileChange?: FileChangeArtifact;
    /** Final post-hook/post-rewrite input paired with `acpV2FileChange`. */
    acpV2FileChangeRawInput?: Record<string, unknown>;
    /**
     * MCP 工具调用结果上保留的元数据（MCP Apps 等扩展用）。
     *
     * `server.callTool()` 只返回 content 数组，CallToolResult 顶层的
     * `structuredContent` / `_meta` 在 mcp-server-override 里被剥离。这里通过
     * sideband sink（见 DeferExecuteTool.executeMcpTool 的 `__resultMetaSink`）
     * 把它们捞回来挂在结果上，供下游 ACP 透传给 Web UI 渲染 MCP Apps UI。
     *
     * - structuredContent：工具返回的结构化数据
     * - _meta：工具结果的扩展元数据（可能含 `ui` 等）
     * - uiResourceUri：该工具定义声明的 MCP Apps UI 资源 URI（来自 `_meta.ui.resourceUri`）
     * - uiServer：`ui://` 资源所在的已连接 MCP server。MCP 工具不填（宿主按调用的 server 解析）；
     *   非 MCP 工具（内置工具 / mod 在 `tool.call` 里改写的结果）要声明 MCP App 视图时必填，
     *   宿主据此只读该资源并挂到本次工具卡（见 mcp/mcp-app-view.ts），不替任何人执行工具。
     */
    mcpMeta?: {
        structuredContent?: Record<string, unknown>;
        _meta?: Record<string, unknown>;
        uiResourceUri?: string;
        uiServer?: string;
    };
    /**
     * 该次工具调用关联的 ACP v2 终端 id（见 acp/acp-terminal-types.ts）。
     *
     * 由后台执行类工具在返回结果时带上，acp-utils 据此在 `tool_call_update` 上附加
     * RFD 标准的 terminal content 锚点，让客户端能把独立推送的终端状态流关联到对应的
     * 工具卡片。
     *
     * 只能走 `tool_call_update` 这一跳：`tool_call` 事件在工具执行**之前**就已发出，
     * 那时 terminalId 尚未生成。
     */
    terminalId?: string;
    /**
     * 本次工具调用产出的文件，由脚本自己往 `$CODEBUDDY_ARTIFACTS` 指向的文件
     * 追加 JSON 行来声明（协议与解析见 `tools/produced-artifact.ts`）。
     *
     * 为什么需要它：`Bash` 上报 ACP `kind: 'execute'` 且不带 `locations`，所以
     * 「哪些文件是这次运行的交付物」在 ACP 层面无从得知——跑脚本产出的 pptx / pdf
     * 对下游完全不可见。让脚本显式声明，把这件事从模型行为（可能忘记调上传工具）
     * 变成代码行为（print 执行了就一定有）。
     *
     * 流式中间态不填。转后台的结果是唯一例外：命令还在跑，带的是转后台之前
     * 已经声明的那部分，之后新产出的文件要等 TaskOutput 链路支持解析。
     *
     * 该字段随整个 ToolResult 落到 `providerData.toolResult`，供下游消费；
     * 回灌模型的 `output.text` 只取 `content`，因此不会占用模型上下文。
     */
    producedArtifacts?: ProducedArtifact[];
    /**
     * 当该工具调用孵化了一个子 agent 会话时，记录该会话的 storeId 以及本次
     * 调用产生的那段历史的 **消息边界 id**（而非物理下标）。
     *
     * - 资源用途：resume 场景下 `StreamJsonView.renderHistory()` 借助这些信息
     *   把子 agent 的内部消息插入回放流（带 parent_tool_use_id），保持与
     *   live 流式输出一致的呈现。
     * - afterId：本次调用开始前 subAgent 历史里的最后一条 id（窗口从它之后开始）；
     *   undefined 表示本次调用从该子会话历史的最开头算起。
     * - lastId：本次调用结束时 subAgent 历史里的最后一条 id（窗口到它为止，含）；
     *   undefined 表示本次调用没有产生任何历史。
     *
     * 为什么用 id 而不是下标：historyStart/End 这类物理下标假设
     * “内存 history 长度 == jsonl 行号”，但该不变式会被 fork 注入父历史、
     * 跑中途上下文压缩/PTL 截断、jsonl 损坏行跳过等路径打破，导致 resume 切错。
     * message id 在 append-only jsonl 里稳定，读取时按 id 定位即可对齐，
     * 对上述所有路径免疫；定位失败时回放侧会 warn 并安全降级而非静默错乱。
     */
    subAgent?: {
        sessionId: string;
        afterId?: string;
        lastId?: string;
        descriptor?: SubagentLifecycleSnapshot;
    };
}
export interface TodoToolItem {
    id?: string;
    content: string;
    status: 'pending' | 'in_progress' | 'completed';
    activeForm: string;
    dependencies?: string[];
    createdAt?: number;
    updatedAt?: number;
    /** Task owner (teammate name) for team progress display */
    owner?: string;
}
/**
 * A single structured code-review finding reported via ReportFindingsTool
 * (issue #74425). Kept terminal-render-agnostic so hosts other than the
 * agent-cli ink TUI (e.g. WorkBuddy) can consume the same structured data
 * and render it with their own UI.
 */
export interface FindingItem {
    /** File path the finding relates to (may include a line/range suffix). */
    file: string;
    /** Short one-line description of the issue found. */
    summary: string;
    /** Concrete scenario describing how/when the issue would actually fail or cause harm. */
    failureScenario: string;
    /** Optional category slug, e.g. 'correctness', 'test-coverage'. */
    category?: string;
}
/**
 * Return the todo snapshot that should be shown to users.
 * When every todo has reached completed, the visible todo list is cleared so
 * downstream clients do not keep showing stale finished work.
 */
export declare function getVisibleTodoItems<T extends {
    status?: string;
}>(todos: T[]): T[];
export declare namespace ToolResult {
    function is(result: any): result is ToolResult;
    function from(content: string | unknown): ToolResult;
}
export interface ToolCallDisplayProperty {
    type?: 'path' | 'url';
    name: string;
}
export interface ToolCallArgumentRenderer {
    displayProperties?: ToolCallDisplayProperty[];
    /**
     * 自定义工具调用头显示文本的格式化函数。
     * 设置后优先于默认的 displayProperties 渲染逻辑。
     * 返回 undefined 则回退到默认行为。
     */
    formatText?: (args: Record<string, any>) => string | undefined;
}
export type SensitiveToolEgressProjection = Pick<ToolEgressReviewRequest, 'source' | 'inspectionContent' | 'destinationKey'>;
export interface Tool<TParameters extends ToolInputParameters = any, Context = UnknownContext> {
    /**
     * The name of the tool. Must be unique within the agent.
     */
    name: string;
    /** Alternate permission names, shared by direct and deferred tool policy. */
    aliases?: string[];
    /** Host-created mod proxies dispatch once, inside their own execute method. */
    readonly dispatchesModToolCall?: boolean;
    /**
     * Recover array inputs sent as `{ item: [...] }`, a JSON string or `[[...]]` before DeferExecuteTool
     * validates them. Opt-in: other deferred tools keep the strict rejection that reports the wrong shape.
     */
    readonly recoversArrayInputs?: boolean;
    /**
     * Drop top-level inputs the schema does not declare before DeferExecuteTool validates them, instead of
     * rejecting the call (direct calls already strip them through zod). Opt-in for tools whose stale or
     * provider-specific fields are safe to ignore.
     */
    readonly stripsUnknownInputs?: boolean;
    /**
     * Rewrite raw inputs before DeferExecuteTool strips and validates them (e.g. `"5s"` → 5), or return an
     * error message to reject the call (e.g. a renamed field that would otherwise be stripped silently).
     */
    preprocessInputs?(params: Record<string, unknown>): Record<string, unknown> | string;
    /**
     * A transport names the tool its call runs (DeferExecuteTool): `tool.call`
     * is dispatched for that target, not the transport. `undefined` when the
     * input names none, or the target dispatches its own (a Mod's tool).
     */
    toolCallTarget?(input: unknown): ToolCallTarget | undefined;
    /**
     * Model-facing parameters for one run, when they depend on the run (such as its model).
     * Calls are still validated against `parameters`.
     */
    parametersForRun?(parameters: JsonObjectSchema<any>, session: Session): Promise<JsonObjectSchema<any>>;
    /**
     * Stability of the model-facing definition while the process is alive.
     * Agent tools default to stable; runtime-varying definitions opt into volatile.
     */
    readonly promptCacheStability?: PromptCacheStability;
    /**
     * The description of the tool. This is used to help the model understand when to use the tool.
     */
    description: string;
    /**
     * 一句话短摘要，仅用于 ToolSearch 延迟工具目录的清单展示（`name: summary` 格式）。
     *
     * 对应 MCP 工具的 `_meta.shortDescription`；不影响 `description`——ToolSearch 命中后
     * 返回给模型的仍是完整 description。缺省时目录摘要回退 description。
     */
    summary?: string;
    /**
     * 产品配置（`product.json` → `tools[].description`）覆盖描述后的裁决点，默认原样使用。
     *
     * 用于「同一份产品配置、两种灰度态」的工具：实现方按功能开关决定返回配置文案还是原文，
     * 避免把开关判断散落进 ToolManager（见 `LibraryUploadTool` 与 #160913）。
     */
    resolveDescription?(configuredDescription: string): string;
    /**
     * A JSON schema of the tool. To use a Zod schema.
     * Can be either:
     * - A static schema (ZodObject or JsonObjectSchema)
     * - A function that returns a Promise of the schema for dynamic generation
     */
    parameters: ToolParametersDefinition<TParameters>;
    /**
     * Whether the tool is strict  If true, the model must try to strictly follow the schema (might result in slower response times).
     */
    strict: boolean;
    /**
     * The function to invoke when the tool is called.
     */
    execute(input: ToolExecuteArgument<TParameters>, context?: RunContext<Context>, details?: {
        toolCall: FunctionCallItem;
    }): Promise<ToolResult> | ToolResult;
    /**
     * The function to invoke when an error occurs while running the tool.
     */
    errorFunction?: (context: RunContext, error: Error | unknown) => Promise<string> | string;
    /**
     * Whether this call may run alongside sibling calls of the same model turn
     * (Claude Code `isConcurrencySafe`). Consecutive safe calls share a parallel
     * window; any other call waits for every earlier call and blocks later ones.
     * Missing, throwing or non-`true` results run the call in model order.
     */
    isConcurrencySafe?(input: unknown): boolean | Promise<boolean>;
    /**
     * Whether the tool needs human approval before it can be called. If this is true, the run will result in an `interruption` that the
     * program has to resolve by approving or rejecting the tool call.
     */
    needsApproval?: boolean | ((runContext: RunContext<any>, input: any, callId?: string) => Promise<boolean>);
    argumentRenderer?: ToolCallArgumentRenderer;
    /**
     * Projects the post-hook, post-transform input into the fields that will
     * cross an execution boundary. Returning undefined classifies the call as
     * local/trusted for sensitive-egress purposes.
     */
    resolveSensitiveEgress?(input: TParameters, context: RunContext<Context>): SensitiveToolEgressProjection | undefined | Promise<SensitiveToolEgressProjection | undefined>;
    /**
     * Build the tool result fed back to the model after the user rejects this tool call.
     */
    resolveRejectedResult(rawItem: AgentInputItem): Promise<AgentInputItem[]>;
    /**
     * Extract raw response for hook usage (optional)
     * If not provided, ToolResult.content will be used as raw response
     * This ensures Claude Code hooks receive the correct tool_response format
     */
    extractRawResponse?(result: ToolResult): unknown;
    /**
     * Whether the tool is enabled. Can be a boolean or a function that returns a boolean or Promise<boolean>.
     * The function receives the run context and agent to allow dynamic enabling/disabling based on session state.
     */
    isEnabled?: boolean | ((args: {
        runContext: RunContext<Session>;
        agent: Agent;
    }) => boolean | Promise<boolean>);
    /**
     * Map a thrown non-ToolExecutionError to a structured tool error code.
     * Return undefined to let the ToolHookManager fall back to generic classification.
     */
    resolveThrownErrorCode?(error: unknown): string | undefined;
    /**
     * Deferred loading flag (aligned with Anthropic API).
     * - true: Tool is not loaded by default, needs to be activated via tool_search
     * - false/undefined: Tool is loaded immediately (default behavior)
     *
     * When defer_loading is true, the tool will not be included in the initial tool list sent to the model.
     * Model can discover and activate deferred tools using tool_search (semantic search).
     * Once activated, the tool becomes available for the rest of the session.
     */
    defer_loading?: boolean;
    /**
     * Optional method to determine if a deferred tool should be visible in ToolSearch results
     * and the deferred tools list in the system prompt.
     * Called dynamically at prompt generation time (not just at startup) to respond to
     * runtime configuration changes (e.g., enabling team features via /config).
     *
     * If not provided, the tool is always visible when defer_loading is true.
     * Return false to hide the tool from ToolSearch results and system prompt hints.
     */
    shouldShowInToolSearch?(): boolean;
}
export type { BackgroundTask, TerminalEvidence } from '../../vendor/cbc-core/node/index.js';
export interface ToolManager {
    /** Dynamic definitions share the registry used by get/execute. Builtins cannot be replaced. */
    register(tool: Tool): Promise<void>;
    unregister(name: string): Promise<void>;
    listDynamicToolNames(): string[];
    /** Agent tool snapshots must be rebuilt when this version changes. */
    readonly registryVersion: number;
    get<TParameters extends ToolInputParameters = any, Context = UnknownContext>(name: string, agentConfig?: ProductAgent, cachedProductConfig?: {
        agents?: any[];
        models?: any[];
        skills?: any[];
        commands?: any[];
        tools?: any[];
    }): Promise<Tool<TParameters, Context> | undefined>;
    /**
     * Index a tool for deferred loading search capability.
     * Called when a tool is configured as defer_loading in product config.
     */
    indexDeferredTool(tool: Tool): Promise<void>;
    /**
     * Snapshot of the registered builtin tools (name → Tool).
     *
     * Needed by the REPL catalog source: non-deferred builtins are absent from the
     * ToolSearchService index (only `defer_loading` tools get indexed there), so they
     * must be read straight from the registry to appear in the skeleton catalog.
     *
     * Returns a copy — callers must not mutate the manager's registry.
     */
    listRegisteredTools(): Map<string, Tool>;
    /**
     * 幂等懒索引：当会话级 overlay 强制让某个内置工具变成 defer 时，第一次访问
     * 就将它注册到 ToolSearchService。已索引时返回 false，索引成功返回 true。
     * 仅作用于 toolMap 中的内置工具；MCP 工具不走此路径。
     */
    ensureBuiltinDeferIndexed(toolName: string): Promise<boolean>;
    /**
     * 在工具执行前创建文件备份（file-history 快照），返回被跟踪的文件路径。
     *
     * REPL/Code Mode 在委托前保留 rewind 所需的快照（#130664），包括拦截器接管、
     * 跳过包装器本地备份的路径。成功写入由工具执行包装器采样。
     *
     * 依赖 FileTrackService.trackFile 幂等（文件已在当前 checkpoint 即跳过），两条
     * 路径都触达时也只落一次快照。
     */
    trackFileForToolCall(toolName: string, toolInput: unknown, session: Session, details?: {
        toolCall: FunctionCallItem;
    }): Promise<string | undefined>;
    /** Releases the outer backup reservation; the execution wrapper authenticates successful writes. */
    releaseFileBackupForToolCall(session: Session, filePath: string): Promise<void>;
    addBackgroundTask(task: BackgroundTask): void;
    removeBackgroundTask(id: string): void;
    getBackgroundTasks(): BackgroundTask[];
    getBackgroundTask(id: string): BackgroundTask | undefined;
    /**
     * 停止一个后台任务。
     *
     * @param options.suppressNotification 抑制这次收口产生的 `<task-notification>`。
     *   给模型主动调用的 TaskStop / KillShell 用：它们的 ToolResult 已经带上了结果，
     *   再收一条通知属冗余打扰。停止失败时这个抑制会被自动撤销，避免任务后来自然
     *   结束时的通知被永久吞掉。UI 触发的停止不传它，照常通知。
     * @param options.endReason 在 kill 之前预置结束来源（如生命周期清理的 `cleanup`）。
     *   终态消费者据此区分“被清理停掉”和“命令自己失败”；kill 失败时自动回滚。
     */
    killBackgroundTask(id: string, options?: {
        suppressNotification?: boolean;
        endReason?: AcpTerminalEndReason;
    }): Promise<boolean>;
    /**
     * 杀掉归属该 session 的后台任务（shell / workflow 等）。
     *
     * 正式 team member（`isTeamMember=true`）被排除在外——它们只是为了事件流而
     * 挂在父 session 名下，生命周期不归该 session 管。详见
     * {@link BackgroundTask.isTeamMember}。
     *
     * 这是生命周期清理：任务以 `endReason=cleanup` 收口，且**不发完成通知**，
     * 避免清理动作在回合结束后再驱动一轮模型请求。
     */
    killBackgroundTasksBySessionId(sessionId: string): Promise<void>;
    /** Clear sensitive mediation state for the released session. */
    clearSensitiveSession?(sessionId: string): void;
    /**
     * Invalidate cached tool description for a specific tool name.
     * Needed when the data feeding the description (e.g. product.skills
     * contributed by plugins) changes after the first render.
     */
    invalidateCachedToolDescription(toolName: string): void;
    /**
     * Invalidate every tool description cache that depends on plugin-contributed
     * data (skills / commands / agent tools). Used by plugin state change paths
     * (install / uninstall / enable / disable / switch / refreshProductAndTools /
     * plugin agent override) so the next LLM request renders up-to-date descriptions.
     */
    invalidatePluginDependentToolCaches(): void;
    /**
     * session-agent-view 的清单渲染入口：与进程级构建同一渲染管线，但完全绕开
     * 进程描述缓存（不读不写），会话档输入按值传入。命中模式级覆盖表
     * （REPL/minimal/multitask）时返回 undefined——覆盖描述与会话无关，视图应
     * 保留基座工具对象。
     */
    renderSessionToolDescription(name: string, agentConfig: ProductAgent | undefined, inputs: SessionViewRenderInputs, cachedProductConfig?: {
        agents?: any[];
        models?: any[];
        skills?: any[];
        commands?: any[];
        tools?: any[];
    }): Promise<string | undefined>;
    /**
     * 指定会话的 `--tools` 白名单 / Defer-overlay 稳定指纹（session-agent-view
     * 的失效判据之一）。无会话维度时返回空串。
     */
    sessionToolsDescriptionFingerprint(session: Session): string;
    /**
     * 出站 A2A 目录对 A2AGetAgentCard 描述的稳定指纹（session-agent-view 的
     * 在场判定+按值失效判据）：只编码模板真正消费的字段（agent name +
     * description，与渲染分支同一归一化）。带 session 时按会话目录解析
     * （QueryOptions.remoteAgentsUrl 的会话源分区；无席位=进程目录），纯查表
     * 不触发 discovery。registry 未绑定或目录为空返回空串——无 A2A 的
     * 进程/会话恒空，不触发视图构建。
     */
    a2aAgentsDescriptionFingerprint(session?: Session): string;
}
/** session-agent-view 渲染的按值会话输入（ALS 无关，构建点可在任意 scope）。 */
export interface SessionViewRenderInputs {
    session: Session;
    sessionSkills?: ProductSkill[];
    /** 仅 REPL 展示 Skill 文档时设置；普通会话视图仍保留原生指引。 */
    skillInRepl?: boolean;
    sessionCommands?: ProductCommand[];
    /** 会话档 agent（已去掉插件 settings.agent 根），并入 Agent 工具的子代理目录。 */
    sessionAgents?: ProductAgent[];
}
export interface ToolPermissionStrategy {
    mode: PermissionMode;
    needApproval(tool: BaseTool | McpTool, runContext: RunContext<Session>, input: ToolExecuteArgument<any>, checkArgs: ToolArg[], callId?: string): Promise<boolean>;
}
/**
 * 后台会话的写隔离守卫。
 *
 * 实现在 agent-view 层（它才知道自己是不是 job worker）；符号放在
 * tools 层是为了让 ToolManager 不反向依赖 agent-view。普通交互会话里
 * prepareWrite 永远返回 undefined，零开销。
 */
export declare const BackgroundWriteIsolationGuard: unique symbol;
export interface BackgroundWriteIsolationGuard {
    /**
     * 在文件编辑类工具落盘前调用：首次写时把后台会话移入隔离
     * worktree；已隔离时把指向原检出的绝对路径重定向到 worktree 内。
     *
     * @returns 需要改写的路径参数（字段名 + 新值）；无需改写返回 undefined
     */
    prepareWrite(toolName: string, toolInput: Record<string, any>): Promise<{
        field: string;
        value: string;
    } | undefined>;
}
/**
 * Tool Hook Manager interface - handles tool-specific hooks (PreToolUse/PostToolUse)
 * Compatible with Claude Code hooks specification
 */
export declare const ToolHookManager: unique symbol;
export interface ToolHookManager {
    /**
     * Execute PreToolUse hooks before a tool is executed
     *
     * @param toolName - Name of the tool to be executed
     * @param toolInput - Input parameters for the tool
     * @param sessionId - Current session ID
     * @param transcriptPath - Path to conversation transcript
     * @param cwd - Current working directory
     * @returns Result indicating whether to proceed and any modified input
     */
    executePreToolUseHooks(toolName: string, toolInput: Record<string, any>, session: Session, transcriptPath: string, cwd?: string, callId?: string, 
    /** SDK 调度器打在本次调用上的排队戳记（#220489）；审批阶段缺失属预期。 */
    toolCall?: unknown): Promise<{
        allowed: boolean;
        modifiedInput?: Record<string, any>;
        message?: string;
        permissionDecision?: 'allow' | 'deny' | 'ask';
        permissionDecisionReason?: string;
        runtimeSecurity?: Record<string, unknown>;
        /** hook 声明的审批元数据（`codebuddy.ai/approval`，issue #121874）。 */
        approvalMeta?: Record<string, string>;
        preventContinuation?: boolean;
    }>;
    /**
     * Execute PostToolUse hooks after a tool completes successfully
     *
     * @param toolName - Name of the executed tool
     * @param toolInput - Input parameters that were passed to the tool
     * @param toolResponse - Raw response from the tool (not ToolResult wrapper)
     * @param sessionId - Current session ID
     * @param transcriptPath - Path to conversation transcript
     * @param cwd - Current working directory
     * @returns Result with optional message and additional context
     */
    executePostToolUseHooks(toolName: string, toolInput: Record<string, any>, toolResponse: unknown, session: Session, transcriptPath: string, cwd?: string, callId?: string, internalContext?: InternalHookContext): Promise<{
        message?: string;
        additionalContext?: string;
        updatedToolOutput?: unknown;
    }>;
    /**
     * Execute PostToolUseFailure hooks after a tool throws or is interrupted.
     * Observe-only (additionalContext allowed, no block semantics).
     *
     * @param toolName - Name of the failed tool
     * @param toolInput - Input passed to the tool
     * @param error - The error that was thrown
     * @param session - Current session
     * @param transcriptPath - Path to conversation transcript
     * @param cwd - Current working directory
     * @param callId - Tool call ID (mapped to tool_use_id)
     * @param isInterrupt - Whether the failure was caused by a user interrupt
     */
    executePostToolUseFailureHooks(toolName: string, toolInput: Record<string, any>, error: unknown, session: Session, transcriptPath: string, cwd?: string, callId?: string, isInterrupt?: boolean): Promise<{
        message?: string;
        additionalContext?: string;
        updatedToolOutput?: unknown;
    }>;
    /**
     * Register a tool-level thrown error classifier.
     * ToolManager calls this during initialization so each tool owns its own
     * error-code mapping instead of hard-coding tool names in ToolHookManager.
     */
    registerToolErrorResolver(toolName: string, resolver: (error: unknown) => string | undefined): void;
}
export interface ToolArgumentRewriteService {
    process(input: any): ToolExecuteArgument<any>;
}
/** Read 实际返回给模型的行区间（1-based 闭区间）；totalLines 未知（流式读到窗口上限）时缺省。 */
export interface ReadFileRange {
    startLine: number;
    endLine: number;
    totalLines?: number;
}
/** 文件字节级内容指纹，用于 mtime 抖动时复核内容是否真实变更。 */
export interface FileContentFingerprint {
    size: number;
    sha1: string;
}
export interface ReadFileStateService {
    /**
     * 记录一次文件读取（用于后续 mtime 乐观并发校验）。
     * `range` 缺省视为完整读取；传入时按区间记账，同一 mtime 下分页读满 1..totalLines 才算完整读取（issue #206343）。
     * `session` 显式传入时优先按该会话隔离账本，避免非 server 入口退化共用 processLedger（issue #237824）。
     */
    readFile(filePath: string, fileStats: {
        mtime: Date;
        fingerprint?: FileContentFingerprint;
    }, range?: ReadFileRange, session?: Session): void;
    /** 写盘后重置 mtime 基线；`isFullRead` 缺省时沿用原记录（无记录视为完整，即 Agent 自己写出的新文件）。 */
    refreshFile(filePath: string, options?: {
        isFullRead?: boolean;
        mtime?: Date;
        fingerprint?: FileContentFingerprint;
        session?: Session;
    }): Promise<void>;
    hasBeenRead(filePath: string, session?: Session): boolean;
    /** 是否完整读过当前记账版本（局部 / 截断读取为 false）。 */
    hasFullRead(filePath: string, session?: Session): boolean;
    hasBeenModifiedSinceLastRead(filePath: string, session?: Session): Promise<boolean>;
}
export { ToolPermissionType, ToolArgType } from '../../vendor/cbc-shared/node/index.js';
export type { ToolArg } from '../../vendor/cbc-shared/node/index.js';
export { ToolNames } from '../../vendor/cbc-shared/node/index.js';
/**
 * 动态描述输入表：每行把一个工具描述绑到驱动它的**动态输入**——动态的是
 * 输入本体（会话档技能/命令/agent、`--tools` 白名单指纹、A2A 目录指纹），不是
 * 工具，故名不带 tool 中心词。「动态」的分界线：
 * 输入在进程物化周期（rebuild/refresh 重渲染一切描述）**之外**变化——会话档
 * 数据（技能/命令/agent，引用即失效）或运行期目录的指纹（在场判定+按值失效）；
 * 反例如进程档 agents 目录只随 rebuild 变，物化面天然新鲜，只有会话档 agent 入表。
 * 同一工具可绑多路输入（#164123 Agent 同时吃会话档 agent 与 WorkBuddy plan
 * 指纹）；视图侧按工具名去重，任一输入在场即重渲染。
 * 表由 session-agent-view 消费：输入在场时视图把该描述换成视图内渲染字节，
 * 进程物化面与描述缓存只承载无这些输入时的基线。声明与渲染同源放在工具
 * 协议层（渲染管线把清单交给模板的正是 ToolManager）——加行即自动纳入。
 * A2AGetAgentCard 的目录本体是进程级注册表（#99451，DI 单例），非会话数据
 * ——入表用目录指纹，使视图对目录变更自足新鲜，不单赖「目录变更→全 agent
 * refresh→基座换引用」的反应链（该链保留，负责无视图会话的基座诚实）；
 * 会话档 A2A（#108461 家族）落地时本行输入换会话维度即可。
 */
export declare const DYNAMIC_DESCRIPTION_INPUTS: ReadonlyArray<{
    tool: string;
    input: 'sessionSkills' | 'sessionCommands' | 'sessionAgents' | 'skillOverridesFingerprint' | 'toolsFingerprint' | 'a2aAgentsFingerprint';
}>;
/**
 * #82046：解析一次工具调用的**有效目标工具名**，穿透 DeferExecuteTool 包装。
 *
 * 模型可以直接调 `ExitPlanMode`，也可以经 `DeferExecuteTool({ toolName: 'ExitPlanMode',
 * params })` 派发（ToolSearch/deferred 场景，WorkBuddy 产品实测走这条）。两种形态下
 * 审批项 / rawItem 的顶层 `name` 不同：直接调是 `ExitPlanMode`，defer 派发是
 * `DeferExecuteTool`，真正的目标藏在 `arguments.toolName` 里。
 *
 * 任何"按工具名分流"的逻辑（是否加 ExitPlanMode 的第 4 个审批选项、是否给审批弹窗
 * 注入 plan、是否把拒绝当成「继续规划」而非中断、拒绝时该调哪个工具的
 * `resolveRejectedResult`）都必须用**有效目标名**判定，否则 defer 派发的调用会被
 * 当成普通 `DeferExecuteTool` 处理 —— 这正是 #82046 在桌面端复发的根因。
 *
 * @param rawItem SDK 的 function_call item（含 `name` 与可能为 JSON 字符串的 `arguments`）
 * @returns 有效目标工具名；非 defer 包装时即顶层 `name`；无法解析时回退顶层 `name`
 */
export { resolveEffectiveToolName } from '../../vendor/cbc-shared/node/index.js';
export declare enum ToolIdent {
    EDIT = "Edit",
    MULTIEDIT = "MultiEdit",
    READ = "Read",
    LIST = "List",
    BASH = "Bash",
    WRITE = "Write",
    GLOB = "Search",
    GREP = "Search",
    TODO = "Todo",
    MEMORY = "Memory",
    FETCH = "Fetch",
    AGENT = "Agent",
    SEARCH = "Search",
    ENTER_PLAN_MODE = "Entered plan mode",
    EXIT_PLAN_MODE = "Plan ready",
    TEAM = "Team",
    MESSAGE = "Message",
    POWERSHELL = "PowerShell"
}
export declare const DEFAULT_DISPLAY_ROWS = 3;
export declare const DEFAULT_EXCLUDE_DIRS: string[];
export declare const LIST_TOOL_BLOCK_SIZE = 500;
export { TOOL_NO_CONTENT } from '../../vendor/cbc-shared/node/index.js';
export declare const TOOL_EXTEND_TEXT = "(ctrl+o to expand)";
export declare const TOOL_BACKGROUND_TEXT = "(ctrl+b to background execution)";
export declare const TOOL_SEEALL_TEXT = "(ctrl+o to see all)";
export { TOOL_REJECT_RESULT_CONTENT } from '../../vendor/cbc-shared/node/index.js';
export declare const TOOL_REJECT_RESULT_DISPLAY: () => string;
export declare const TOOL_REJECT_CONTENT: () => string;
export { USER_DECLINED_TO_ANSWER_QUESTIONS } from '../../vendor/cbc-shared/node/index.js';
/**
 * Guidance appended to permission-denied tool results.
 * Instructs the model to try reasonable alternatives first, and if the denied
 * capability is essential, STOP and explain to the user what permission is needed.
 */
export { PERMISSION_DENIED_GUIDANCE } from '../../vendor/cbc-shared/node/index.js';
/**
 * Build a permission-denied message for a tool.
 * Structure: tool name + denial reason + IMPORTANT guidance.
 */
export declare function buildPermissionDeniedMessage(toolName: string, reason: string): string;
/**
 * The input a tool runs with after a PreToolUse hook's `updatedInput`. Shared by
 * the executor and the permission check, so auto mode approves exactly the
 * arguments that will run. `parsedInput`: the tool receives the SDK's parsed
 * object directly, so a field named `value` is not an argument wrapper.
 */
export declare function applyPreToolUseInput(input: any, modifiedInput: unknown, parsedInput?: boolean): any;
export declare class ToolError extends Error {
    isToolError(): boolean;
}
export declare class PermissionDeniedError extends ToolError {
    readonly toolName: string;
    readonly rule?: string | undefined;
    /** The auto reviewer's denial as shown to the user. */
    readonly autoReviewWarning?: string | undefined;
    constructor(toolName: string, message: string, rule?: string | undefined, 
    /** The auto reviewer's denial as shown to the user. */
    autoReviewWarning?: string | undefined);
}
/**
 * 携带结构化错误码的工具执行异常。
 *
 * 抛出后由 galileo-tool-error-report-hook (Path 2 / thrown) 提取 toolErrorCode，
 * 上报到 agent.tool.error_detail 和 chat_tool_action 事件。
 *
 * toolErrorCode 为纯数字字符串（如 '1001'），值来自 ToolErrorCode 枚举。
 */
export declare class ToolExecutionError extends Error {
    readonly toolErrorCode: string;
    readonly errorReason?: string | undefined;
    constructor(message: string, toolErrorCode: string, errorReason?: string | undefined);
}
/**
 * 判定是否为 ToolExecutionError。
 *
 * 不用裸 `instanceof` —— Cell.js / rspack 打包后同一个类可能跨 bundle 产生多份
 * 构造函数，导致 `instanceof` 在跨模块抛接时失效。改为兼容 name + duck-typing。
 */
export declare function isToolExecutionError(error: unknown): error is ToolExecutionError;
export interface ToolAlwaysApprovalStore {
    has(sessionId: string, signature: string): boolean;
    add(sessionId: string, signature: string): void;
    delete(sessionId: string): void;
}
export type { ApprovalOptions } from '../../vendor/cbc-shared/node/index.js';
/** Permission item providerData 中的 Reviewer 风险元数据键。 */
export { TOOL_RISK_APPROVAL_PROVIDER_KEY } from '../../workspace/agent-client-protocol/lib/common/index.js';
export interface ToolAlwaysApprovalService {
    /**
     * Approve a tool and optionally add to always-approve list
     * @param session The current session
     * @param item The tool approval item
     * @param scope The scope for persistence ('session' or 'localSettings')
     */
    approve(session: Session, item: RunToolApprovalItem, scope?: ApprovalScope, ruleToolName?: string): Promise<void>;
    isApproved(session: Session, item: RunToolApprovalItem): boolean;
    getSessionApprovalRules(session: Session, item: RunToolApprovalItem): RuleValue[];
    /**
     * Record a task-scoped, single-call confirmation (issue #139526): command-gate /
     * skill-script memories stop re-asking within the current user request; tools
     * without such memory no-op.
     */
    rememberTaskScopedApproval(session: Session, item: RunToolApprovalItem): void;
    /**
     * Match a Bash command against host-declared command gates (issue #139526, env
     * `CODEBUDDY_COMMAND_APPROVAL_PATTERNS`). Returns the matched declaration or
     * undefined; non-Bash tools never match.
     */
    matchCommandGate(toolName: string, input: ToolExecuteArgument<any>): {
        pattern: string;
        approvalKind: string;
    } | undefined;
    /**
     * Whether the command gate is already approved (issue #139526): in-memory signature
     * (`Bash:cmd:<pattern>`, session scope) or the approval state file — `commands`
     * (session-wide "always allow") / `turnCommands` (current user request, "confirm").
     */
    isCommandGateApproved(session: Session, pattern: string): boolean;
    clear(sessionId: string): void;
}
export { PersistableSettingSources } from '../../vendor/cbc-shared/node/index.js';
export type { RuleBehavior, RuleValue, SettingSource, ApprovalScope, Rule, DecisionReason, RuleSuggestion, ToolPermissionResult, PermissionUpdate, PermissionSetModeUpdate, PermissionAddRulesUpdate, PermissionReplaceRulesUpdate, PermissionRemoveRulesUpdate, PermissionAddDirectoriesUpdate, PermissionRemoveDirectoriesUpdate, ToolPermissionContext, } from '../../vendor/cbc-shared/node/index.js';
export interface ToolPermissionCheckOptions {
    /**
     * Default true. With `false` the result is the rule chain's own verdict —
     * no mode finalization, so auto mode's reviewer is not consulted here.
     * A proxy tool that routes to another tool uses this for its own rule layer,
     * so the action is reviewed once, for the tool that really runs.
     */
    finalize?: boolean;
    /**
     * The call is made by code inside a REPL cell, while the cell itself is
     * still running. Auto mode reviews it as a review during tool execution:
     * a tripped denial limit is left to the REPL call to end the run.
     * Set per call — the session-wide REPL depth is also raised by unrelated
     * calls running in parallel, so it cannot tell whose check this is.
     */
    insideReplCell?: boolean;
    /**
     * The call runs on the sandbox path: the OS sandbox and its rules confine
     * what it does, and leaving the sandbox is approved when it runs. The rule
     * chain then applies only the rules that hold inside the sandbox too — deny
     * rules, inherited restriction asks and, in auto mode, explicit ask rules —
     * and allows the rest without allow rules, the tool's strategy or the
     * default ask.
     */
    sandboxed?: boolean;
}
export interface ToolPermissionService {
    /** Run the shared PreToolUse decision phase before a caller starts its permission UI flow. */
    runPreToolUseDecision(tool: BaseTool | McpTool, runContext: RunContext<Session>, input: ToolExecuteArgument<any>, callId: string, resolveArgsCallback?: (runContext: RunContext, input: ToolExecuteArgument<any>, callId?: string) => ToolArg[]): Promise<{
        decision?: ToolPermissionResult;
        effectiveInput: ToolExecuteArgument<any>;
        permissionInput: ToolExecuteArgument<any>;
    }>;
    /**
     * Check if a tool needs approval before execution
     * Returns a PermissionResult with detailed decision information
     *
     * @param tool The tool to check
     * @param runContext The current run context
     * @param input The tool input arguments
     * @param callId Optional call identifier
     * @param resolveArgsCallback Optional callback to resolve permission args for the tool
     * @returns Promise<ToolPermissionResult> with behavior and decision details
     */
    checkPermission(tool: BaseTool | McpTool, runContext: RunContext<Session>, input: ToolExecuteArgument<any>, callId?: string, resolveArgsCallback?: (runContext: RunContext, input: ToolExecuteArgument<any>, callId?: string) => ToolArg[], options?: ToolPermissionCheckOptions): Promise<ToolPermissionResult>;
    /**
     * The engine's declarative verdict on a call, for the official Mods `$.tool.check` query:
     * the rules, the mode and the tool's own check, before the mode settles an ask.
     *
     * Unlike {@link checkPermission}, an ask stays an ask (no dontAsk deny, no auto-mode
     * classifier, no headless deny), and nothing runs: no hook, no tool, no dialog.
     */
    checkDeclaredPermission(tool: BaseTool | McpTool, runContext: RunContext<Session>, input: ToolExecuteArgument<any>, resolveArgsCallback?: (runContext: RunContext, input: ToolExecuteArgument<any>, callId?: string) => ToolArg[]): Promise<ToolPermissionResult>;
    /** Re-evaluate only the host permission baseline for already-transformed arguments. */
    recomputeFinalPermission(tool: BaseTool | McpTool, runContext: RunContext<Session>, input: ToolExecuteArgument<any>, callId?: string, resolveArgsCallback?: (runContext: RunContext, input: ToolExecuteArgument<any>, callId?: string) => ToolArg[], hookDecision?: 'ask'): Promise<ToolPermissionResult>;
    /**
     * Rule-only inherited-restriction check for final execution boundaries
     * (DeferExecuteTool / REPL). Returns only rule decisions — no strategy, no
     * mode finalization, no classifier — so callers that already handled
     * interactive approval can still fail closed on a deny.
     */
    checkInheritedRestrictions(tool: BaseTool | McpTool, runContext: RunContext<Session>, input: ToolExecuteArgument<any>, callId?: string, resolveArgsCallback?: (runContext: RunContext, input: ToolExecuteArgument<any>, callId?: string) => ToolArg[]): ToolPermissionResult | undefined;
    /**
     * Check if a tool needs approval before execution
     * This is the simplified API that returns boolean for compatibility with openai/agents-core
     *
     * @param tool The tool to check (can be MCP prefixed like mcp__server__tool)
     * @param runContext The current run context
     * @param input The tool input arguments
     * @param callId Optional call identifier
     * @param resolveArgsCallback Optional callback to resolve permission args for the tool
     * @param options Options for the permission check (see {@link ToolPermissionCheckOptions})
     * @returns Promise<boolean> true if approval is needed, false otherwise
     */
    needsApproval(tool: BaseTool | McpTool, runContext: RunContext<Session>, input: ToolExecuteArgument<any>, callId?: string, resolveArgsCallback?: (runContext: RunContext, input: ToolExecuteArgument<any>, callId?: string) => ToolArg[], options?: ToolPermissionCheckOptions): Promise<boolean>;
    /**
     * Bash command gate (issue #139526), called by `BashTool.needsApproval` on both the
     * sandbox and the legacy path before its own decision.
     *
     * Returns undefined when the command does not hit a host-declared gate (env) or the
     * gate is already approved for this session / user request; the caller then runs
     * its original flow unchanged. On a hit, the caller's original checks (`baseline`)
     * run first: a denial stands and false is returned. Otherwise the high-credit
     * confirmation is stacked on their cached result (an `ask` decision plus approval
     * metadata for the ACP layer) and true is returned.
     * `options` go to the permission chain of the `permission` baseline (e.g.
     * `sandboxed` on auto mode's sandbox path).
     */
    applyCommandGate(tool: BaseTool | McpTool, runContext: RunContext<Session>, input: ToolExecuteArgument<any>, callId: string | undefined, baseline: CommandGateBaseline, resolveArgsCallback?: (runContext: RunContext, input: ToolExecuteArgument<any>, callId?: string) => ToolArg[], options?: ToolPermissionCheckOptions): Promise<boolean | undefined>;
    /**
     * Apply a permission update to the session context
     * Used for runtime rule modifications (e.g., user approves a tool)
     * For persistable sources (userSettings, projectSettings, localSettings),
     * also syncs to settings files
     */
    applyUpdate(session: Session, update: PermissionUpdate): Promise<void>;
    /**
     * Initialize the permission context for a session
     * Should be called when session starts to load settings
     */
    initializeContext(session: Session): Promise<void>;
}
/** 文生图模型的 tag 标识 */
export declare const TEXT_TO_IMAGE_MODEL_TAG = "text-to-image";
/** 图生图模型的 tag 标识 */
export declare const IMAGE_TO_IMAGE_MODEL_TAG = "image-to-image";
/** ImageGen 的两种模式：generate 只用文字，edit 基于参考图（由是否传了 images 决定） */
export type ImageGenMode = 'generate' | 'edit';
/** ImageGen 一次调用的输入（已由工具层做过必填、未知字段与 images 形态的处理） */
export interface ImageGenerationRequest {
    prompt: string;
    /** 原始参考图（本地路径 / data URL / http(s) URL / base64），按顺序 */
    images: string[];
    model: string;
    name?: string;
    background?: string;
    resolution?: string;
    aspect_ratio?: string;
    size?: string;
    outputDir?: string;
    /** 同一次工具调用重试时复用，服务端据此返回原任务 */
    idempotencyKey: string;
}
export interface ImageGenerationOutcome {
    mode: ImageGenMode;
    /** 实际使用的模型 id */
    model: string;
    /** 与用户偏好不同等需要告知用户的说明 */
    note?: string;
    localPaths: string[];
    credit?: number;
    taskId: string;
}
/** 按 task id 取回产物时的落盘选项 */
export interface TaskRetrieveOptions {
    name?: string;
    outputDir?: string;
}
/** 按 task id 取回已生成的产物（不发起生成、不扣费；产物积分属于原任务，不计入本次） */
export interface RetrievedMediaOutcome {
    /** 任务实际使用的模型 id */
    model: string;
    localPaths: string[];
    taskId: string;
}
/** 可选图片模型（来自 miora-media /capabilities，已按用户 / 企业灰度过滤） */
export interface ImageModelOption {
    id: string;
    name: string;
    description?: string;
    /** 服务端 default_model */
    isDefault: boolean;
    /** 不传 images 的文生图 */
    supportsGenerate: boolean;
    /** 带 images 的编辑 */
    supportsEdit: boolean;
    /** 原生透明背景（background=transparent） */
    supportsTransparentBackground: boolean;
    maxReferenceImages?: number;
    resolutions?: string[];
    aspectRatios?: string[];
}
export declare const ImageGenerationService: unique symbol;
/** 经 miora-media 生图：选模型 → 上传参考图 → 提交任务 → 轮询 → 下载产物；参数校验与默认值由服务端负责 */
export interface ImageGenerationService {
    generate(request: ImageGenerationRequest, context: RunContext<Session>): Promise<ImageGenerationOutcome>;
    /** 按 task id 取回产物：查任务、必要时等待到终态、下载并落盘；不生成、不扣费 */
    retrieve(taskId: string, options: TaskRetrieveOptions, context: RunContext<Session>): Promise<RetrievedMediaOutcome>;
    /** 当前账号可用的生图模型；不给 referenceCount 时返回全部（/model:image-gen 用），给了只返回能处理这么多参考图的（0 = 文生图） */
    listModels(session?: Session, referenceCount?: number): Promise<ImageModelOption[]>;
    /** 设置面板 / hook 展示的当前模型：用户偏好 > 服务端默认模型 > 首个可用模型；没有可用模型时为 undefined */
    currentModel(session?: Session): Promise<string | undefined>;
}
export interface GenerationCreditResult {
    /** 后端返回的实际积分消耗；缺失表示后端未返回实际消耗。 */
    credit?: number;
}
export declare const ImageService: unique symbol;
/** 可直接上传到 miora-media 的图片字节 */
export interface UploadImage {
    data: Buffer;
    /** 按魔数识别（或转码后）的 MIME：image/png、image/jpeg、image/webp */
    mimeType: string;
}
/**
 * 图片服务接口
 * 封装文生图和图生图的共享逻辑
 */
export interface ImageService {
    /** 读取参考图（路径 / data URL / base64 / URL），超限或格式不支持时端上自动缩小或转码（ImageGen、VideoGen 共用） */
    readUploadImage(imageInput: string, signal?: AbortSignal, session?: Session): Promise<UploadImage>;
    /** 从错误中提取错误信息 */
    extractErrorMessage(error: unknown): string;
    /** 用户偏好的生图模型（textToImageModel，生成与改图共用），`auto` 或未设置时为 undefined */
    readPreference(session?: Session): Promise<string | undefined>;
}
export declare const VideoService: unique symbol;
/** 由输入推断，与 miora-media `video.generate` 的 type 一致：有首 / 尾帧为 frames，有参考素材为 reference，否则 text */
export type VideoGenType = 'text' | 'frames' | 'reference';
/** 一次 VideoGen 调用带的素材（原始值：本地路径 / data URL / http(s) URL），决定输入类型与可用模型 */
export interface VideoInputs {
    first_frame?: string;
    last_frame?: string;
    reference_images: string[];
    reference_videos: string[];
    reference_audios: string[];
}
/** VideoGen 一次调用的输入（已由工具层做过必填、未知字段与数组形态的处理） */
export interface VideoGenerationRequest extends VideoInputs {
    prompt: string;
    model: string;
    seconds?: number;
    resolution?: string;
    aspect_ratio?: string;
    audio?: boolean;
    name?: string;
    outputDir?: string;
    /** 同一次工具调用重试时复用，服务端据此返回原任务 */
    idempotencyKey: string;
}
export interface VideoGenerationOutcome extends GenerationCreditResult {
    type: VideoGenType;
    /** 实际使用的模型 id */
    model: string;
    /** 与用户偏好不同等需要告知用户的说明 */
    note?: string;
    localPaths: string[];
    taskId: string;
}
/** 可选视频模型（来自 miora-media /capabilities，已按用户 / 企业灰度过滤） */
export interface VideoModelOption {
    id: string;
    name: string;
    description?: string;
    /** 服务端 default_model */
    isDefault: boolean;
    supportsFirstFrame: boolean;
    supportsLastFrame: boolean;
    /** 各类参考素材的数量范围；缺省表示不支持，空对象表示支持但未声明数量限制 */
    referenceImages?: {
        min?: number;
        max?: number;
    };
    referenceVideos?: {
        min?: number;
        max?: number;
    };
    referenceAudios?: {
        min?: number;
        max?: number;
    };
    /** 可用 audio 开关 */
    supportsAudioControl: boolean;
    resolutions?: string[];
    aspectRatios?: string[];
    /** 可选时长（秒）：离散值或区间 */
    seconds?: number[] | {
        min: number;
        max: number;
    };
    defaultSeconds?: number;
}
/** 经 miora-media 生视频：选模型 → 上传素材 → 提交任务 → 轮询 → 下载产物；参数校验与默认值由服务端负责 */
export interface VideoService {
    generate(request: VideoGenerationRequest, context: RunContext<Session>): Promise<VideoGenerationOutcome>;
    /** 按 task id 取回产物：查任务、必要时等待到终态、下载并落盘；不生成、不扣费 */
    retrieve(taskId: string, options: TaskRetrieveOptions, context: RunContext<Session>): Promise<RetrievedMediaOutcome>;
    /** 当前账号可用的视频模型；不给 inputs 时返回全部（/model:video-gen 用），给了只返回接受这组素材的 */
    listModels(session?: Session, inputs?: VideoInputs): Promise<VideoModelOption[]>;
    /** 与模型无关的素材组合校验（首尾帧与参考素材互斥、尾帧需要首帧、各类数量硬上限），不成立时抛错 */
    checkInputs(inputs: VideoInputs): void;
    /** 设置面板展示的当前模型：用户偏好 > 服务端默认模型 > 首个可用模型；没有可用模型时为 undefined */
    currentModel(session?: Session): Promise<string | undefined>;
    /** 用户偏好的视频模型（textToVideoModel，旧的 imageToVideoModel 兜底），`auto` 或未设置时为 undefined */
    readPreference(session?: Session): Promise<string | undefined>;
}
export declare const AudioTranscribeService: unique symbol;
/**
 * tool 层已判定好的音频来源。
 * 本地文件需要先上传 COS 才有公网可下载地址；调用方给出的 URL 直接提交。
 */
export type AudioTranscribeSource = {
    readonly filePath: string;
} | {
    readonly audioUrl: string;
};
/** 提交给上游的音频来源（本服务始终用 audio_url，从不用 audio_data）。 */
export interface AudioSource {
    audio_url: string;
}
/** 后端预签名返回项（`support:getPresignedUrls` 契约）。 */
export interface AsrPresignItem {
    object_key: string;
    upload_url: string;
    download_url: string;
}
/** 预签名接口响应信封。 */
export interface AsrPresignApiResponse {
    code: number;
    msg?: string;
    message?: string;
    requestId?: string;
    data?: {
        expire?: number;
        items?: AsrPresignItem[];
    };
}
/** 提交任务响应信封（/v2/async/tasks/create）。 */
export interface AsrCreateApiResponse {
    code: number;
    msg: string;
    requestId: string;
    data?: {
        task_id?: string;
        scene?: string;
        status?: string;
        created_at?: string;
    };
}
/** 查询任务响应信封（/v2/async/tasks/query）。 */
export interface AsrQueryApiResponse {
    code: number;
    msg: string;
    requestId: string;
    data?: {
        task_id?: string;
        scene?: string;
        status?: 'queued' | 'in_progress' | 'completed' | 'failed';
        created_at?: string;
        completed_at?: string;
        usage?: {
            credit?: number;
            coefficient?: number;
            meters?: {
                audio_second?: number;
            };
        };
        attributes?: {
            engine?: string;
            vendor_status?: string;
        };
        error?: {
            code?: string;
            message?: string;
        };
        audio_transcription?: {
            text?: string;
        };
    };
}
/** 录音文件识别结果。 */
export interface AudioTranscribeResult {
    /** 完整转写文本（上游 Result 原样透传） */
    text: string;
    /** 任务 ID */
    taskId: string;
    /** 实际音频时长（秒），计费依据 */
    audioSecond?: number;
    /** 最终积分消耗 */
    credit?: number;
}
/**
 * 录音文件识别服务接口。
 * 本地文件先经后端预签名上传 COS 换取 download_url；调用方给的 URL 直接用。
 * 两种来源都以 audio_url 提交异步转写并轮询。
 *
 * 识别参数（`channel_num` / `speaker_diarization`）由 service 固定注入，
 * 按 #128310 不向 Agent 暴露开关。
 */
export interface AudioTranscribeService {
    /**
     * 转写音频：解析来源（本地文件则预签名上传）→ 提交任务 → 轮询直至终态。
     */
    transcribe(source: AudioTranscribeSource, context: RunContext<Session>): Promise<AudioTranscribeResult>;
}
