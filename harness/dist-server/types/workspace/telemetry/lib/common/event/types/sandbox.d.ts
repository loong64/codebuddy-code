/**
 * WorkBuddy Sandbox 上报数据结构。
 *
 * 设计契约见 [apps/workbuddy-desktop/docs/沙盒上报设计.md]。
 *
 * 上报通路：所有事件通过 `GalileoService.logInfo / logError` 写入伽利略 logs。
 * `message` 字段承载事件名（如 `sandbox.tool_call.outcome`），其余信息装到
 * `tags.*` 命名空间——伽利略 `tags.*` 是开放命名空间，业务可自由使用语义化 key
 * （实测 2026-05-29 验证）。
 *
 * 跨事件聚合靠 `tags.module='sandbox'`——所有沙箱事件 reporter 内部统一注入，
 * 伽利略后台直接 `{tags.module="sandbox"}` 一键聚合所有沙箱事件。
 *
 * 字段命名原则：
 * - 伽利略原生字段优先使用约定名：`tags.status` / `tags.errorMsg` / `tags.duration_ms`
 * - 沙箱业务字段使用语义化 key（toolName / toolCallId / phase / errorCode 等），
 *   跨事件含义稳定的字段（如 errorCode）使用同名以便 BI 统一切片
 * - 每字段一件事：errorMsg 只装人类可读 message；errorCode 只装机器可读码
 *
 * 核心事件：
 * - `sandbox.turn_sandbox_cli_usage.recorded` — 每轮 sandbox-cli 生效状态记录
 * - `sandbox.enable_switch.changed`           — 沙箱启用开关状态变更（保留契约，当前无生产注入）
 * - `sandbox.daemon.startup.finished`         — sandbox-cli 启动 / 重启尝试终态
 * - `sandbox.daemon.failure`    — sandbox-cli 启动 / 运行期失败
 * - `sandbox.tool_call.sandbox_first_run.finished` — 命令进入沙箱后的首跑结果
 * - `sandbox.tool_call.outcome` — 命令终局（全量漏斗与分母）
 * - `sandbox.tool_call.intercept` — 用户授权弹窗选择
 * - `sandbox.safe_delete.bulk_approval.finished` — safe-delete 批量删除保护审批结果
 */
/**
 * 操作结果。3 个取值。
 *
 * - `success` 顺利完成
 * - `failed` 业务失败 / 拒绝（含权限拒绝、IPC 握手失败等）
 * - `timeout` 超时
 */
export type SandboxStatus = 'success' | 'failed' | 'timeout';
/**
 * 所有 agent-cli Sandbox 事件共享的关联 ID。
 *
 * 这是字段名与取值语义的唯一来源：Reporter 只从本列表提取最终 attributes，
 * 调用方缺失上下文时保持 undefined，不生成拼接值或其他伪 ID。`uid` 由
 * Galileo 公共层统一注入，不进入业务 payload。
 */
export interface SandboxCorrelationFields {
    /** Agent Session ID；Sandbox 最终统一输出为 conversationId。 */
    conversationId?: string;
    /** 当前 Agent 在本轮执行中的 request ID。 */
    conversationRequestId?: string;
    /** 触发当前工具链的模型消息 ID，来源为 session.messageId。 */
    conversationMessageId?: string;
    /** 顶层用户 Turn 聚合键；主 Agent 与其派生的 Sub-Agent 共享。 */
    rootRequestId?: string;
    /** 单次模型 ToolCall ID；只在真实 ToolCall 场景下存在。 */
    toolCallId?: string;
}
/** Reporter 最终拍平关联 ID 时使用的规范字段顺序。 */
export declare const SANDBOX_CORRELATION_FIELD_KEYS: readonly ["conversationId", "conversationRequestId", "conversationMessageId", "rootRequestId", "toolCallId"];
export type SandboxTurnDisabledReason = 'user-disabled' | 'daemon-unavailable' | 'sandbox-settings-error' | 'settings-read-failed' | 'security-center-setting-disabled' | 'session-local-environment-selected' | 'background-automation-no-approval-ui' | 'other-configured-disabled' | 'sandbox-config-state-mismatch' | 'sandbox-settings-read-failed' | 'unsupported-platform' | 'sandbox-startup-failed';
/**
 * `sandbox.turn_sandbox_cli_usage.recorded` 事件 payload——每个真实用户 turn 上报
 * 一次，回答本轮 sandbox-cli 是否在执行链路里生效。
 */
export interface SandboxTurnStatePayload extends SandboxCorrelationFields {
    /** 一次用户 turn 的全链路聚合键。 */
    rootRequestId: string;
    /** 当前主 session 本轮请求 ID。 */
    conversationRequestId: string;
    /** 本 turn sandbox-cli 是否在执行链路里生效。 */
    useSandboxCli: boolean;
    /** 本 turn sandbox-cli 未生效时的原因。 */
    disabledReason?: SandboxTurnDisabledReason;
}
export interface SandboxSafetyTogglePayload extends SandboxCorrelationFields {
    /** 切换后的状态；当前仅供保留的 reporter 契约使用，没有生产调用方。 */
    switchState: 'on' | 'off';
}
/** 一次 sandbox-cli 启动尝试的类型。 */
export type SandboxDaemonStartupType = 'bootstrap' | 'restart';
/**
 * `sandbox.daemon.startup.finished` 事件 payload。
 *
 * 每次真实 bootstrap / restart 尝试最终严格上报一条，用于计算同粒度的启动成功率。
 * 详细故障诊断仍由 `sandbox.daemon.failure` 承接，本事件只保留稳定聚合字段。
 */
interface SandboxDaemonStartupFinishedCommonPayload extends SandboxCorrelationFields {
    startType: SandboxDaemonStartupType;
    /** 从 ensureReady 实际启动到终态结算的耗时。 */
    durationMs: number;
}
export type SandboxDaemonStartupFinishedPayload = SandboxDaemonStartupFinishedCommonPayload & ({
    result: 'success';
    phase?: never;
    errorCode?: never;
} | {
    result: 'failed';
    /** bootstrap 复用 startup-*，restart 统一为 runtime-restart-failed。 */
    phase: SandboxDaemonFailurePhase;
    /** 复用对应 `sandbox.daemon.failure` 的稳定错误码。 */
    errorCode: string;
});
/**
 * `sandbox.daemon.failure` 事件的失败阶段枚举。
 *
 * 命名 `<lifecycle>-<cause>`，BI 用 `phase LIKE 'startup-%'` / `'runtime-%'`
 * 分别切"启动失败"和"运行时失败"全集。
 *
 * 启动期（startup-*）：daemon 从未真正可用
 * - `startup-cli-not-found`        sandbox-cli 可执行文件不存在
 * - `startup-helper-not-found`     mac WorkBuddySandboxHelper / SandboxExt.framework 缺失
 *                                  （packaged 时缺组件 / 运营开关声称启用但 host bundle 实际未携带），
 *                                  与 `startup-cli-not-found` 分桶，避免 BI 把"主二进制丢失"
 *                                  和"mac 文件投影 helper 丢失"混桶
 * - `startup-helper-failed`        mac helper / framework 检查或启动失败
 * - `startup-spawn-error`          spawn 抛错（权限 / 损坏）
 * - `startup-window-exit`          500ms grace 窗口内进程 close
 * - `startup-handshake-failed`     进程活但 IPC connect 失败
 * - `startup-handshake-timeout`    进程活但 IPC 握手超时
 * - `startup-open-session-failed`  IPC 已连接但 OpenSession 失败
 * - `startup-policy-sync-failed`  OpenSession 已成功但 restart 的规则/备份同步失败
 *                                  （与 OpenSession 失败分桶：进程是健康的，只是不能交付）
 * - `startup-ensure-ready-timeout` 完整启动流程超过 hard timeout
 *
 * 运行期（runtime-*）：daemon 曾经 ready 又出问题
 * - `runtime-exit`                 长会话期意外退出（panic / 信号）
 * - `runtime-unresponsive`         健康检查 ping 失败
 * - `runtime-restart-failed`       crash 后自愈重启失败
 */
export type SandboxDaemonFailurePhase = 'startup-cli-not-found'
/** main 历史兼容值；新上报改用 startup-helper-failed。 */
 | 'startup-helper-not-found' | 'startup-helper-failed' | 'startup-spawn-error' | 'startup-window-exit' | 'startup-handshake-failed' | 'startup-handshake-timeout' | 'startup-open-session-failed' | 'startup-policy-sync-failed' | 'startup-ensure-ready-timeout' | 'runtime-exit' | 'runtime-unresponsive' | 'runtime-restart-failed';
/**
 * `sandbox.daemon.failure` 事件 payload。
 *
 * **统一覆盖 daemon 整个失败链路**——所有 phase 共享一套字段，调用方按
 * 命中矩阵填字段。详细 BI 切片范例与字段命中矩阵见
 * `apps/workbuddy-desktop/docs/沙盒上报设计.md::sandbox.daemon.failure` 章节。
 *
 * 设计原则：
 * - `errorCode` 必填（机器可读切片维度）
 * - `errorMsg` 仅装 host 侧根因（spawn / connect / ping 的 err.message）
 * - 关联 ID 复用统一字段；所有 phase 尽量关联故障时的用户操作
 */
export interface SandboxDaemonFailurePayload extends SandboxCorrelationFields {
    phase: SandboxDaemonFailurePhase;
    errorCode?: string;
    /** host 侧根因（≤1KB）：err.message 原文 */
    errorMsg?: string;
    /** 子进程退出码（仅 startup-window-exit / runtime-exit）。null = 被信号杀死 */
    exitCode?: number | null;
    /** OS 信号原文（如 `'SIGSEGV'`），仅 startup-window-exit / runtime-exit */
    signal?: string;
    /** daemon 已运行时长（ms），仅 runtime-* phase；BI MTBF 切片字段 */
    uptimeMs?: number;
}
/**
 * 文件 / 网络拦截类型。用于 `ToolCallSandboxFirstRunPayload.interceptType` 与
 * `ToolCallInterceptPayload.interceptType`，也是 telemetry helper
 * `deriveInterceptType` 的返回值。
 */
export type SandboxInterceptType = 'none' | 'file' | 'network' | 'mixed';
export type SandboxToolCallSandboxFirstRunResult = 'success' | 'command-error' | 'sandbox-denied' | 'infra-error' | 'background-dispatched' | 'unknown';
export type SandboxToolCallSandboxBackend = 'sandbox-cli' | 'legacy';
/** Sandbox 首跑基础设施异常的稳定阶段归因。 */
export type SandboxInfraFailureReason = 'sandbox-execute-failed' | 'sandbox-wait-failed';
export interface ToolCallSandboxFirstRunPayload extends SandboxCorrelationFields {
    /** 沙箱首跑的阶段性结论。 */
    result: SandboxToolCallSandboxFirstRunResult;
    /** 仅 result=infra-error 时上报。 */
    infraFailureReason?: SandboxInfraFailureReason;
    /** 首跑使用的沙箱后端。 */
    backend: SandboxToolCallSandboxBackend;
    /** 沙箱首跑退出码；`null` 会按字符串 `"null"` 上报。 */
    exitCode?: number | null;
    /** 文件 / 网络拦截类型；无拦截时为 `none`。 */
    interceptType?: SandboxInterceptType;
    /** 沙箱首跑产生的结构化文件拦截记录数。 */
    fileBlockCount?: number;
    /** 沙箱首跑产生的结构化网络拦截记录数。 */
    networkBlockCount?: number;
    /** Tool 名称（如 'Bash' / 'PowerShell'）。 */
    toolName?: string;
    /** 发起 ToolCall 的 Agent 类型。 */
    agentType?: 'main' | 'sub-agent';
    /** 是否后台命令。后台命令只派发沙箱托管，不等待首跑结果。 */
    isBackground: boolean;
}
export type SandboxToolCallNativeRerunResult = 'success' | 'command-error' | 'infra-error';
export interface ToolCallNativeRerunPayload extends SandboxCorrelationFields {
    /** native 重跑真实执行结果。 */
    result: SandboxToolCallNativeRerunResult;
    /** native 重跑退出码；`null` 会按字符串 `"null"` 上报。 */
    exitCode?: number | null;
    /**
     * 触发 native 重跑的权限链路原因。与 `sandbox.tool_call.outcome.reason`
     * 保持同口径，常见值为 `user-approved` / `auto-approved`。
     */
    reason: string;
    /** 用户弹窗选择，仅真实用户授权时下发。 */
    approvalDecision?: 'allow_once' | 'allow_session';
    /** 零弹窗自动放行原因，仅自动放行链路下发。 */
    autoApproveReason?: SandboxAutoApproveReason;
    /** Tool 名称（如 'Bash' / 'PowerShell'）。 */
    toolName?: string;
    /** 发起 ToolCall 的 Agent 类型。 */
    agentType?: 'main' | 'sub-agent';
}
/**
 * 用户对沙箱授权弹窗的最终选择。
 *
 * 与 agent-cli `SandboxApprovalDecision`（`sandbox-orchestrator-protocol.ts`）值对齐；
 * 此处独立声明是为了避免 telemetry 包反向依赖 agent-cli（保持依赖方向：
 * orchestrator → telemetry）。
 */
export type SandboxApprovalDecision = 'allow_once' | 'allow_session' | 'deny';
/**
 * `sandbox.tool_call.intercept` 业务侧 payload（真正向用户弹出授权弹窗的拦截场景）。
 *
 * **语义**：只有命令被沙箱拦截、且经 SafetyFilter 风险分级后仍存在需要用户
 * 决策的项、**真正向用户弹出了授权弹窗**时才上报一条——auto-approve（零弹窗）
 * 与未被拦截的命令都不触发。这是"最终打扰到用户、需要其授权"的核心场景，
 * 与全量漏斗事件 `sandbox.tool_call.outcome` 互补。
 *
 * 公共字段与 `ToolCallSandboxFirstRunPayload` / `ToolCallOutcomePayload` 复用同名
 * 字段（toolName / interceptType / exitCode / conversationId /
 * conversationRequestId），便于后台跨事件 join；`decision` 是本事件特有的核心维度。
 *
 * `status` 恒为 `failed`（被拦截 = 一次需要用户介入的失败）。
 */
export interface ToolCallInterceptPayload extends SandboxCorrelationFields {
    /** Tool 名称（如 'Bash' / 'PowerShell'）。 */
    toolName?: string;
    /** 拦截类型（file / network / mixed）。 */
    interceptType?: SandboxInterceptType;
    /** 用户最终选择（核心维度）。 */
    decision: SandboxApprovalDecision;
    /** 沙箱首跑真实退出码（来源 `ShellResult.exitCode`）。 */
    exitCode?: number | null;
    /** 触发本次真实权限弹窗前的首跑事实。 */
    firstRunResult?: SandboxFirstRunResult;
    /** 决定必须弹窗的权限原因。 */
    approvalTriggerReason?: string;
    /** 发起 ToolCall 的 Agent 类型。 */
    agentType?: 'main' | 'sub-agent';
}
/**
 * `sandbox.safe_delete.bulk_approval.finished` 业务侧 payload。
 *
 * **语义**：safe-delete runtime 在命令真正删除前发现本 turn 累计待删除数量达到
 * 阈值，复用授权 UI 向用户确认是否继续。本事件记录这次批量删除保护审批的结果。
 *
 * 注意它不是沙箱文件 / 网络权限拦截，不能混入 `sandbox.tool_call.intercept`。
 * `deleteCount` 表示触发审批时本 turn 累计的"待删除数量"，不是已经删除的数量。
 */
/** safe-delete 批量删除保护审批结果：只表达是否允许继续删除。 */
export type SafeDeleteBulkApprovalDecision = 'allow' | 'deny';
export interface SafeDeleteBulkApprovalPayload extends SandboxCorrelationFields {
    /** 用户最终选择：`allow`=确认继续删除，`deny`=取消 / 拒绝删除。 */
    decision: SafeDeleteBulkApprovalDecision;
    /** 触发审批时，本 turn 累计的待删除数量。 */
    deleteCount: number;
    /** 触发审批的阈值。 */
    deleteThreshold: number;
    /** Tool 名称（如 'Bash' / 'PowerShell'）。 */
    toolName?: string;
    /** 发起 ToolCall 的 Agent 类型。 */
    agentType?: 'main' | 'sub-agent';
}
/**
 * 命令终局所处的决策级别（`ToolCallOutcomePayload.stage`）。
 *
 * 与 `SandboxOrchestrator.execute()` 的链路一一对应：
 * - `pre-exec`      命令根本没进沙箱跑就被放行 / 拦死（沙箱关、excluded、
 *                   session 缓存、exec-policy 白名单、敏感命令、系统工具、
 *                   dangerouslyDisableSandbox 等）
 * - `sandbox`       命令在沙箱内跑完、无需提权即返回（legacy 后端 / 后台模式 /
 *                   旧权限路径无拦截）
 * - `attribution`   新权限路径归因结论——沙箱内其实成功（`sandbox-success`）或
 *                   命令自身业务失败（`sandbox-error`）
 * - `safety-filter` 沙箱拦截后 SafetyFilter 分级、`needsApproval=0` 零弹窗自动批
 * - `user-prompt`   真正向用户弹出授权弹窗后的终局
 * - `exception`     `execute()` 链路抛出未捕获异常（基础设施故障，非业务终局）；
 *                   兜底上报后异常会继续向上抛，详细诊断见 `sandbox.daemon.failure`
 */
export type SandboxToolCallStage = 'pre-exec' | 'sandbox' | 'attribution' | 'safety-filter' | 'user-prompt' | 'exception';
/**
 * 命令最终结局（`ToolCallOutcomePayload.outcome`）。
 *
 * - `allow`        放通（含未进沙箱直接放行、沙箱内成功、零弹窗自动批）
 * - `prompt-allow` 弹窗后用户批准（`allow_once` / `allow_session`）
 * - `deny`         拒绝（用户拒绝 / exec-policy forbidden / 系统工具禁用等）
 * - `error`        命令自身业务失败（非沙箱原因，归因 `error`）/ `execute()` 抛异常
 * - `dispatched`   已派发沙箱后台托管、未做同步裁决（background 模式，立即返回不
 *                   等待、不归因、不提权——既非放通也非拦截，放通率分子/拦截分母都不计）
 *
 * **放通率口径**：分子 = `allow + prompt-allow`；`deny` 进拦截；`error` / `dispatched`
 * 既不进分子也不进拦截，按需从分母剔除。
 */
export type SandboxToolCallOutcome = 'allow' | 'prompt-allow' | 'deny' | 'error' | 'dispatched';
export type SandboxToolCallRoute = 'sandbox' | 'native' | 'blocked' | 'telemetry-invalid';
export type SandboxFirstRunResult = 'not-run' | 'success' | 'command-error' | 'sandbox-denied' | 'infra-error' | 'background-dispatched' | 'telemetry-invalid';
export type SandboxPermissionResult = 'not-required' | 'auto-approved' | 'auto-denied' | 'user-approved' | 'user-denied' | 'cancelled' | 'not-applicable' | 'telemetry-invalid';
export type SandboxDenialCategory = 'file' | 'network' | 'mixed' | 'unclassified-denial';
export type SandboxSafeDeleteTrigger = 'bulk-threshold' | 'fail-closed';
export type SandboxSafeDeleteDecision = 'auto-approved' | 'user-approved' | 'user-denied';
export type SandboxPreExecApprovalReason = 'command-safety-ask' | 'sandbox-bypass' | 'system-tool-policy';
export type SandboxPreExecApprovalDecision = 'allow_once' | 'allow_session' | 'deny';
/**
 * 零弹窗自动放行的稳定原因枚举。`sandbox.tool_call.outcome` v2 最终使用
 * `autoReleaseReason`；`native_rerun.finished` 为兼容线上字段继续使用
 * `autoApproveReason`。`ToolCallOutcomePayload.autoApproveReason` 只是旧口径兼容输入，
 * reporter 不输出该字段。
 *
 * 按代码 `_deriveAutoApproveReason` 的实际判定顺序取主因（强→弱）：
 * - `command-allowlist`  命中用户「命令 allow 名单」(commandOverride) 且**确实把一条
 *                    本应弹窗的 block 降级放通**（路径本就 low、命令白名单只是冗余
 *                    命中时不记此项，记 `baseline-low-risk`，避免高估命令白名单贡献）
 * - `full-access-medium` fullAccess(bypass) 模式把 🟡 medium 也放通（仅此模式会放）
 * - `file-allowlist`     命中用户「文件 allowlist」(user-allowlist) → low
 * - `baseline-low-risk` 全部 🟢 low（含 workspace/tmp 兜底、内置 low、操作类型降级）
 */
export type SandboxAutoApproveReason = 'baseline-low-risk' | 'file-allowlist' | 'full-access-medium' | 'command-allowlist';
/**
 * `sandbox.tool_call.outcome` 事件 payload——贯穿 pre-exec + post-exec 全链路的
 * "命令终局"事件，回答"沙箱权限放通效果"。
 *
 * **语义**：每条进入 `SandboxOrchestrator.execute()` 的命令在每个终止点上报一条。
 * `invoke` 已停报；outcome 提供完整漏斗与分母，`intercept` 只提供真实弹窗子集。
 * BI 按最终 v2 字段 `decisionReason` / `route` / `permissionResult` /
 * `sandboxPrompted` / `autoReleaseReason` 拆分放行策略。
 *
 * **v2 输出原则**：`stage/outcome/reason/prompted/autoApproveReason/interceptType` 仍是
 * Orchestrator 的内部归因输入，但 reporter 不输出；它们分别收敛为稳定的 v2
 * 维度和 `status`。最终日志保留关联键、实际路由、权限结论与三类独立 UI 事实，
 * 不输出原始 block count 或其他中间计数。
 *
 * 最终 v2 attributes 中的文本字段不做额外脱敏；optional 值缺失时不下发。
 * 下方前五个旧口径字段虽然是 payload 必填输入，但不进入最终日志。
 */
export interface ToolCallOutcomePayload extends SandboxCorrelationFields {
    /** 内部归因：决策所处级别；v2 reporter 不直接输出。 */
    stage: SandboxToolCallStage;
    /** 内部归因：最终结局，用于派生 status；v2 reporter 不直接输出。 */
    outcome: SandboxToolCallOutcome;
    /**
     * 内部放行 / 拦截凭据。与 orchestrator 本地 OUTCOME 日志标签一致、
     * 在 `REASON_STAGE_OUTCOME` 映射表登记（如 `excluded-command` / `session-cache` /
     * `exec-policy-allow` / `auto-approved` / `user-approved` / `user-denied` /
     * `sandbox-success` 等）。v2 reporter 以 `decisionReason` 输出同一值，不输出 `reason`。
     */
    reason: string;
    /**
     * 内部 UI 归因；v2 reporter 以 `sandboxPrompted/preExecPrompted` 输出拆分后的事实，
     * 不直接输出 `prompted`。
     *
     * 调用点仍用它区分内部归因；BI 必须使用最终的 `sandboxPrompted`、
     * `preExecPrompted` 和 safe-delete 独立事件，不能查询该旧字段。
     */
    prompted: boolean;
    /** 旧口径兼容输入；v2 reporter 不输出，Sandbox 自动放行使用 `autoReleaseReason`。 */
    autoApproveReason?: SandboxAutoApproveReason;
    /** 被拦路径最高风险等级，仅 post-exec `sandbox_denied` 链路下发——用于判断
     *  沙箱减少的打扰集中在哪个风险档。 */
    maxRiskLevel?: 'low' | 'medium' | 'unknown' | 'high';
    /** Shell Tool 名称。 */
    toolName?: string;
    /** 本次 ToolCall 的实际初始执行路由。 */
    route?: SandboxToolCallRoute;
    /** 路由的唯一确定原因。 */
    routeReason?: string;
    /** 按当前稳定策略，本次 Shell ToolCall 是否本应进入 Sandbox。 */
    sandboxExpected?: boolean;
    /** Sandbox 首次执行结果；未进入 Sandbox 时固定为 not-run。 */
    firstRunResult?: SandboxFirstRunResult;
    /** 首跑被 Sandbox 拒绝时的权限类别。 */
    denialCategory?: SandboxDenialCategory;
    /** Sandbox permission 的处理结果。 */
    permissionResult?: SandboxPermissionResult;
    /** 是否展示过 Sandbox permission UI；不包含 pre-exec 和 safe-delete UI。 */
    sandboxPrompted?: boolean;
    /** Sandbox 拦截后自动放行的决定性策略。 */
    autoReleaseReason?: SandboxAutoApproveReason;
    /** Sandbox 拦截后必须审批的决定性原因。 */
    approvalTriggerReason?: string;
    /** safe-delete 独立保护触发类型。 */
    safeDeleteTrigger?: SandboxSafeDeleteTrigger;
    /** safe-delete 独立保护决策。 */
    safeDeleteDecision?: SandboxSafeDeleteDecision;
    /** 是否真实展示过 pre-exec 权限 UI。 */
    preExecPrompted?: boolean;
    /** pre-exec 权限 UI 的触发原因。 */
    preExecReason?: SandboxPreExecApprovalReason;
    /** 用户在 pre-exec 权限 UI 中的选择。 */
    preExecDecision?: SandboxPreExecApprovalDecision;
    /** 旧调用方兼容输入；v2 reporter 不输出。 */
    interceptType?: SandboxInterceptType;
    /** 发起 ToolCall 的 Agent 类型。 */
    agentType?: 'main' | 'sub-agent';
}
/**
 * `sandbox.modify_backup.committed` 事件 payload。
 *
 * **语义**：FinalStop 收尾阶段 CommitModifyBackup IPC 成功返回、且响应携带统计字段时
 * 上报一条。用于观测 modify backup 整体磁盘占用和 session 数量趋势。
 *
 * **触发条件**：`response.totalModifyBackupSizeMb !== undefined &&
 * response.modifyBackupSessionCount !== undefined`——sandbox-cli 可能在实现初期
 * 不返回这两个字段，此时不上报。
 */
export interface ModifyBackupCommittedPayload extends SandboxCorrelationFields {
    /** 累计 modify backup 总大小（MB）。 */
    totalModifyBackupSizeMb: number;
    /** modify backup 涉及的 session 数量。 */
    modifyBackupSessionCount: number;
    /** 本轮实际下发给 sandbox-cli 的文件备份总大小上限（MB）。 */
    fileBackupMaxSizeMb?: number;
}
/**
 * 恶意域名威胁库不生效原因（`SandboxThreatDatabaseLoadPayload.reason`）。
 *
 * 仅 `available=false` 时下发，用于把同步尝试里的失败样本拆开下钻：
 * - `no-db-path`            daemon 尚未下载 / 发布 DB（state.json 无 activePath 且无 env 兜底）
 * - `lifecycle-unavailable` sandbox-cli 生命周期不可用（沙箱未启用 / 未就绪）
 * - `disabled`              用户在安全中心关闭了恶意域名拦截
 * - `sync-failed`           ensureReady 或 SetThreatDatabase 失败（DB 存在但没能加载进
 *                           sandbox-cli；SetThreatDatabase 的 IPC 结果是 Rust 端真实
 *                           加载成败信号，load 失败会以 response_err 抛回本分支）
 * - `protocol-unsupported`  当前 sandbox-cli 不认 `SetThreatDatabase`（沙箱侧统一兜底
 *                           `command '<name>' not implemented`）。必须与 `sync-failed`
 *                           分开：版本落后是可预期的过渡态，而且落后期间**每一轮**都会命中，
 *                           混进告警通道会把真实的加载故障彻底淹掉
 */
export type SandboxThreatDatabaseUnavailableReason = 'no-db-path' | 'lifecycle-unavailable' | 'disabled' | 'sync-failed' | 'protocol-unsupported';
/**
 * `sandbox.threat_database.load` 事件 payload——同一
 * `sessionId + conversationRequestId` 最多尝试上报一条，回答「本次同步尝试是否
 * 已把威胁库加载到 sandbox-cli」。
 *
 * 采样点是 `ThreatDomainChecker.sync`（内部 `syncInternal`），覆盖两条路径：
 * - **主链路**：`SandboxAgentRunInterceptor.ensureSandboxReady` 在 Sandbox 实际
 *   启用时调用一次 `syncReady`；
 * - **WebFetch**：`assertUrlAllowed → check` 内部也会先 `sync`，与主链路及同 turn
 *   的其他 URL 检查按 `sessionId + conversationRequestId` 去重。
 *
 * conversationRequestId 缺失时无法可靠识别 turn，兼容性兜底为每次调用上报。
 *
 * 本事件只能计算“同步尝试成功率”。所有真实用户 turn 的 Sandbox 覆盖率使用
 * `sandbox.turn_sandbox_cli_usage.recorded`；需要判断 Bash 恶意域名防护覆盖时，
 * 再按 conversationRequestId 与本事件关联。
 * `status` 由 `(available, reason)` 派生（reporter 内部 `threatDatabaseLoadToStatus`）：
 * 只有 `sync-failed` 进 `failed`/logError 告警通道，`no-db-path`、
 * `lifecycle-unavailable` 与 `disabled` 是预期状态、进 logInfo。防护是否生效一律按 `available`
 * 与 `reason` 统计，不要用 `status` 代替。
 *
 * 注意：本事件只回答「DB 是否加载生效」。沙箱内 bash 每一条网络请求是否真的被逐条
 * 校验，是在 Rust LocalProxy 内联完成的，无逐请求埋点（不额外改 Rust）。
 */
export interface SandboxThreatDatabaseLoadPayload extends SandboxCorrelationFields {
    /** 威胁库是否已生效（DB 路径已解析且成功加载进 sandbox-cli）。 */
    available: boolean;
    /** 不生效原因；仅 `available=false` 时下发。 */
    reason?: SandboxThreatDatabaseUnavailableReason;
    /**
     * **sandbox-cli 进程里当前真正加载的**库版本，取内容 SHA-256 前 16 位；从未成功加载过时
     * 不下发。
     *
     * 刻意不取 state.json 此刻的 `activeVersion`：那是「磁盘认为哪一版生效」，与「CLI 里实际
     * 在查哪一版」是两件会分叉的事——激活写盘失败、SetThreatDatabase 失败但旧 reader 仍在服务，
     * 都会让二者不一致，而这正是最需要被看见的故障形态。与 `update_check.activeVersion`
     * （磁盘视角）对比即可发现分叉；两者取值口径相同，可直接 join。
     */
    activeVersion?: string;
}
/** 命中恶意域名后实际执行拦截的工具入口（`SandboxThreatDatabaseHitPayload.tool`）。 */
export type SandboxThreatDatabaseHitTool = 'bash' | 'web-fetch' | 'web-search';
/**
 * `sandbox.threat_database.hit` 事件 payload——回答「防护实际拦下了什么」。
 *
 * 在此之前整条链路只有「库是否加载成功」的埋点，命中情况只落本地安全中心审计日志，
 * 线上答不了拦截量、风险类型分布，也无法判断某一版库是否引入了误报。
 *
 * 采样点与审计写入同址、共用同一套去重，因此条数与安全中心记录一一对应：
 * - **bash**：`SandboxShellService` 写 `appendSandboxBlockAuditLog` 处，按
 *   `dedupeNetworkBlockRecords` 去重（同一条命令内重试只记一次）；
 * - **web-fetch**：`WebFetchTool.recordMaliciousWebsiteAudit` 处，按
 *   `sessionId + turn + target` 去重（同一轮换 path/query 反复访问只记一次）。
 * - **web-search**：`WebSearchTool.filterUnsafeResults` 处，按单次搜索响应内 hostname
 *   去重（同域名的结果 URL / favicon 只记一次）。
 *
 * `tool` 之所以要分开：命中后模型改用 Bash `curl` 重试是最典型的绕过尝试，各入口的
 * 命中比例能直接反映引导语是否奏效。
 */
export interface SandboxThreatDatabaseHitPayload extends SandboxCorrelationFields {
    /** 执行拦截的工具入口。 */
    tool: SandboxThreatDatabaseHitTool;
    /**
     * 被拦域名，只取 host，不含 path / query。
     *
     * 与 `webfetch.*` 事件既有的 `urlHost` 口径一致（那里明确不上报完整 URL 以避免
     * 敏感 query）。命中的域名来自公开威胁库，本身不是用户私有数据。
     */
    domain: string;
    /** 库给出的风险类型原文（如 `钓鱼网站`）；库未标注时不下发。 */
    riskType?: string;
    /** 产生本次命中的库版本，口径同 {@link SandboxThreatDatabaseLoadPayload.activeVersion}。 */
    activeVersion?: string;
}
/**
 * daemon 侧威胁库事件名。
 *
 * 采样进程与 agent-cli 的 `sandbox.*` 事件不同（在 daemon 内产生），去向相同：经宿主
 * monitor bridge 回传 main 进程后由 `DesktopMonitorService.reportOtelLog` 写入伽利略
 * `/v1/logs`，同样带 `module=sandbox`，可与 agent-cli 侧事件在 `{tags.module="sandbox"}`
 * 下一起聚合。
 *
 * 以常量导出而不是各处内联字面量：发送端在 workbuddy-server，按事件名路由的一端在
 * desktop main，两处各写一份字符串时改名会静默漂移——路由端匹配不上只会落回普通 aegis
 * 事件通道，不报错，事件只是永远不出现在伽利略里。
 */
export declare const SANDBOX_THREAT_DATABASE_UPDATE_CHECK_EVENT = "sandbox.threat_database.update_check";
/** 见 {@link SANDBOX_THREAT_DATABASE_UPDATE_CHECK_EVENT} 的通道说明。 */
export declare const SANDBOX_THREAT_DATABASE_STARTUP_AVAILABILITY_EVENT = "sandbox.threat_database.startup_availability";
/**
 * 一次更新检查的结果。
 *
 * `not-modified` 是绝大多数样本：daemon 每 24 小时才检查一次，只有上游真的发布了新版本
 * 才会走到 `updated`。算「更新链路成功率」时分母必须含 `not-modified`。
 */
export type SandboxThreatDatabaseUpdateOutcome = 'updated' | 'not-modified' | 'failed';
/**
 * 更新失败发生在哪一步；仅 `outcome='failed'` 时下发。
 *
 * - `metadata`     读取固定地址的 COS HEAD 元数据失败（网络不通 / CDN 异常 / 配置未下发）
 * - `download`     正文下载失败或中断（超时、stall、连接断开）
 * - `sha-mismatch` 下载完成但 SHA-256 与元数据不符
 * - `schema`       SQLite 结构校验失败（文件可读但不是预期的库）
 * - `persist`      落盘 / 原子改名 / 状态写入失败（磁盘满、权限、文件被占用）
 *
 * `sha-mismatch` 与 `schema` 是分发侧信号而非单机故障：单台设备偶发还可能是传输损坏，
 * 一旦成规模出现基本可断定流水线或 CDN 发布了坏库，应当立即告警。
 */
export type SandboxThreatDatabaseUpdateFailureStage = 'metadata' | 'download' | 'sha-mismatch' | 'schema' | 'persist';
/**
 * `sandbox.threat_database.update_check` 事件 payload——daemon 每完成一次更新检查上报
 * 一条，回答「更新链路是否健康」。
 *
 * 分母是「检查次数」（每设备每天约 1~2 条），与
 * `sandbox.threat_database.startup_availability` 的「启动次数」不是同一个分母，两个事件
 * 的比例不能混算。
 */
export interface SandboxThreatDatabaseUpdateCheckPayload {
    /**
     * 日志级别载体。由 `(outcome, failureStage, consecutiveFailures)` 派生（daemon 侧
     * `deriveUpdateCheckStatus`）：分发侧坏库（`sha-mismatch` / `schema`）与连续失败达阈值
     * 的设备进 logError，其余进 logInfo。
     *
     * 不是「失败即 logError」：`metadata` / `download` 绝大多数是普通网络失败，且失败每 30
     * 分钟重试一次，一台持续离网的设备一天就能产出约 48 条 error，真出分发事故反而被淹没。
     * 同理「本机还没有库」是状态而不是故障，由 `hasActiveDb` 承载（同
     * {@link SandboxThreatDatabaseLoadPayload} 里 `no-db-path` 的处理）。
     *
     * 失败率与阶段分布一律按 `outcome` / `failureStage` 聚合，不要用 `status` 代替。
     */
    status: SandboxStatus;
    outcome: SandboxThreatDatabaseUpdateOutcome;
    /** 失败步骤；仅 `outcome='failed'` 时下发。 */
    failureStage?: SandboxThreatDatabaseUpdateFailureStage;
    /**
     * 检查结束时本机是否有可用威胁库。
     *
     * 关键下钻维度：「更新失败但本地仍有可用旧库」（防护在线，只是没能更新到最新）与
     * 「本机根本没有库」（完全无防护）两种失败样本长得一模一样，只能靠这一维分开，而两者
     * 的告警价值差一个数量级。
     */
    hasActiveDb: boolean;
    /** 连续失败次数，成功即归零，跨进程持久化。用于区分偶发抖动与持续故障。 */
    consecutiveFailures: number;
    /** 检查结束时生效的库版本，取内容 SHA-256 前 16 位（形如 `3f9a1c7d2b4e5068`）；无库时不下发。 */
    activeVersion?: string;
    /** 本次检查耗时（毫秒）。 */
    durationMs: number;
}
/**
 * `sandbox.threat_database.startup_availability` 事件 payload——daemon 每次启动、本地
 * 状态恢复完成后上报一条，回答「这台设备当前有没有防护、库有多旧」。
 *
 * 单靠 update_check 回答不了这个问题：一台设备可以每次检查都正常返回 `not-modified`、
 * 从不产生任何失败样本，而生效的却是几个月前的库——没有一条告警会响，防护却已经基本
 * 失效。`dbAgeDays` 就是为暴露这种静默劣化而存在。
 */
export interface SandboxThreatDatabaseStartupAvailabilityPayload {
    /**
     * 日志级别载体，恒为 `success`。
     *
     * 本事件是状态快照而非故障信号，`hasActiveDb=false` 也不进告警通道：新装设备首次
     * 启动必然还没有库，按失败上报会让告警流被开箱即用的正常样本淹没。无防护设备占比
     * 按 `tags.hasActiveDb` 统计，并在口径里排除首次启动窗口。
     */
    status: SandboxStatus;
    /** 启动后是否恢复出可用威胁库。 */
    hasActiveDb: boolean;
    /** 生效库版本，取内容 SHA-256 前 16 位（形如 `3f9a1c7d2b4e5068`）；无库时不下发。 */
    activeVersion?: string;
    /**
     * 生效库内容距今天数；无库或发布日期无法解析时不下发。
     *
     * 按上游发布日期算，该日期取自 COS 对象的 `x-cos-meta-source-version`，与 `activeVersion`
     * 是两个不同的量——后者是内容哈希，解析不出日期。版本号必须继续由内容派生，否则上游同一
     * 天重发新内容时版本不变，客户端会命中 unchanged 快路径而永远拉不到新库。
     */
    dbAgeDays?: number;
    /** 距上次成功检查的小时数；从未成功过时不下发。 */
    lastCheckAgeHours?: number;
    /** 连续失败次数，跨进程持久化。 */
    consecutiveFailures: number;
}
export {};
