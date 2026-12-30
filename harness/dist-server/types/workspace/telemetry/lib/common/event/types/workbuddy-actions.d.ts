/**
 * WorkBuddy 用户操作行为埋点事件类型定义
 *
 * Issue #136304 用户操作行为新增埋点
 * Issue #148070 频道企微功能新增埋点
 *
 * 上报路径：wb.metrics.report(eventCode, payload)
 */
/**
 * 侧边栏功能入口类型。
 *
 * #136304 基础枚举：
 *   personal_claw — 左侧一级栏个人助理
 *   claw        — 「更多」弹窗里的助理
 *   project     — 项目
 *   expert      — 专家（一级按钮及二级菜单）
 *   skill       — 技能
 *   connector   — 连接器
 *   automation  — 自动化
 *   knowledge   — 资料库
 *
 * #148070 企微频道扩展：
 *   channel     — IM 频道
 *   tdocs       — 腾讯文档
 *   ima         — IMA 智能助手
 *   lx          — 乐享
 *   inspiration — 灵感
 *   contact     — 通讯录
 *   my_files    — 我的文件
 *   genie       — Genie
 *   agent_mail  — Agent 邮箱
 *   plugin      — 插件市场入口（#149419）
 *   custom:<id> — 自定义 extension，id 为 extensionId
 */
export type FeatureListType = 'personal_claw' | 'claw' | 'project' | 'expert' | 'skill' | 'connector' | 'automation' | 'knowledge' | 'channel' | 'tdocs' | 'ima' | 'lx' | 'inspiration' | 'contact' | 'my_files' | 'genie' | 'agent_mail' | 'plugin' | 'custom_menu' | `custom:${string}`;
/** 侧边栏功能列表入口点击（#136304 #148070） */
export interface FeatureListClickTelemetry {
    /**
     * 被点击的功能入口类型。
     * 运营后台下发的自建菜单（custom 菜单）不上报本事件，继续走 buddyapp_menu_click。
     */
    type: FeatureListType;
}
/** 侧边栏任务管理操作类型（#136304 / #217910） */
export type SidebarTaskManagerClickAction = 'batch_edit' | 'batch_archive' | 'batch_delete' | 'rename_start' | 'rename_confirm' | 'rename_cancel' | 'delete_start' | 'delete_confirm' | 'delete_cancel' | 'pin' | 'unpin' | 'archive' | 'open_folder' | 'filter' | 'move_to_space';
/** 侧边栏任务列表任务管理操作点击（#136304 / #217910） */
export interface SidebarTaskManagerClickTelemetry {
    action: SidebarTaskManagerClickAction;
}
/**
 * 企微授权弹窗来源。
 *
 * - `daemon`:    daemon（Web 为页内协调器）发起的授权请求驱动（`WecomOAuthModalHost`）
 * - `connector`: 连接器 / deeplink 直接弹扫码窗（`WecomAuthModal`）
 */
export type WecomAuthSource = 'daemon' | 'connector';
/** 企微授权弹窗展示（#148070 #169738），无业务字段。 */
export type WecomAuthShowTelemetry = Record<string, never>;
/**
 * 企微授权弹窗点击 action。
 *
 * - `auth_start`:   点「获取企业微信授权」确认按钮（daemon 链路 confirm 步骤）
 * - `cancel`:       点「取消」或 ESC 关闭确认弹窗（daemon 链路 confirm 步骤）
 * - `close`:        点 ✕ 关闭扫码弹窗（两条链路）
 * - `auth_success`: 企微授权成功（iframe 回传 success）
 * - `auth_failed`:  企微授权失败（iframe 回传 failed / session_invalid）
 *
 * 注：`scan`（用户实际扫码）前端无法感知，暂不上报。
 */
export type WecomAuthClickAction = 'auth_start' | 'cancel' | 'close' | 'auth_success' | 'auth_failed';
/** 企微授权弹窗点击（#148070） */
export interface WecomAuthClickTelemetry {
    /** 操作类型 */
    action: WecomAuthClickAction;
    /** 弹窗来源 */
    source: WecomAuthSource;
    /** 失败原因（action=auth_failed 时传；session_invalid 或其他 reason 字符串） */
    reason?: string;
}
/**
 * 对话消息流产物卡片菜单行为（#207393）。
 *
 * 上传目标按去向细分；「上传到云端」父项只展开子菜单、不产生行为，故不在枚举内。
 * 「文件产物」与「图片/视频产物」卡片共用这一套枚举。
 */
export type ArtifactCardMenuAction = 'open_folder' | 'open_default_app' | 'add_conversation' | 'copy_path' | 'save_as' | 'download' | 'upload_cloud_library' | 'upload_cloud_wecom' | 'upload_cloud_lx' | 'upload_cloud_ima' | 'upload_cloud_iwiki' | 'upload_cloud_disk' | 'upload_cloud_netdrive' | 'upload_cloud_tdocs' | 'upload_cloud_project' | 'upload_cloud_other';
/**
 * 对话消息流产物卡片菜单点击（#207393）：三点菜单与右键菜单共用同一次上报。
 *
 * 作用域仅对话消息流内的卡片；右侧产物栏的 `agent_artifact_top_menu_clicked` 是另一套
 * 事件（含 mode 公参），不要混用。
 */
export interface ArtifactCardMenuClickTelemetry {
    /** 被点击的卡片行为 */
    action: ArtifactCardMenuAction;
    /** 产物唯一标识；产物系统以路径作为 id（MediaItem.id = uri） */
    artifactId: string;
    /** 卡片所在会话 ID */
    conversationId: string;
    /** 卡片所在对话轮次的 conversationRequestId，与 LLM 请求同源 */
    requestId: string;
    /** 产物类型：图片归一 image、视频归一 video，其余取文件后缀（小写，不含 other） */
    artifactType: string;
}
/**
 * 内置浏览器网址栏发起一次搜索（#231350），导航开始前上报。
 * 不上报搜索词原文、搜索历史内容与完整 URL。
 */
export interface WbBrowserSearchTelemetry {
    /** 搜索引擎：`yuanbao`（国内元宝新引擎）/ `sogou`（国内老引擎）/ `google`（海外） */
    engine: 'sogou' | 'yuanbao' | 'google';
    /** 本次搜索 URL 携带的渠道号 sourceid；未携带为空串 */
    channelId: string;
    /** 本次搜索 URL 是否携带 verifytoken：`1` 携带 / `0` 未携带（#231612） */
    verify: '1' | '0';
    /** 触发入口：网址栏回车 / 下拉「搜索网页」候选 / 搜索历史候选 */
    source: 'address_enter' | 'suggestion' | 'search_history';
    /** 发起时所在标签页：空白新标签页 / 已有页面地址栏改搜 */
    scene: 'new_tab' | 'current_page';
}
/** 由 `wb_browser_search` 发起的搜索结果页加载结束（#231350），每次搜索一条。 */
export interface WbBrowserSearchResultTelemetry {
    engine: 'sogou' | 'yuanbao' | 'google';
    /** 加载结果 */
    result: 'success' | 'fail';
    /** 从发起搜索到结果页加载结束的耗时，毫秒取整 */
    cost: number;
}
