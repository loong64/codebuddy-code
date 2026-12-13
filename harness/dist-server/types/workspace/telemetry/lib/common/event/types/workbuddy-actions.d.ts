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
/**
 * 企微授权弹窗来源。
 *
 * - `daemon`:    Desktop daemon 监听 `WECOM_OAUTH_CHANGED` 事件驱动（`WecomOAuthModalHost`）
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
