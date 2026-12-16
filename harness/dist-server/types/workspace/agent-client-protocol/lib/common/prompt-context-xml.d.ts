/**
 * 中和文本中 `</system-reminder>` 字面量（`<` → `&lt;`），保证注入块边界唯一。
 * 转义后模型仍可正常阅读理解，语义无损。
 */
export declare function neutralizeReminderBoundaryTags(text: string): string;
export declare const USER_CONTEXT_ROLE = "user-context";
/**
 * 一次性附加数据层的 data-role。
 *
 * 与 USER_CONTEXT_ROLE（常态化，压缩时整块保留）区分：additional-data 承载本轮
 * 触发的一次性内容（reference-suggestions / tdrive_attachments / current_time 等），
 * 压缩链路可整体剥离/摘要。参见 Teams 上下文策略 §1 / §9。
 */
export declare const ADDITIONAL_DATA_ROLE = "additional-data";
/**
 * 会话内动态上下文的 data-role（第三层 hidden context）。
 *
 * 与 USER_CONTEXT_ROLE（常态化，压缩整块保留）、ADDITIONAL_DATA_ROLE（一次性，压缩剥离）
 * 区分：current-context 承载会话内动态状态的完整快照。压缩侧原样保留历史中最后一整块，
 * 不合并此前块中的标签；宿主需要续聊保留哪些状态，就应将它们放入最新块。
 */
export declare const CURRENT_CONTEXT_ROLE = "current-context";
/**
 * 本地 Mods 专家上下文的容器标签。
 *
 * 固定无属性外层包住 expert_selection + current-expert，作为 current-context 快照
 * 内的专家子块；不改变其他宿主的上下文恢复规则。
 */
export declare const EXPERT_CONTEXT_TAG = "expert_context";
/**
 * `<connector-status>` 清空 tombstone 文案（复用前端 build-connector-status 的
 * CONNECTOR_STATUS_CLEARED_XML，保持三条链路清空语义一致）。
 *
 * 当全部连接器断开时，生产侧不下发「无标签」而是下发本 tombstone——它本身就是一个
 * 完整的 `<connector-status>` 块，签名与「连接列表」不同，能被统一 diff 识别为变化，
 * 新快照整体替换旧快照，避免模型继续调用不可用工具。
 */
export declare const CONNECTOR_STATUS_CLEARED_XML: string;
/**
 * Teams 项目会话专属块的容器标签（doc2 演进版）。
 *
 * user-context / additional-data 两层里，Teams 项目专属子块（tdrive-root /
 * project-instructions / work-summary / tdrive_attachments 等）统一收进该容器，
 * 与通用块（connector-status / reference-suggestions 等）区分。
 */
export declare const TEAM_PROJECT_CONTEXT_TAG = "team-project-context";
/**
 * 把若干 Teams 专属子块 XML 片段包进 `<team-project-context>` 容器。
 * 入参可为字符串数组或单个字符串；全部为空时返回空串（不产出空容器）。
 */
export declare function wrapTeamProjectContext(inner: string | Array<string | undefined>): string;
/**
 * `<team-project-context>` 顶部的项目身份声明（Teams 上下文策略 §3 §3.2）。
 * 出现即代表"接下来全是项目场景规则"，为模型建立语义边界。
 */
export declare const TEAM_PROJECT_CONTEXT_IDENTITY: string;
/**
 * `<project-tool-routing>` 完整固定文本（Teams 上下文策略 §3.2）。
 *
 * 由项目 SP `<tool_use>` 段末尾下沉而来 —— 让项目 SP 与默认 SP 保持一致，同一份
 * 路由指引通过 user-context 下发到云/本地两轨（哪怕本地任务没有项目版 SP 也能拿到）。
 */
export declare function formatProjectToolRoutingXml(sharedFilesRule: string): string;
export declare const PROJECT_TOOL_ROUTING_XML: string;
/**
 * 生成 `<project-file-rules>` 完整块（Teams 上下文策略 §3.3）。
 *
 * 结构：两文件系统说明 → `<tdrive-root />`（内嵌） → MANDATORY WORKFLOW。
 * 由项目 SP `<file_handling_rules>` 第 5 条 + 沙箱说明段下沉而来。
 *
 * @param tdriveRootXml 完整的 `<tdrive-root id dir_name scope="project" />` 单行 XML；
 *                     缺省时也仍产出 file-rules（头部说明 + workflow），但不含根目录锚点。
 */
export declare function formatProjectFileRulesXml(tdriveRootXml?: string): string;
export declare function escapeXmlAttribute(value: string): string;
/** XML 文本内容转义（不转 `"`，它只在属性值里有意义）。 */
export declare function escapeXmlText(value: string): string;
export declare function wrapXmlTextCdata(text: string): string;
export declare function wrapXmlTextElement(tag: string, text: string, attrs?: Record<string, string | undefined>): string;
export declare function wrapHiddenContextXml(xml: string, role?: string): string;
/**
 * 剥离 `<system-reminder>` 块。
 *
 * 已知边界：修复前已写入的历史脏数据（正文含未转义的裸闭合标签）会被提前截断——
 * 纯文本解析无法区分"正文字面量闭合"与"真块尾闭合"（信息论歧义），由注入侧根治。
 */
export declare function stripSystemReminderXml(text: string): string;
export declare function wrapUserQueryXml(text: string): string;
export declare function stripUserQueryXml(text: string): string;
export declare function stripPromptContextXml(text: string): string;
/** `<project-instructions>` 导语（Teams 上下文策略 §8）。 */
export declare const PROJECT_INSTRUCTIONS_HEADER: string;
/**
 * 项目指令变更时的 revoke 覆盖提示（Teams 上下文策略 §8 Plan B）。
 *
 * 顺序约束（**不要调整**）：revoke 必须排在导语**之前**，让模型先「撤销上轮指令」
 * 再「接受新指令」。倒序会产生「撤销把新指令也一起清空」的语义歧义。
 */
export declare const PROJECT_INSTRUCTIONS_REVOKE_NOTICE: string;
/**
 * 拼 `<project-instructions>`（空正文返回空串，不产出空壳）。
 *
 * 空指令不回退成「项目名称：{Name}」—— 项目身份由 TEAM_PROJECT_CONTEXT_IDENTITY 承担。
 */
export declare function formatProjectInstructionsXml(instructions: string | undefined, opts?: {
    isUpdate?: boolean;
}): string;
/** `<work-summary>` 导语（Teams 上下文策略 §11.1，Handoff 触发才有）。 */
export declare const WORK_SUMMARY_HEADER: string;
/** 拼 `<work-summary>`（空数组返回空串）。 */
export declare function formatWorkSummaryXml(parts: string[]): string;
/** `<todo-reference>` 导语（Teams 上下文策略 §11.1）。 */
export declare const TODO_REFERENCE_HEADER: string;
/**
 * `<todo-reference>` 的一条 todo 引用。
 *
 * 正文 / 描述 / 状态一律不进 XML —— 模型按 id 调 `todo_show` 拉全量（§11.1），
 * 所以这里只保留最小可寻址集：id + 展示锚点 title + 可选 suggestions。
 */
export interface TodoReferenceXmlEntry {
    todoId: string;
    title: string;
    /** 前任分派者给接手人的建议，仅 Handoff / dispatch 场景才有。 */
    suggestions?: string;
}
/** 拼 `<todo-reference>`（空数组返回空串）。 */
export declare function formatTodoReferenceXml(entries: TodoReferenceXmlEntry[]): string;
/** `<message-reference>` 导语（Teams 上下文策略 §12.1）。 */
export declare const MESSAGE_REFERENCE_HEADER: string;
/** `<message-reference>` 的一条留言引用。 */
export interface MessageReferenceXmlEntry {
    messageId: string;
    /** 引用的是某条回复时才有；有值时它才是 `project_message_show` 的入参。 */
    replyId?: string;
    author?: string;
    snippet?: string;
}
/**
 * 拼 `<message-reference>`（空输入返回空串）。
 *
 * 按 (messageId, replyId) 组合去重并保持首次出现顺序 —— 同一 thread 的顶层引用与
 * 回复引用要各出一行（与 chip 数一致），只有纯重复的 chip 才合并。
 */
export declare function formatMessageReferenceXml(entries: MessageReferenceXmlEntry[]): string;
/**
 * `<tdrive_attachments>` 导语（Teams 上下文策略 §4.2）。
 *
 * **无反引号**是权威形态（策略文档、msgresolve v1/v2、云端前端一致）。daemon 侧曾有一版
 * 给 `netdrive://` / `id` / `netdrive__tdrive` 加反引号的副本，已在本次收敛中并入本常量。
 */
export declare const TDRIVE_ATTACHMENTS_HEADER: string;
/** `<tdrive_attachments>` 的一条网盘资源。 */
export interface TdriveAttachmentXmlEntry {
    /** `netdrive__tdrive` MCP 的查找 key。 */
    id: string;
    title: string;
    /** `file` | `folder`；缺省按 `file` 处理（当前数据源均无目录语义）。 */
    itemType?: string;
}
/** 拼 `<tdrive_attachments>`（空数组返回空串）。 */
export declare function formatTdriveAttachmentsXml(entries: TdriveAttachmentXmlEntry[]): string;
