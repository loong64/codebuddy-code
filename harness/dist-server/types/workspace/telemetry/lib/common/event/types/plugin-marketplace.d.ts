/**
 * 插件市场事件上报类型定义
 */
/**
 * 插件市场操作事件 (plugin_marketplace_action)
 * 用户对插件市场的操作（添加/删除/更新市场）
 */
export interface PluginMarketplaceActionTelemetry {
    /** 市场名称 */
    name: string;
    /** 市场来源（GitHub URL 或本地路径） */
    source: string;
    /** 市场类型 */
    type: 'github' | 'local';
    /** 用户操作 */
    action: 'add' | 'remove' | 'refresh';
    /** 操作是否成功 */
    actionSuccessful: boolean;
    /** 错误代码（操作失败时） */
    errorCode?: string;
    /** 错误信息（操作失败时） */
    errorMessage?: string;
    /** 是否是内置市场 */
    isBuiltIn: boolean;
}
/**
 * 插件市场页面曝光事件 (plugin_marketplace_page_show)
 */
export interface PluginMarketplacePageShowTelemetry {
    /** 页面类型 */
    page: 'plugin_marketplace';
    /** 当前选中的市场名称 */
    name?: string;
    /** 可用市场总数 */
    count: number;
    /** 已安装插件总数 */
    total: number;
}
/**
 * 插件操作事件 (plugin_action)
 * 用户对插件的操作（安装/卸载/启用/禁用）
 */
export interface PluginActionTelemetry {
    /** 插件名称 */
    name: string;
    /** 插件版本 */
    version?: string;
    /** 插件所属市场名称 */
    pName: string;
    /** 用户操作 */
    action: 'install' | 'uninstall' | 'enable' | 'disable' | 'update';
    /** 安装作用域 */
    scope: 'user' | 'project' | 'project-local';
    /** 是否是内置插件 */
    isBuiltIn: boolean;
    /** 插件是否包含 agents 能力 */
    hasAgents: boolean;
    /** 插件是否包含 commands 能力 */
    hasCommands: boolean;
    /** 插件是否包含 skills 能力 */
    hasSkills: boolean;
    /** 插件是否包含 mcpServers 能力 */
    hasMcpServers: boolean;
    /** 插件是否包含 hooks 能力 */
    hasHooks: boolean;
    /** 插件是否包含 rules 能力 */
    hasRules: boolean;
}
/**
 * compose 插件就绪门控事件 (plugin_compose_gate)
 *
 * Agent CLI 的 system prompt 由 workbuddy-builtin 下的 compose 插件拼装。
 * 冷缓存首启时这些插件可能还没装好，门控会有界等待；超时则放行并降级为
 * 未 compose 的默认人设。用本事件区分「就绪」与「降级」。
 */
export interface PluginComposeGateTelemetry {
    /** 门控类型：compose=拼装 system prompt 的插件；hook=可能贡献 hook 的已启用插件 */
    gate?: 'compose' | 'hook';
    /** ready=插件已就绪；degraded=超时放行，本轮使用未 compose 的默认人设 / 跳过插件 hook */
    outcome: 'ready' | 'degraded';
    /** 门控实际阻塞时长（毫秒） */
    waitedMs: number;
    /** 期望就绪的 compose 插件数量 */
    expected: number;
    /** 放行时仍缺失的 compose 插件 id（name@marketplace），逗号分隔；ready 时为空 */
    missing: string;
}
/**
 * 插件能力调用事件 (plugin_capability_call)
 */
export interface PluginCapabilityCallTelemetry {
    /** WorkBuddy 平台插件 ID；不能用本地 name@marketplace 替代。 */
    elementId?: string;
    elementName?: string;
    skillId?: string;
    skillName?: string;
    skillSource?: 'ide_marketplace' | 'wb_embedded' | 'wb_marketplace';
    /** Older Skill reporters emitted an outcome on completion. Invocation-start reporters omit it. */
    isSuccessful?: boolean;
    /** 插件名称 */
    name: string;
    /** 插件版本 */
    version?: string;
    /** 插件所属市场名称 */
    pName: string;
    /** 能力类型 */
    type: 'agent' | 'command' | 'skill' | 'mcp_tool' | 'mcp_prompt' | 'hook' | 'rule';
    /** 能力名称（如 agent 名称、command 名称、tool 名称等） */
    action: string;
    /** 会话 ID（agent/skill 调用时） */
    conversationId?: string;
    /** 请求 ID（agent/skill 调用时） */
    requestId?: string;
}
