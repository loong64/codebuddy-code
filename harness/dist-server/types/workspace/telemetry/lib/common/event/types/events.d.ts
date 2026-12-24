import { ActivityNotifyTelemetry } from './activity.js';
import { AgentArtifactDownloadClickedTelemetry, AgentArtifactTopMenuClickedTelemetry, AgentConnectorAuthInitiatedTelemetry, AgentEditorOpenedTelemetry, AgentGroupNewTaskButtonClickedTelemetry, AgentNewTaskButtonClickedTelemetry, AgentTaskArchiveClickedTelemetry, AgentTaskArchivedTelemetry, AgentTaskCompletedTelemetry, AgentTaskCreatedTelemetry, AgentTaskCreatedWithTemplateTelemetry, AgentTaskDeleteClickedTelemetry, AgentTaskDeletedTelemetry, AgentTaskFailedTelemetry, AgentTaskFilterAppliedTelemetry, AgentTaskModeSwitchedTelemetry, AgentTaskTitleEditedTelemetry, AgentTemplateClickedTelemetry, AgentUploadFileClickedTelemetry, AutomatedTaskActionTelemetry, AutomatedTaskCreateSucTelemetry, AutomatedTaskDeleteTelemetry, AutomatedTaskExecuteResultTelemetry, AutomatedTaskExecuteTelemetry, AutomatedTaskPromptSendTelemetry, ConnectorAuthResultTelemetry, ConnectorInvokeTelemetry, ConnectorOnDemandInstallTelemetry, ConnectorTokenExpiredTelemetry, PluginInvokeResultTelemetry, PluginInvokeTelemetry, TaskNotifyTelemetry } from './agents.js';
import { UserAuthActionTelemetry } from './authentication.js';
import { ChatClickTelemetry, ChatVoteTelemetry, FileReceivingRejectionTelemetry, PageClickTelemetry, PageExposureTelemetry, PageLoadTelemetry } from './chat.js';
import { CheckPointCreateTelemetry, CheckPointRequest, CheckPointRestoreTelemetry, CheckPointRevertTelemetry } from './check-point.js';
import { ClawChannelConnectionTelemetry, ClawConfigActionTelemetry, ClawLockScreenFirstInboundAfterWakeTelemetry, ClawLockScreenResumeDetectedTelemetry, ClawLockScreenResumeReconnectDoneTelemetry, ClawLockScreenTransportDistributionTelemetry, ClawMessageDownstreamTelemetry, ClawMessageUpstreamTelemetry } from './claw.js';
import { CodeEditTelemetry } from './code.js';
import { CodeChangeEventTelemetry, CommitObservedTelemetry } from './code-ratio.js';
import { CommitGenerateCancelTelemetry, CommitGenerateTelemetry } from './commit-message.js';
import { CompletionActionTelemetry, CompletionModelFileOperationTelemetry, CompletionPostAcceptTelemetry, CompletionResponseTelemetry, CompletionTriggerTelemetry } from './completion.js';
import { ChatFileActionTelemetry, ChatMaxTokenReachedTelemetry, ChatMessageResponseTelemetry, ChatMessageSendTelemetry, ChatMessageStatusTelemetry, ChatPromptFrictionAnalysisTelemetry, ChatRequestResponseTelemetry, ChatRequestSendTelemetry, ChatToolActionTelemetry, ChatUserActionTelemetry, ChatWebSearchActionTelemetry, CraftRequest, ToolCallLoopTelemetry, UserTaskFailedCreditRefundTelemetry } from './craft.js';
import { DocumentChangeTelemetry } from './document.js';
import { ElementClickTelemetry, ElementShowTelemetry } from './element.js';
import { IdeBrowserPreviewModifyTelemetry, IdeBrowserSizeChangeTelemetry, IdeCommandCreateTelemetry, IdeComponentSendTelemetry, IdeComponentTelemetry, IdeIntegrationCompletionTelemetry, IdeIntergrationAuthResultTelemetry, IdeIntergrationAuthTelemetry, IdeIntergrationClickTelemetry, IdeLifecycleTelemetry, IdePictureClickTelemetry, IdePictureUploadTelemetry, IdePlanActionTelemetry, IdeSandboxCreateLinkTelemetry, WorkspaceFileChangeTelemetry } from './ide-event.js';
import { McpGetPromptTelemetry, McpSelectPromptTelemetry, McpServerActionTelemetry, McpSettingsChangeTelemetry, McpToolCallTelemetry } from './mcp.js';
import { CustomModelUsageTelemetry } from './model-usage.js';
import { PluginActionTelemetry, PluginCapabilityCallTelemetry, PluginComposeGateTelemetry, PluginMarketplaceActionTelemetry, PluginMarketplacePageShowTelemetry } from './plugin-marketplace.js';
import { PluginStatusTelemetry } from './plugin-status.js';
import { RulesCreateTelemetry } from './rules.js';
import { SkillActionTelemetry, SkillCreateTelemetry, SkillInfoTelemetry } from './skill.js';
import { AppUpdateTelemetry } from './update-event.js';
import { ArtifactCardMenuClickTelemetry, FeatureListClickTelemetry, SidebarTaskManagerClickTelemetry, WbBrowserSearchResultTelemetry, WbBrowserSearchTelemetry, WecomAuthClickTelemetry, WecomAuthShowTelemetry } from './workbuddy-actions.js';
export declare enum Events {
    UserAuthAction = "user_auth_action",
    PluginStatus = "plugin_status",
    WorkspaceFileChange = "workspace_file_change",
    /** craft 功能使用数据 */
    Craft = "craft",
    /** craft 编辑文件操作 */
    CraftEditFile = "craft_edit_file",
    /** craft 终端执行操作 */
    CraftTerminalExecution = "craft_terminal_execution",
    /** craft 文件应用状态 */
    CraftFileApplyStatus = "craft_file_apply_status",
    /** craft 限制调用相关 */
    CraftLimitCall = "craft_limit_call",
    /** llm craft request 上报 */
    CraftRequestEvent = "craft_request",
    /** craft 按钮点击事件 */
    CraftButtonClick = "craft_button_op",
    /** chat 面板上所有的点击事件 */
    ChatClick = "chat_click_event",
    /** chat 面板点赞/点踩事件 */
    VoteLikeDislike = "vote_like_dislike",
    /** 页面展示 */
    PageExposure = "page_show",
    /** 页面点击事件 */
    PageClick = "page_button_click",
    /** 页面加载事件 */
    PageLoad = "page_load",
    /** Chat Request 开始 */
    ChatRequestSend = "chat_request_send",
    /** Chat Request 响应 */
    ChatRequestResponse = "chat_request_response",
    /**
     * Chat 对话结束（成功 / 失败 / 取消三终态统一上报，Issue #134500）。
     * 由 UI 层在 `attachBusinessTelemetry` 的 `stateChange` 分支派单。
     */
    ChatResponseComplete = "chat_response_complete",
    /** Chat Prompt 摩擦情绪分析 */
    ChatPromptFrictionAnalysis = "chat_prompt_friction_analysis",
    /** Chat Message 开始 */
    ChatMessageSend = "chat_message_send",
    /** Chat Message 响应 */
    ChatMessageResponse = "chat_message_response",
    /** Chat Message 状态 */
    ChatMessageStatus = "chat_message_status",
    /** Chat 工具执行 */
    ChatToolAction = "chat_tool_action",
    /** Chat 联网搜索结果 */
    ChatWebSearchAction = "chat_web_search_action",
    /** Chat 文件操作 */
    ChatFileAction = "chat_file_action",
    /** Chat 用户动作(点赞、点踩等) */
    ChatUserAction = "chat_user_action",
    /** Chat Max Token 达到 */
    ChatMaxTokenReached = "chat_max_token_reached",
    /** 用户任务失败退费检测事件 */
    UserTaskFailedCreditRefund = "user_task_failed_credit_refund",
    /** 工具调用循环已向用户弹窗。弹窗次数 = 本事件；不含自动继续和 jev 放行 */
    LoopSuspected = "loop_suspected",
    /** 循环弹窗中用户选择继续。继续率 = 本事件 / loop_suspected */
    LoopContinue = "loop_continue",
    /** 循环命中但弹不出窗（无人可问），自动继续。不另报 loop_suspected */
    LoopAutoContinue = "loop_auto_continue",
    /** 循环弹窗中用户选择停止。停止率 = 本事件 / loop_suspected */
    LoopDetected = "loop_detected",
    /** 规则命中后 jev 复核认为不是循环，未弹窗。不另报 loop_suspected */
    LoopJevDismissed = "loop_jev_dismissed",
    /** 文件接收拒绝事件 */
    FileReceivingRejection = "craft_file_op",
    /** 代码补全事件 */
    CompletionTrigger = "completion_trigger",
    CompletionResponse = "completion_response",
    CompletionAction = "completion_action",
    CompletionPostAccept = "completion_post_accept",
    CompletionModelFileOperation = "file_op",
    CommitGenerate = "commit_generate",
    CommitGenerateCancel = "commit_generate_cancel",
    /** 代码编辑事件 */
    CodeEdit = "code_edit",
    /** 文档变更事件 */
    DocumentChange = "document_change",
    /**
     * AI 代码变更审计事件（reportScope=change / detailType=codeDiff）。
     * AI 代码真正写入文件成功后立即上报，承载对外协议 v1.0 的 codeDiff 行。
     * 仅在客户开启 ProductFeature.CodeAdoptionRate 且部署层支持时上报。
     */
    CodeChangeEvent = "code_change_event",
    /**
     * 本地 git commit 观察事件，触发后端归因聚合（reportScope=commit / detailType=lineStats）。
     * 端侧仅采集 commit hash + commit diff 的新增/删除行原材料；
     * lineStats 协议对象由后端聚合器组装并写入 ClickHouse。
     */
    CommitObserved = "commit_observed",
    ActivityNotify = "activity_notify",
    McpToolCall = "mcp_tool_call",
    McpGetPrompt = "mcp_get_prompt",
    McpServerAction = "mcp_action",
    McpSettingsChange = "mcp_settings_change",
    McpSelectPrompt = "mcp_select_prompt",
    /** 插件市场操作（添加/删除/更新市场） */
    PluginMarketplaceAction = "plugin_marketplace_action",
    /** 插件市场页面曝光 */
    PluginMarketplacePageShow = "plugin_marketplace_page_show",
    /** 插件操作（安装/卸载/启用/禁用） */
    PluginAction = "plugin_action",
    /** 插件能力调用 */
    PluginCapabilityCall = "plugin_capability_call",
    /** compose 插件就绪门控结果（首轮 system prompt 是否降级） */
    PluginComposeGate = "plugin_compose_gate",
    RulesCreate = "rules_create",
    CheckPointCreate = "checkpoint_create",
    CheckPointRestore = "checkpoint_restore",
    CheckPointRevert = "checkpoint_revert",
    SkillCreate = "skill_create",
    SkillInfo = "skill_info",
    /** Skill 操作（安装/卸载/启用/禁用） */
    SkillAction = "skill_action",
    IdeLifecycle = "ide_lifecycle",
    IdeComponentClick = "ide_component_click",
    IdeComponentAddChat = "ide_component_add_chat",
    IdeComponentSend = "ide_component_send",
    IdeFigmaSend = "ide_figma_send",
    IdePictureClick = "ide_picture_click",
    IdePictureUpload = "ide_picture_upload",
    IdeIntergrationClick = "ide_intergration_click",
    IdeIntergrationAuthClick = "ide_intergration_auth_click",
    IdeIntergrationAuthResult = "ide_intergration_auth_result",
    IdeIntegrationCompletion = "ide_integration_completion",
    IdeSandboxCreateLink = "ide_sandbox_create_link",
    IdeCommandCreate = "ide_command_create",
    WebElementShow = "web_element_show",
    WebElementClick = "web_element_click",
    IdeBrowserPreviewModify = "ide_browser_preview_modify",
    IdeBrowserSizeChange = "ide_browser_size_change",
    IdePlanAction = "ide_plan_action",
    /** 任务管理：点击 "New Task" 按钮 */
    AgentNewTaskButtonClicked = "agent_new_task_button_clicked",
    /** 任务管理：点击分组的 "+" 新建按钮（LOCAL 模式） */
    AgentGroupNewTaskButtonClicked = "agent_group_new_task_button_clicked",
    /** 任务管理：点击归档按钮 */
    AgentTaskArchiveClicked = "agent_task_archive_clicked",
    /** 任务管理：点击删除按钮 */
    AgentTaskDeleteClicked = "agent_task_delete_clicked",
    /** 任务管理：确认归档任务 */
    AgentTaskArchived = "agent_task_archived",
    /** 任务管理：删除任务 */
    AgentTaskDeleted = "agent_task_deleted",
    /** 任务管理：应用筛选条件 */
    AgentTaskFilterApplied = "agent_task_filter_applied",
    /** 任务对话：创建任务（发送第一条消息） */
    AgentTaskCreated = "agent_task_created",
    /** 任务执行终态：完成（状态机驱动，issue #46366） */
    AgentTaskCompleted = "agent_task_completed",
    /** 任务执行终态：失败/错误/终止（状态机驱动，issue #46366） */
    AgentTaskFailed = "agent_task_failed",
    /** 任务对话：切换任务模式（Coding/Working） */
    AgentTaskModeSwitched = "agent_task_mode_switched",
    /** 任务对话：点击模板卡片 */
    AgentTemplateClicked = "agent_template_clicked",
    /** 任务对话：发起连接器授权 */
    AgentConnectorAuthInitiated = "agent_connector_auth_initiated",
    /** 任务对话：发起上传文件 */
    AgentUploadFileClicked = "agent_upload_file_clicked",
    /** 任务对话：修改任务标题 */
    AgentTaskTitleEdited = "agent_task_title_edited",
    /** 任务对话：打开 Editor 编辑器（仅 LOCAL 模式） */
    AgentEditorOpened = "agent_editor_opened",
    /** 产物管理：点击右侧面板的 Artifact 菜单 */
    AgentArtifactTopMenuClicked = "agent_artifact_top_menu_clicked",
    /** 产物管理：点击 Artifact 下载按钮 */
    AgentArtifactDownloadClicked = "agent_artifact_download_clicked",
    /** 用户成功创建一条带模板的任务（发送第一条消息） */
    AgentTaskCreatedWithTemplate = "agent_task_created_with_template",
    /** 用户成功创建一条自动化任务 */
    AutomatedTaskCreateSuc = "automated_task_create_suc",
    /** 用户删除/取消一条自动化任务 */
    AutomatedTaskDelete = "automated_task_delete",
    /** 自动化任务实际执行 */
    AutomatedTaskExecute = "automated_task_execute",
    /** 定时任务实际发出 CBC prompt（含 requestId） */
    AutomatedTaskPromptSend = "automated_task_prompt_send",
    /** 定时任务执行终态结果 */
    AutomatedTaskExecuteResult = "automated_task_execute_result",
    /** 定时任务页面操作 */
    AutomatedTaskAction = "automated_task_action",
    /** 定时任务通知发送及点击 */
    TaskNotifySend = "task_notify_send",
    TaskNotifyClick = "task_notify_click",
    /** 连接器实际调用（Issue #33295） */
    ConnectorInvoke = "connector_invoke",
    PluginInvoke = "plugin_invoke",
    PluginInvokeResult = "plugin_invoke_result",
    /** 连接器包按需下载结果（daemon 侧，每次真实下载尝试一条） */
    ConnectorOnDemandInstall = "connector_on_demand_install",
    /** 连接器票据过期 / 凭据失效（daemon 侧，含云端托管与 MCP 原生 OAuth） */
    ConnectorTokenExpired = "connector_token_expired",
    /** 连接器授权结果。资料库路径由 daemon 在 startOAuth 标记被 syncCredential 消费时补报。 */
    ConnectorAuthResult = "connector_auth_result",
    /** 侧边栏功能列表入口点击 */
    FeatureListClick = "feature_list_click",
    /** 侧边栏任务列表任务管理操作点击（#136304 / #217910） */
    SidebarTaskManagerClick = "sidebar_task_manager_click",
    /** 企微授权弹窗展示 */
    WecomAuthShow = "wecom_auth_show",
    /** 企微授权弹窗点击 */
    WecomAuthClick = "wecom_auth_click",
    /** 对话消息流产物卡片菜单点击（#207393，三点与右键共用） */
    ArtifactCardMenuClick = "artifact_card_menu_click",
    /** 内置浏览器网址栏发起搜索（#231350） */
    BrowserSearch = "wb_browser_search",
    /** 内置浏览器搜索结果页加载结束（#231350） */
    BrowserSearchResult = "wb_browser_search_result",
    /** Claw 通道配置操作（添加/修改/删除/启用/禁用） */
    ClawConfigAction = "claw_config_action",
    /** Claw 通道连接生命周期（连接/断开/重连/失败） */
    ClawChannelConnection = "claw_channel_connection",
    /** Claw 消息上行（来自 IM 平台的消息接收与处理） */
    ClawMessageUpstream = "claw_message_upstream",
    /** Claw 消息下行（Agent 回复的投递状态） */
    ClawMessageDownstream = "claw_message_downstream",
    /** Claw 锁屏唤醒检测（系统从休眠/锁屏恢复） */
    ClawLockScreenResumeDetected = "claw_lockscreen_resume_detected",
    /** Claw 唤醒后批量重连完成 */
    ClawLockScreenResumeReconnectDone = "claw_lockscreen_resume_reconnect_done",
    /** Claw 唤醒后首条入站消息 */
    ClawLockScreenFirstInboundAfterWake = "claw_lockscreen_first_inbound_after_wake",
    /** Claw 传输方式分布快照 */
    ClawLockScreenTransportDistribution = "claw_lockscreen_transport_distribution",
    /** Desktop 自动更新关键节点（含 mac bundle id 迁移漏斗） */
    AppUpdate = "app_update",
    /** 自定义模型调用埋点（走 /llm/data/report，仅自定义模型上报） */
    CustomModelUsage = "custom_model_usage"
}
export interface EventPayloadMapping {
    [Events.UserAuthAction]: UserAuthActionTelemetry;
    [Events.PluginStatus]: PluginStatusTelemetry;
    [Events.CompletionTrigger]: CompletionTriggerTelemetry;
    [Events.CompletionResponse]: CompletionResponseTelemetry;
    [Events.CompletionAction]: CompletionActionTelemetry;
    [Events.CompletionPostAccept]: CompletionPostAcceptTelemetry;
    [Events.CompletionModelFileOperation]: CompletionModelFileOperationTelemetry;
    [Events.CommitGenerate]: CommitGenerateTelemetry;
    [Events.CommitGenerateCancel]: CommitGenerateCancelTelemetry;
    [Events.CodeEdit]: CodeEditTelemetry;
    [Events.DocumentChange]: DocumentChangeTelemetry;
    [Events.CodeChangeEvent]: CodeChangeEventTelemetry;
    [Events.CommitObserved]: CommitObservedTelemetry;
    [Events.ChatClick]: ChatClickTelemetry;
    [Events.VoteLikeDislike]: ChatVoteTelemetry;
    [Events.PageExposure]: PageExposureTelemetry;
    [Events.PageClick]: PageClickTelemetry;
    [Events.PageLoad]: PageLoadTelemetry;
    [Events.FileReceivingRejection]: FileReceivingRejectionTelemetry;
    [Events.ChatRequestSend]: ChatRequestSendTelemetry;
    [Events.ChatRequestResponse]: ChatRequestResponseTelemetry;
    [Events.ChatPromptFrictionAnalysis]: ChatPromptFrictionAnalysisTelemetry;
    [Events.ChatMessageSend]: ChatMessageSendTelemetry;
    [Events.ChatMessageResponse]: ChatMessageResponseTelemetry;
    [Events.ChatMessageStatus]: ChatMessageStatusTelemetry;
    [Events.ChatToolAction]: ChatToolActionTelemetry;
    [Events.ChatWebSearchAction]: ChatWebSearchActionTelemetry;
    [Events.ChatFileAction]: ChatFileActionTelemetry;
    [Events.ChatUserAction]: ChatUserActionTelemetry;
    [Events.ChatMaxTokenReached]: ChatMaxTokenReachedTelemetry;
    [Events.UserTaskFailedCreditRefund]: UserTaskFailedCreditRefundTelemetry;
    [Events.LoopSuspected]: ToolCallLoopTelemetry;
    [Events.LoopContinue]: ToolCallLoopTelemetry;
    [Events.LoopAutoContinue]: ToolCallLoopTelemetry;
    [Events.LoopDetected]: ToolCallLoopTelemetry;
    [Events.LoopJevDismissed]: ToolCallLoopTelemetry;
    [Events.ActivityNotify]: ActivityNotifyTelemetry;
    [Events.CraftRequestEvent]: CraftRequest;
    [Events.CraftButtonClick]: CheckPointRequest;
    [Events.CheckPointCreate]: CheckPointCreateTelemetry;
    [Events.CheckPointRestore]: CheckPointRestoreTelemetry;
    [Events.CheckPointRevert]: CheckPointRevertTelemetry;
    [Events.McpToolCall]: McpToolCallTelemetry;
    [Events.McpGetPrompt]: McpGetPromptTelemetry;
    [Events.McpSelectPrompt]: McpSelectPromptTelemetry;
    [Events.McpServerAction]: McpServerActionTelemetry;
    [Events.McpSettingsChange]: McpSettingsChangeTelemetry;
    [Events.PluginMarketplaceAction]: PluginMarketplaceActionTelemetry;
    [Events.PluginMarketplacePageShow]: PluginMarketplacePageShowTelemetry;
    [Events.PluginAction]: PluginActionTelemetry;
    [Events.PluginCapabilityCall]: PluginCapabilityCallTelemetry;
    [Events.PluginComposeGate]: PluginComposeGateTelemetry;
    [Events.RulesCreate]: RulesCreateTelemetry;
    [Events.IdeLifecycle]: IdeLifecycleTelemetry;
    [Events.IdeComponentClick]: IdeComponentTelemetry;
    [Events.IdeComponentAddChat]: IdeComponentTelemetry;
    [Events.IdeComponentSend]: IdeComponentSendTelemetry;
    [Events.IdePictureClick]: IdePictureClickTelemetry;
    [Events.IdePictureUpload]: IdePictureUploadTelemetry;
    [Events.IdeIntergrationClick]: IdeIntergrationClickTelemetry;
    [Events.IdeIntergrationAuthClick]: IdeIntergrationAuthTelemetry;
    [Events.IdeIntergrationAuthResult]: IdeIntergrationAuthResultTelemetry;
    [Events.IdeIntegrationCompletion]: IdeIntegrationCompletionTelemetry;
    [Events.IdeSandboxCreateLink]: IdeSandboxCreateLinkTelemetry;
    [Events.IdeCommandCreate]: IdeCommandCreateTelemetry;
    [Events.SkillCreate]: SkillCreateTelemetry;
    [Events.SkillInfo]: SkillInfoTelemetry;
    [Events.SkillAction]: SkillActionTelemetry;
    [Events.WebElementShow]: ElementShowTelemetry;
    [Events.WebElementClick]: ElementClickTelemetry;
    [Events.IdeBrowserPreviewModify]: IdeBrowserPreviewModifyTelemetry;
    [Events.IdeBrowserSizeChange]: IdeBrowserSizeChangeTelemetry;
    [Events.IdePlanAction]: IdePlanActionTelemetry;
    [Events.WorkspaceFileChange]: WorkspaceFileChangeTelemetry;
    [Events.AgentNewTaskButtonClicked]: AgentNewTaskButtonClickedTelemetry;
    [Events.AgentGroupNewTaskButtonClicked]: AgentGroupNewTaskButtonClickedTelemetry;
    [Events.AgentTaskArchiveClicked]: AgentTaskArchiveClickedTelemetry;
    [Events.AgentTaskDeleteClicked]: AgentTaskDeleteClickedTelemetry;
    [Events.AgentTaskArchived]: AgentTaskArchivedTelemetry;
    [Events.AgentTaskDeleted]: AgentTaskDeletedTelemetry;
    [Events.AgentTaskFilterApplied]: AgentTaskFilterAppliedTelemetry;
    [Events.AgentTaskCreated]: AgentTaskCreatedTelemetry;
    [Events.AgentTaskCompleted]: AgentTaskCompletedTelemetry;
    [Events.AgentTaskFailed]: AgentTaskFailedTelemetry;
    [Events.AgentTaskModeSwitched]: AgentTaskModeSwitchedTelemetry;
    [Events.AgentTemplateClicked]: AgentTemplateClickedTelemetry;
    [Events.AgentConnectorAuthInitiated]: AgentConnectorAuthInitiatedTelemetry;
    [Events.AgentUploadFileClicked]: AgentUploadFileClickedTelemetry;
    [Events.AgentTaskTitleEdited]: AgentTaskTitleEditedTelemetry;
    [Events.AgentEditorOpened]: AgentEditorOpenedTelemetry;
    [Events.AgentArtifactTopMenuClicked]: AgentArtifactTopMenuClickedTelemetry;
    [Events.AgentArtifactDownloadClicked]: AgentArtifactDownloadClickedTelemetry;
    [Events.AgentTaskCreatedWithTemplate]: AgentTaskCreatedWithTemplateTelemetry;
    [Events.AutomatedTaskCreateSuc]: AutomatedTaskCreateSucTelemetry;
    [Events.AutomatedTaskDelete]: AutomatedTaskDeleteTelemetry;
    [Events.AutomatedTaskExecute]: AutomatedTaskExecuteTelemetry;
    [Events.AutomatedTaskPromptSend]: AutomatedTaskPromptSendTelemetry;
    [Events.AutomatedTaskExecuteResult]: AutomatedTaskExecuteResultTelemetry;
    [Events.AutomatedTaskAction]: AutomatedTaskActionTelemetry;
    [Events.TaskNotifySend]: TaskNotifyTelemetry;
    [Events.TaskNotifyClick]: TaskNotifyTelemetry;
    [Events.ConnectorInvoke]: ConnectorInvokeTelemetry;
    [Events.PluginInvoke]: PluginInvokeTelemetry;
    [Events.PluginInvokeResult]: PluginInvokeResultTelemetry;
    [Events.ConnectorOnDemandInstall]: ConnectorOnDemandInstallTelemetry;
    [Events.ConnectorTokenExpired]: ConnectorTokenExpiredTelemetry;
    [Events.ConnectorAuthResult]: ConnectorAuthResultTelemetry;
    [Events.FeatureListClick]: FeatureListClickTelemetry;
    [Events.SidebarTaskManagerClick]: SidebarTaskManagerClickTelemetry;
    [Events.WecomAuthShow]: WecomAuthShowTelemetry;
    [Events.WecomAuthClick]: WecomAuthClickTelemetry;
    [Events.ArtifactCardMenuClick]: ArtifactCardMenuClickTelemetry;
    [Events.BrowserSearch]: WbBrowserSearchTelemetry;
    [Events.BrowserSearchResult]: WbBrowserSearchResultTelemetry;
    [Events.ClawConfigAction]: ClawConfigActionTelemetry;
    [Events.ClawChannelConnection]: ClawChannelConnectionTelemetry;
    [Events.ClawMessageUpstream]: ClawMessageUpstreamTelemetry;
    [Events.ClawMessageDownstream]: ClawMessageDownstreamTelemetry;
    [Events.ClawLockScreenResumeDetected]: ClawLockScreenResumeDetectedTelemetry;
    [Events.ClawLockScreenResumeReconnectDone]: ClawLockScreenResumeReconnectDoneTelemetry;
    [Events.ClawLockScreenFirstInboundAfterWake]: ClawLockScreenFirstInboundAfterWakeTelemetry;
    [Events.ClawLockScreenTransportDistribution]: ClawLockScreenTransportDistributionTelemetry;
    [Events.AppUpdate]: AppUpdateTelemetry;
    [Events.CustomModelUsage]: CustomModelUsageTelemetry;
}
