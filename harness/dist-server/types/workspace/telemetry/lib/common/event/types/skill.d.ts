export interface SkillCreateTelemetry {
    source: string;
    /** skill 名称（历史字段，含义保持为 skillName，向后兼容） */
    id: string;
    /** 稳定 skillId（来源端能拿到时上报，作为后端关联的优先标识） */
    skillId?: string;
    /** skill 版本（来自 meta.version，缺失时留空） */
    skillVersion?: string;
}
export interface SkillInfoTelemetry {
    id: string;
    /** 稳定 skillId（来源端能拿到时上报，作为后端关联的优先标识；本地手写 skill 无 meta 时留空） */
    skillId?: string;
    /** skill 版本（agent-cli 从 meta JSON 的 version 字段解析；本地手写 skill 无 meta 时留空） */
    skillVersion?: string;
    toolStatus: string;
    fileCount: number;
    source: string;
    /** 会话 ID */
    conversationId?: string;
    /** 用户请求 ID */
    requestId?: string;
    /** 模型调用 ID */
    messageId?: string;
    /** 模型 ID */
    requestModelId?: string;
    /** 模型名称 */
    requestModelName?: string;
    /**
     * 跟踪 ID：与同一次请求的其他事件（`chat_request_send` /
     * `chat_message_response` / `chat_tool_action` 等）共享同一个值，便于
     * 后端把一次 skill 工具调用与所属请求串起来。
     */
    traceId?: string;
}
/**
 * Skill 操作事件 (skill_action)
 * 用户安装/卸载/启用/禁用 skill 时上报
 */
export interface SkillActionTelemetry {
    /** skill 名称（历史字段，含义保持为 skillName，向后兼容） */
    id: string;
    /** 稳定 skillId（来源端能拿到时上报，例如 builtin/skillhub/knot/enterprise；本地/URL 安装等无稳定 ID 的场景留空） */
    skillId?: string;
    /** skill 版本（来自 meta.version，缺失时留空） */
    skillVersion?: string;
    /** 用户操作 */
    action: 'install' | 'uninstall' | 'enable' | 'disable';
    /** skill 来源 */
    source: 'userSettings' | 'localSettings' | 'builtin' | 'plugin' | 'marketplace' | 'wecom' | 'connector';
}
