import { type Session } from '../../vendor/cbc-core/node/index.js';
import { FunctionCallItem, ToolNames } from '../../vendor/cbc-shared/node/index.js';
import { type ICwdService, type IWorktreeChangeDetector, type IWorktreeService } from '../../workspace/cbc-worktree/lib/node/index.js';
import { ProductManager } from '../../workspace/product/lib/common/index.js';
import { EventService, Logger } from '../../workspace/telemetry/lib/common/index.js';
import type { RunContext } from '@openai/agents';
import { z } from 'zod';
import { ConsoleManager } from '../console';
import { BaseTool } from './base-tool';
import { Tool, ToolCallArgumentRenderer, ToolResult } from './tool-protocol';
/** Override for the synchronous sub-agent wall-clock budget (positive integer ms). */
export declare const ENV_SUBAGENT_TIMEOUT_MS = "CODEBUDDY_SUBAGENT_TIMEOUT_MS";
/**
 * Issue #186038：开启后严格校验 Agent 工具「本次调用显式传入」的 model。
 *
 * 默认关闭，保持既有行为（模型不存在 / 已禁用时静默回退主会话模型）。
 * 开启后，显式传入的 model 不存在或已禁用时不再启动子 agent，而是返回工具错误，
 * 并在 tool result 里列出当前可选模型，避免调用方把「传了 model 参数」误认为
 * 「确实使用了指定模型」。继承语义（不传 / inherit / default）不受影响。
 *
 * 取值遵循 BooleanUtils.isTruthy（1 / true / yes / on）。
 */
export declare const ENV_STRICT_SUBAGENT_MODEL = "CODEBUDDY_CODE_STRICT_SUBAGENT_MODEL";
export declare class AgentTool extends BaseTool implements Tool {
    protected readonly logger: Logger;
    protected readonly consoleManager: ConsoleManager;
    protected readonly eventService: EventService;
    protected readonly cwdService: ICwdService;
    protected readonly worktreeService: IWorktreeService;
    protected readonly worktreeChangeDetector: IWorktreeChangeDetector;
    protected readonly productManager: ProductManager;
    private teamSpawnChain;
    /** 串行化团队 spawn；当前项失败返回调用方，但不污染后续队列。 */
    private enqueueTeamSpawn;
    name: ToolNames;
    isConcurrencySafe(): boolean;
    readonly promptCacheStability: "volatile";
    /**
     * Tool schema is a **method** (not a static object) so ToolManager.get()
     * re-evaluates it per invocation and reflects the current process env.
     * This is how we hide `run_in_background` from the model when
     * `CODEBUDDY_CODE_DISABLE_BACKGROUND_TASKS` is truthy (issue #63114 — in
     * request-response SDK / print-mode consumers, background agent results
     * cannot flow back into the lead's final answer, so the host disables the
     * whole capability instead of shipping half a feature).
     *
     * The runtime guard in `execute()` still ignores `run_in_background=true`
     * from stale/cached tool calls that bypass this schema.
     */
    parameters(): z.ZodTypeAny;
    private buildParametersSchema;
    argumentRenderer: ToolCallArgumentRenderer;
    needsApproval: boolean;
    execute(input: any, context?: RunContext<Session>, details?: {
        toolCall: FunctionCallItem;
    }): Promise<ToolResult>;
    protected spawn(input: any, context?: RunContext<Session>, details?: {
        toolCall: FunctionCallItem;
    }): Promise<ToolResult>;
    /**
     * Issue #186038：env 开关是否开启（默认关闭，行为与改动前一致）。
     */
    private isStrictSubagentModelEnabled;
    /**
     * Issue #186038：inherit（强制继承主模型）/ default（回落默认编排）/ 空值均非具体模型名，不作具体模型校验。
     */
    private isInheritModelRequest;
    private buildIsolatedModelFallbackNote;
    private appendNoteToToolResult;
    /**
     * Issue #186038：严格校验本次调用显式传入的 model。
     *
     * 仅在 env 开启时生效；模型可用（含 name / alias 命中）或调用方未显式指定模型时返回
     * undefined，保持原流程。模型不存在或已禁用时返回工具错误结果（含调用方传入值与可选
     * 模型列表），调用方据此识别「本次指定未生效」，而不是静默继承主会话模型。
     */
    private validateStrictSubagentModel;
    private resolveStrictSessionPrimaryModel;
    /**
     * Issue #186038：列出该 agent 当前可选的模型 id（附带展示名），用于严格校验失败时
     * 让调用方直接拿到可用值。禁用模型不进入列表；子 agent 没有专属模型时回落到默认
     * agent 的列表。
     */
    private formatAvailableSubagentModels;
    /**
     * 子代理失败时附带的模型标签（含前导空格）。
     *
     * 仅 CLI 宿主（终端 TUI / `-p`）展示：WorkBuddy Desktop、ACP 与 Web UI 有各自的
     * 错误展示契约，保持原文案不变，避免宿主侧文案被动漂移。
     */
    private subagentErrorModelLabel;
    /**
     * 将 Agent 工具执行异常映射到 19920 段细分错误码。
     */
    private classifyAgentError;
    /**
     * Classify an error thrown out of `task.execute()` on a synchronous sub-agent.
     *
     * Timeout is matched by error type; the abort/interruption flags stay
     * substring-based for the pre-existing abort sentinels.
     */
    private static classifySubagentFailure;
    /**
     * Resume hint appended to a synchronous sub-agent failure (#200615).
     *
     * A sub-agent that already finished some turns before a transient failure
     * (e.g. the model stream stalled after in-session retries ran out) keeps its
     * transcript on disk. Without the Agent ID the parent can only spawn a fresh
     * sub-agent and redo every completed step; with it the parent can continue the
     * same session via `resume`.
     *
     * Only emitted when there is something to resume: the failed run recorded a
     * child session with history, and session persistence is enabled (resume
     * reads it from disk).
     *
     * Reads the execution result, not the live sub-session: by the time the
     * rejection reaches this catch, `executeTask`'s finally has already run
     * `cleanup()`, which drops `subAgentSession` for a non-retained task (the
     * default synchronous path). The failure branch records `sessionId`
     * (storeId — the key `resume` loads) and `lastId` (last history id, absent
     * when the session has no history) before that cleanup.
     */
    private static buildResumeHintForFailedTask;
    /**
     * Tool result handed back to the parent agent when a synchronous sub-agent
     * spent its wall-clock budget, so the parent can adapt instead of hanging.
     *
     * Carries the same durable sub-agent link (`ToolResult.subAgent`) as the
     * interrupted branch below: the failed run already exposed it through
     * `task.getResult()`, and dropping it would leave the timed-out call with no
     * child-transcript link, no lifecycle descriptor and no session id.
     */
    private static buildTimeoutResult;
    /**
     * Wall-clock budget that actually fired, in seconds; `undefined` when it
     * cannot be recovered.
     *
     * Prefers the value carried on the `SubagentWallClockTimeoutError` so the
     * message can never disagree with the budget that was armed; falls back to a
     * live env read for dual-dist builds where the error arrived from a second
     * copy of the module and only its `name` matched.
     *
     * Rounded to a whole second but never below 1: a sub-second budget (e.g.
     * `CODEBUDDY_SUBAGENT_TIMEOUT_MS=400`) would otherwise read "timed out after 0s".
     */
    private static timeoutSecondsOf;
    /**
     * Resolve the wall-clock budget for synchronous sub-agents from
     * `CODEBUDDY_SUBAGENT_TIMEOUT_MS` — same family as the other sub-agent
     * guardrails (`CODEBUDDY_CODE_SUBAGENT_MAX_TURNS` et al.): operator-set env,
     * live-read from `process.env` (prewarm contract).
     *
     * **Opt-in**: unset, empty, unusable (non-numeric / non-positive) or above
     * {@link MAX_SUBAGENT_TIMEOUT_MS} → no watchdog, i.e. the previous
     * wait-forever behaviour, so unrelated scenarios are unaffected. The upper
     * bound is load-bearing: Node clamps an oversized `setTimeout` delay to 1 ms,
     * which would abort the sub-agent instantly instead of never timing out.
     */
    private static resolveSubagentTimeoutMs;
    /**
     * Generate an auto-name for a background agent: "{agentType}-{seq}"
     * e.g. "explore-1", "explore-2", "plan-1"
     */
    private generateBackgroundAgentName;
    /**
     * Resolve a member name that is unique within `teamName` (checked against
     * the in-memory TeamMemberRegistry). If `desired` already exists, append a
     * short random hex suffix and retry — aligns with TeamCreate's "rename on
     * conflict" idempotency strategy and prevents a leftover/stale teammate
     * (e.g. a `critic` from a finished team) from blocking new background
     * agent spawns with misleading "already active" errors.
     */
    private resolveUniqueMemberName;
    /**
     * Ensure the lead is in a team before spawning a named/background member.
     * Named Agent() from Code Mode must not require a prior TeamCreate.
     */
    private ensureTeamForSpawn;
    /**
     * Spawn a background agent as a team member in an auto-created team.
     *
     * This replaces the old "implicit team" approach. Instead of ad-hoc
     * TeamMember + setAgentTask() + ensureInboxPolling(), we:
     * 1. Auto-create a team via TeamManager (if not already in one)
     * 2. Spawn the agent using TeamMember.spawn() for full lifecycle support
     * 3. Register with TeamManager for persistence to config.json
     */
    private spawnBackgroundAgent;
    /**
     * Spawn a teammate in the current active team.
     * Teammates always run in detached + background mode.
     * If the lead is not in a team yet, auto-create one (same as background Agent).
     */
    private spawnTeammate;
    /**
     * Cleanup agent worktree after task completion.
     * - No changes: auto-delete worktree, return removal message
     * - Has changes: preserve worktree, return info message
     *
     * Message format aligned with Claude Code:
     * - No changes: "Worktree removed (no changes)"
     * - Has changes: "Worktree preserved at ${path} on branch: ${branch}"
     */
    private cleanupAgentWorktree;
    /**
     * Spawn a Fork subagent that inherits the parent agent's full context.
     * Reuses spawnBackgroundAgent() with agentType='fork', which is recognized
     * by AgentTask.setupPhase() to inherit the default agent definition.
     */
    private spawnForkAgent;
    /** Persist the same identity used by AgentTask lifecycle notifications. */
    private backgroundSubAgentMeta;
    /**
     * Execute a Fork subagent synchronously (blocking).
     * Same as standard sync sub-agent but uses AgentNames.FORK so that
     * AgentTask.setupPhase() inherits the default agent definition and
     * setupSubAgentSession() injects parent conversation history.
     */
    private executeSyncForkAgent;
    /**
     * Build the fork child's prompt by prepending behavioral rules.
     * The <fork-boilerplate> tag serves dual purpose:
     * 1. Behavioral instructions for the fork child
     * 2. Marker for isInForkChild() recursive fork prevention
     */
    private buildForkChildPrompt;
    /**
     * Check if the current execution context is inside a Fork child.
     * Two-layer defense:
     * 1. Session meta: check if agentName === 'fork'
     * 2. Message scan: check for <fork-boilerplate> tag in session history
     */
    private isInForkChild;
    private getAgentManager;
    /**
     * Enforces the built-in subagent disable gate (`CODEBUDDY_DISABLE_BUILTIN_SUBAGENTS`
     * #99451 / `product.disabledBuiltinSubagents` #162917) for a disabled
     * built-in `subagent_type`. Throws unless a custom OR plugin
     * agent overrides it (matching tool-manager.ts's exposure-layer check —
     * see that file's `CUSTOM_AGENT_TAG || PLUGIN_AGENT_TAG` filter).
     *
     * Deliberately reads tags via `AgentManager.getAgentConfig()` rather than
     * `CustomAgentManager.get()`: the latter's `loadCustomAgents()` filters
     * out anything tagged `PLUGIN_AGENT_TAG`, so a plugin-provided override
     * would be misreported as absent here — a "shown in the tool catalog but
     * blocked at runtime" bug that existed in the original CustomAgentManager
     * -based check.
     */
    private assertBuiltinSubagentOverrideAllowed;
    /**
     * 上报插件 subagent 能力调用埋点。
     * Agent 的 tags 格式为 [CLI_AGENT_TAG, CUSTOM_AGENT_TAG, PLUGIN_TAG, source]，
     * 其中 source 形如 "pluginName@marketplaceName"。
     * 仅在 WorkBuddy Desktop 宿主下上报。
     */
    private reportPluginAgentCall;
    /**
     * Build the optional `subAgent` slice on the returned ToolResult — present
     * when AgentTask recorded a stable child session identity. `lastId` remains
     * optional because an empty run still has observable lifecycle state even
     * though it contributes no nested transcript items. Spread
     * `...AgentTool.subAgentMetaOf(executionResult)` at the call site.
     */
    private static subAgentMetaOf;
}
