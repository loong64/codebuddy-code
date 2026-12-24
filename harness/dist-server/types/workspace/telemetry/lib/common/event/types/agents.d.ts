/**
 * Agents Web 应用埋点事件类型定义
 *
 * 根据 PRD: prd/agents/epics/E001-agent-web-m1/data-collection/prd.md
 */
/** 环境模式 */
export type AgentEnvMode = 'LOCAL' | 'CLOUD';
/** 任务状态 */
export type AgentTaskStatus = 'active' | 'archived' | 'deleted';
/**
 * 埋点上报的任务模式（数据平台 wire 值，历史沿用 coding/working/design）。
 *
 * ⚠️ 这是对外数据契约，与端内 welcomeMode 命名解耦：端内已统一为
 * `code`/`work`/`design`，但埋点值保持 `coding`/`working` 以维持数据平台口径，
 * 由上报出口做 code→coding / work→working 映射。改动需数据侧配合。
 */
export type AgentTaskMode = 'coding' | 'working' | 'design';
/** Agent 模式 (Craft/Plan) */
export type AgentModeType = 'craft' | 'plan';
/** 仓库类型 */
export type AgentRepoType = 'github' | 'gongfeng' | 'cnb' | 'none';
/** 工作区类型 */
export type AgentWorkspaceType = 'existing' | 'empty' | 'none';
/** 连接器类型 */
export type AgentConnectorType = 'github' | 'gongfeng' | 'cnb';
/** 筛选类型 */
export type AgentFilterType = 'status' | 'date';
/** Artifact 菜单类型 */
export type AgentArtifactMenuType = 'artifact' | 'files' | 'changes' | 'preview';
/** 提及类型 */
export type AgentMentionType = 'file' | 'git' | 'docs' | 'rules';
/** 所有 Agents 事件的基础接口 */
export interface AgentBaseTelemetry {
    /** 环境模式：LOCAL 或 CLOUD */
    mode: AgentEnvMode;
}
/** F003: 点击 "New Task" 按钮 */
export type AgentNewTaskButtonClickedTelemetry = AgentBaseTelemetry;
/** F003: 点击分组的 "+" 新建按钮（LOCAL 模式） */
export interface AgentGroupNewTaskButtonClickedTelemetry extends AgentBaseTelemetry {
    /** 工作区路径（脱敏后） */
    workspace_path: string;
    /** 文件夹名称 */
    folder_name: string;
}
/** F003: 点击归档按钮 */
export interface AgentTaskArchiveClickedTelemetry extends AgentBaseTelemetry {
    /** 任务 ID */
    task_id: string;
    /** 任务状态 */
    task_status: AgentTaskStatus;
}
/** F003: 点击删除按钮 */
export interface AgentTaskDeleteClickedTelemetry extends AgentBaseTelemetry {
    /** 任务 ID */
    task_id: string;
    /** 任务状态 */
    task_status: AgentTaskStatus;
}
/** F003: 确认归档任务 */
export interface AgentTaskArchivedTelemetry extends AgentBaseTelemetry {
    /** 任务 ID */
    task_id: string;
    /** 任务状态 */
    task_status: AgentTaskStatus;
}
/** F003: 删除任务 */
export interface AgentTaskDeletedTelemetry extends AgentBaseTelemetry {
    /** 任务 ID */
    task_id: string;
    /** 任务状态 */
    task_status: AgentTaskStatus;
}
/**
 * 任务进入终态（completed）时上报，由 SessionManager 状态机驱动（issue #46366）。
 * 区别于 `agent_task_archived`（用户手动归档）/ `agent_task_deleted`（用户删除）：
 * 本事件仅在状态机自然迁入 'completed' 时发出，承载任务执行结果统计。
 */
export interface AgentTaskCompletedTelemetry extends AgentBaseTelemetry {
    /** 任务 ID（= sessionId） */
    task_id: string;
    /** 任务持续时间（毫秒），从首次 turn_started 到终态 */
    duration_ms: number;
    /** 总轮次（taskState.turnSeq） */
    total_steps: number;
}
/**
 * 任务进入终态（failed / error / terminated）时上报（issue #46366）。
 * 用 `terminal_outcome` 区分用户主动终止与系统错误，便于离线统计排除人为干扰。
 */
export interface AgentTaskFailedTelemetry extends AgentBaseTelemetry {
    /** 任务 ID（= sessionId） */
    task_id: string;
    /** 任务持续时间（毫秒），从首次 turn_started 到终态 */
    duration_ms: number;
    /** 总轮次（taskState.turnSeq） */
    total_steps: number;
    /** 终态：failed / error / terminated */
    terminal_outcome: 'failed' | 'error' | 'terminated';
}
/** F003: 应用筛选条件 */
export interface AgentTaskFilterAppliedTelemetry extends AgentBaseTelemetry {
    /** 筛选类型 */
    filter_type: AgentFilterType;
    /** 筛选值 */
    filter_values: string[];
}
/** F002: 创建任务（发送第一条消息） */
export interface AgentTaskCreatedTelemetry extends AgentBaseTelemetry {
    /** 任务模式：coding/working（上报字段名: name） */
    task_mode: AgentTaskMode;
    /** 任务运行位置：本地 local / 云端 cloud */
    task_target?: 'local' | 'cloud';
    /** 是否实际创建在 Worktree 中 */
    is_worktree_task: boolean;
    /** 是否从代码开发模式创建 */
    is_from_code: boolean;
    /** Agent 模式：craft/plan（上报字段名: mode） */
    agent_mode: AgentModeType;
    /** 使用的模型（上报字段名: requestModelId） */
    model: string;
    /** 是否关联仓库 */
    has_repo: boolean;
    /** 仓库类型 */
    repo_type: AgentRepoType;
    /** 工作区类型 */
    workspace_type: AgentWorkspaceType;
    /** 是否有连接器 */
    has_connector: boolean;
    /** 连接器类型列表 */
    connector_types: string[];
    /** 是否有提及 */
    has_mention: boolean;
    /** 提及类型列表 */
    mention_types: AgentMentionType[];
    /** 是否使用模板 */
    has_template: boolean;
    /** 模板 ID（上报字段名: action） */
    template_id: string;
}
/** F002: 切换任务模式（Coding/Working） */
export interface AgentTaskModeSwitchedTelemetry extends AgentBaseTelemetry {
    /** 切换前的模式 */
    from_mode: AgentTaskMode;
    /** 切换后的模式 */
    to_mode: AgentTaskMode;
}
/** F002: 点击模板卡片 */
export interface AgentTemplateClickedTelemetry extends AgentBaseTelemetry {
    /** 模板 ID */
    template_id: string;
    /** 任务模式 */
    task_mode: AgentTaskMode;
}
/** F002: 发起连接器授权 */
export interface AgentConnectorAuthInitiatedTelemetry extends AgentBaseTelemetry {
    /** 连接器类型 */
    connector_type: AgentConnectorType;
}
/** F002: 发起上传文件 */
export interface AgentUploadFileClickedTelemetry extends AgentBaseTelemetry {
    /** 文件类型（文件后缀） */
    file_type: string;
}
/** F013: 修改任务标题 */
export interface AgentTaskTitleEditedTelemetry extends AgentBaseTelemetry {
    /** 任务 ID */
    task_id: string;
}
/** F013: 打开 Editor 编辑器（仅 LOCAL 模式） */
export interface AgentEditorOpenedTelemetry extends AgentBaseTelemetry {
    /** 任务 ID */
    task_id: string;
}
/** F006-001: 点击右侧面板的 Artifact 菜单 */
export interface AgentArtifactTopMenuClickedTelemetry extends AgentBaseTelemetry {
    /** 菜单类型 */
    menu_type: AgentArtifactMenuType;
}
/** F006-001: 点击 Artifact 下载按钮 */
export interface AgentArtifactDownloadClickedTelemetry extends AgentBaseTelemetry {
    /** 文件类型（文件后缀） */
    file_type: string;
    /** Artifact 名称 */
    artifact_name: string;
}
/** 自动化任务创建来源 */
export type AutomatedTaskSource = 'manually' | 'chat';
/** 用户成功创建一条带模板的任务（发送第一条消息） */
export interface AgentTaskCreatedWithTemplateTelemetry extends AgentBaseTelemetry {
    /** 是否使用了模板 */
    isCustomModel: boolean;
    /** 用户使用的模板 ID */
    id: string;
    /** 用户使用的模板名称 */
    name: string;
    /** 模型请求 ID，对应 /v2/chat/completions 请求头 X-Request-ID */
    requestId: string;
}
/** 用户成功创建一条自动化任务 */
export interface AutomatedTaskCreateSucTelemetry extends AgentBaseTelemetry {
    /** 用户创建的自动化任务的名称 */
    name: string;
    /** 来源（手动添加 manually / 通过对话添加 chat） */
    source: AutomatedTaskSource;
    /** 用户指定的模型 ID */
    modelId?: string;
    /** 是否开启思维模式 */
    modelIsThinking?: boolean;
    /** 选中的专家 ID */
    expertId?: string;
    /** 专家市场标识 */
    expertMarketplace?: string;
    /** 选中的连接器 ID 列表（逗号分隔） */
    connectorIds?: string;
    /** 连接器数量 */
    connectorCount?: number;
    /** 选中的 skill 列表（逗号分隔） */
    skills?: string;
    /** skill 数量 */
    skillCount?: number;
    /** 调度类型 recurring / once */
    scheduleType?: string;
    /** 是否推送企业微信 */
    pushToWeChat?: boolean;
    /** 是否推送企微机器人群 */
    pushToWecomBot?: boolean;
    /** 工作目录数量 */
    cwdCount?: number;
    /** 本次创建的任务标识及配置维度。 */
    taskId?: string;
    workspaceId?: string;
    type?: 'manual' | 'chat' | 'template';
    repeat?: 'interval' | 'once' | 'daily' | 'weekly' | 'monthly' | 'custom';
    planTime?: string;
    validity?: 'once' | 'long_term' | 'custom';
    isFullAccess?: number;
    notifyChannel?: 'inapp' | 'wecom' | 'email' | 'dingtalk' | 'feishu' | 'none';
    expertCount?: number;
}
/** 定时任务页面操作，仅统计真实用户操作。 */
export interface AutomatedTaskActionTelemetry extends AgentBaseTelemetry {
    taskId?: string;
    name?: string;
    scene: 'scheduled_task_page' | 'runlog_list_page' | 'runlog_landing_page';
    action: 'create' | 'enable' | 'pause' | 'edit' | 'delete' | 'batch_management' | 'run' | 'view_run_timeline' | 'view_run_detail' | 'view_run_record' | 'archive';
}
/** 定时任务通知发送/点击。 */
export interface TaskNotifyTelemetry extends AgentBaseTelemetry {
    source: 'automation';
    type: 'chat' | 'artifact';
    conversationId: string;
    taskId?: string;
    channel: 'inapp' | 'wecom' | 'email' | 'dingtalk' | 'feishu' | 'none';
}
/** 用户删除/取消一条自动化任务 */
export interface AutomatedTaskDeleteTelemetry extends AgentBaseTelemetry {
    /** 被删除的自动化任务 ID */
    automationId: string;
    /** 被删除的自动化任务名称 */
    name: string;
    /** 操作来源（手动删除 manually / 通过对话删除 chat） */
    source: AutomatedTaskSource;
    /** 选中的专家 ID */
    expertId?: string;
    /** 专家市场标识 */
    expertMarketplace?: string;
    /** 选中的连接器 ID 列表（逗号分隔） */
    connectorIds?: string;
    /** 连接器数量 */
    connectorCount?: number;
}
/** 自动化任务实际执行 */
export interface AutomatedTaskExecuteTelemetry extends AgentBaseTelemetry {
    /** 自动化任务 ID */
    automationId: string;
    /** 自动化任务名称 */
    name: string;
    /** 本次执行的 runId */
    runId: string;
    /** 本次执行的 subRunId */
    subRunId: string;
    /** 关联的会话 conversationId（不是模型请求 ID） */
    conversationId?: string;
    /** 本次开始执行的配置与调度快照。 */
    workspaceId?: string;
    taskId?: string;
    requestId?: string;
    requestModelId?: string;
    repeat?: AutomatedTaskCreateSucTelemetry['repeat'];
    validity?: AutomatedTaskCreateSucTelemetry['validity'];
    isFullAccess?: number;
    notifyChannel?: AutomatedTaskCreateSucTelemetry['notifyChannel'];
    skillCount?: number;
    connectorCount?: number;
    expertCount?: number;
    planTime?: string;
    execTime?: string;
    /** 执行时使用的模型 ID */
    modelId?: string;
    /** 执行时使用的专家 ID */
    expertId?: string;
    /** 执行时使用的连接器 ID 列表（逗号分隔） */
    connectorIds?: string;
    /** 触发类型：scheduled / missed / manual_test */
    triggerType?: string;
    /** 执行结果：success / failed / interrupted */
    outcome?: string;
    /** 端到端耗时（毫秒） */
    duration_ms?: number;
    /** 结果状态：delivered / failed */
    result_state?: string;
    /** 是否被中断（owner change / auth reset / replay-unsafe） */
    interrupted?: boolean;
    /** 重试次数（0 = 一次成功） */
    retry_count?: number;
    /** 中断原因（interrupted=true 时有值） */
    interrupt_cause?: string;
    /** 模型降级信息（from->to 格式） */
    model_fallback?: string;
}
/** 定时任务实际发出 CBC prompt（Issue #215925） */
export interface AutomatedTaskPromptSendTelemetry extends Omit<AgentBaseTelemetry, 'mode'> {
    taskId: string;
    runId: string;
    requestId: string;
    conversationId?: string;
    requestModelId?: string;
    workspaceId?: string;
    name?: string;
    /** 执行环境：local | cloud（#215925，与 AgentEnvMode LOCAL/CLOUD 不同） */
    mode?: 'local' | 'cloud';
    repeat?: AutomatedTaskCreateSucTelemetry['repeat'];
    validity?: AutomatedTaskCreateSucTelemetry['validity'];
    isFullAccess?: number;
    notifyChannel?: AutomatedTaskCreateSucTelemetry['notifyChannel'];
    notifyTarget?: string;
    skillCount?: number;
    connectorCount?: number;
    expertCount?: number;
    planTime?: string;
    execTime?: string;
    subRunId?: string;
    runKind?: string;
}
/** 定时任务执行终态（Issue #215925；原 automated_task_outcome） */
export interface AutomatedTaskExecuteResultTelemetry extends AutomatedTaskPromptSendTelemetry {
    endTime?: string;
    isSuccessful?: number;
    reason?: string;
    messageErrorCode?: string;
    outcome?: string;
    durationMs?: number;
    retryCount?: number;
}
/**
 * 连接器类型（与 `@genie/agent-ui` 中的 `ConnectorKind` 含义一致，但此处独立维护
 * 一份避免后端 telemetry 包依赖前端 agent-ui）。
 */
export type ConnectorInvokeKind = 'oauthMCP' | 'oauthCli' | 'customMCP' | 'tokenMCP';
/**
 * 连接器调用触发来源。
 *
 * 注：当前 WorkBuddy 仅支持 LLM 自主调用（`auto`）；`skill` 与 `user_mention` 是
 * 为后续能力预留的枚举值，端侧暂不会上报。
 */
export type ConnectorInvokeTriggerSource = 'auto' | 'skill' | 'user_mention';
/**
 * 会话模式。
 *
 * 注：与 issue #33295 4.6 节字段定义保持一致；agent-cli 内实际还存在 `'plan'`
 * 模式，端侧上报时也会原样透传，需求方按 `unknown` 处理或后续扩展枚举。
 */
export type ConnectorInvokeMode = 'ask' | 'craft' | 'expert';
/** 工具调用最终状态。 */
export type ConnectorInvokeToolStatus = 'success' | 'failed' | 'skipped' | 'cancelled';
/** Agent 实际调用连接器能力（每次调用独立上报一条）。 */
export interface ConnectorInvokeTelemetry extends AgentBaseTelemetry {
    /** 插件声明提供能力与独立连接器调用的区别。 */
    source?: 'direct_use' | 'via_plugin';
    elementId?: string;
    elementName?: string;
    version?: string;
    /** 连接器唯一标识（configId） */
    connectorId: string;
    /** 连接器名称 */
    connectorName: string;
    /** 连接器类型 */
    connectorType: ConnectorInvokeKind;
    /** 会话 ID（对齐 chat_* 事件） */
    conversationId: string;
    /** 请求 ID（对齐 chat_* 事件） */
    requestId: string;
    /** 消息 ID（对齐 chat_* 事件） */
    messageId: string;
    /** 实际调用的工具/能力名称（对齐 chat_tool_action） */
    toolName: string;
    /** 工具调用 ID */
    toolCallId: string;
    /**
     * 会话模式（与 AgentBaseTelemetry.mode 区分：
     * AgentBaseTelemetry.mode 表示环境模式 LOCAL/CLOUD；这里的 agentMode
     * 表示用户在对话框选择的交互模式 ask/craft/expert）。
     */
    agentMode: ConnectorInvokeMode | string;
    /** 专家 ID，agentMode=expert 时有值 */
    expertId?: string;
    /** 调用触发来源 */
    triggerSource: ConnectorInvokeTriggerSource;
    /** 调用是否成功 */
    isSuccessful: boolean;
    /** 调用状态（对齐 chat_tool_action） */
    toolStatus: ConnectorInvokeToolStatus;
    /** 错误代码（失败时） */
    errorCode?: string;
    /** 错误信息（失败 / 取消时；原始文案，已脱敏并限长 200 字符） */
    errorMessage?: string;
    /** 调用耗时（毫秒） */
    cost: number;
    /** 调用发生时间戳（毫秒） */
    invokeAt: number;
}
/** 按需下载结局。`cancelled` = 用户主动取消等待，不计入下载成功率分母。 */
export type ConnectorOnDemandInstallOutcome = 'success' | 'failed' | 'timeout' | 'cancelled';
/**
 * 连接器包按需下载结果（每次真实下载尝试结束上报一条）。
 *
 * 只统计真正发起下载的尝试（本地已有包的短路、并发去重共享不重复计数），
 * 成功率口径：`success / (success + failed + timeout)`。
 */
export interface ConnectorOnDemandInstallTelemetry extends AgentBaseTelemetry {
    /** 连接器唯一标识（configId） */
    connectorId: string;
    /** 连接器名称 */
    connectorName: string;
    /** 连接器类型 */
    connectorType: ConnectorInvokeKind;
    /** 下载结局 */
    outcome: ConnectorOnDemandInstallOutcome;
    /** 失败 / 超时错误码（timeout / sha256_mismatch / HTTP 状态码 / network / install_failed 等） */
    errorCode?: string;
    /** 请求的市场包版本（云端接口详情里的 version，缺省为空串） */
    version: string;
    /** 是否后台链路（巡检 / 自动恢复）触发的下载；前台 connect 为 false */
    silent: boolean;
    /** 下载 + 安装耗时（毫秒） */
    cost: number;
    /** 结束时间戳（毫秒） */
    resultAt: number;
}
/** 票据过期的发现位置（哪条链路判定出凭据已失效）。 */
export type ConnectorTokenExpiredSource = 'server_side_refresh' | 'server_side_token_check' | 'server_side_poll' | 'mcp_oauth_no_refresh_token' | 'mcp_oauth_expired_no_refresh_token';
/**
 * 连接器票据过期 / 凭据失效事件。
 *
 * 覆盖云端托管 OAuth（`/accesstoken` 返回 401/403/422/10101）与
 * MCP 原生 OAuth（无可续凭据）两类形态，按 `source` + `errorCode`
 * 统计错误码分布。端侧按 connector + source + errorCode 做了时间窗去重，
 * 统计的是「去重后的发生次数」而非原始请求次数。
 */
export interface ConnectorTokenExpiredTelemetry extends AgentBaseTelemetry {
    /** 连接器唯一标识（configId / oauthName） */
    connectorId: string;
    /** 连接器名称 */
    connectorName: string;
    /** 连接器类型 */
    connectorType: ConnectorInvokeKind;
    /** 判定位置 */
    source: ConnectorTokenExpiredSource;
    /** 云端 HTTP 状态 / 业务码（401/403/422/10101）或稳定标识（no_refresh_token 等） */
    errorCode: string;
    /** 云端业务码（`/accesstoken` 响应 serviceCode；MCP 原生链路无此字段） */
    serviceCode?: number;
    /** 发生时间戳（毫秒） */
    occurredAt: number;
}
/** 资料库授权成功后，daemon 在 syncCredential 成功时补报的连接结果。字段与客户端 connector_auth_result 一致。 */
export interface ConnectorAuthResultTelemetry extends AgentBaseTelemetry {
    entry: 'home_banner' | 'chat_input' | 'management_page' | 'plugin_detail_page' | 'install_dialog';
    connectorId: string;
    connectorName: string;
    connectorType: ConnectorInvokeKind;
    isOfficial: boolean;
    isSuccessful: boolean;
    status: 'success' | 'failed' | 'cancelled' | 'timeout';
    errorCode?: string;
    errorMessage?: string;
    cost: number;
    isReconnect: boolean;
    resultAt: number;
}
/** WorkBuddy desktop-local plugin capability execution (#188185). */
export interface PluginInvokeTelemetry {
    /** Whether the plugin marketplace was enabled for the originating request. */
    pluginMarketplaceEnabled: boolean;
    id: string;
    name?: string;
    version?: string;
    source?: 'workbuddy-plugins-official' | 'workbuddy-plugins-internal' | 'workbuddy-plugins-local';
    type: 'agent' | 'command' | 'skill' | 'mcp_tool' | 'mcp_prompt' | 'hook' | 'rule' | 'connector' | 'cli';
    conversationId: string;
    requestId: string;
    messageId: string;
    toolCallId?: string;
    connectorId?: string;
    connectorName?: string;
    skillName?: string;
    action?: string;
    agentMode?: string;
    triggerSource?: 'active' | 'passive' | 'hook';
    invokeAt: number;
}
export interface PluginInvokeResultTelemetry extends PluginInvokeTelemetry {
    status: ConnectorInvokeToolStatus;
    cost: number;
    errorCode?: string;
    errorMessage?: string;
}
