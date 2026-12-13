/**
 * WorkBuddy Tool-control catalog shipped with the product.
 *
 * This is intentionally static for phase one. Runtime-discovered Tools and
 * marketplace MCP Servers must not enter the policy surface implicitly.
 */
export declare const WORKBUDDY_PRODUCT_TOOL_NAMES: readonly ['WebFetch', 'WebSearch', 'ImageGen', 'VideoGen', 'ListMcpResources', 'ReadMcpResource', 'DelegateTool', 'WeChatReply', 'WeComReply'];
export declare const WORKBUDDY_REQUIRED_TOOL_NAMES: readonly ['Read', 'ViewImage', 'Write', 'Edit', 'MultiEdit', 'Glob', 'Grep', 'Bash', 'PowerShell', 'AskUserQuestion', 'TaskCreate', 'TaskGet', 'TaskUpdate', 'TaskList', 'TaskStop', 'TaskOutput', 'Skill', 'LSP', 'Agent', 'SendMessage', 'ToolSearch', 'DeferExecuteTool', 'EnterPlanMode', 'ExitPlanMode', 'present_files', 'screenshot_file_preview', 'widget_guidelines', 'show_widget', 'TeamCreate', 'TeamDelete', 'StructuredOutput'];
export declare const WORKBUDDY_BUNDLED_MCP_SERVERS: {
    readonly 'connector-proxy': readonly ['connect_cloud_service', 'connect_open_platform', 'workbuddy_sites_deploy', 'workbuddy_sites_unpublish', 'workbuddy_cloud_service', 'workbuddy_update_app_preview_entry', 'search_and_install_skills', 'skill_management', 'domain_search', 'automation_update', 'conversation_search', 'knowledge_search', 'workbuddy_app_set_conversation_title', 'pick_location', 'agent_mail_upload_attachment', 'agent_mail_download_attachment', 'search_plugins', 'suggest_plugin_install', 'list_installed_plugins', 'uninstall_plugin', 'reconnect_plugin'];
    readonly miora: readonly ['miora_write_canvas', 'miora_open_canvas', 'miora_text_to_image', 'miora_edit_image', 'miora_text_to_video', 'miora_frame_to_video', 'miora_reference_to_video', 'miora_query_task'];
    readonly sheetagent: readonly ['resolve_workbook', 'get_cell_ranges', 'set_cell_range', 'read_table', 'run_command', 'search_data', 'calculate_formula', 'fill_formula'];
    readonly weixinpay: readonly ['weixinpay_register', 'weixinpay_feedback', 'weixinpay_retry_pay', 'weixinpay_pay'];
    readonly netdrive: readonly [];
};
export declare function resolveWorkBuddyToolControlId(id: string): string;
export declare function isKnownWorkBuddyToolControlId(id: string): boolean;
export declare function isKnownWorkBuddyMcpServerControlId(id: string): boolean;
export declare function isKnownWorkBuddyMcpToolControlId(id: string): boolean;
export declare function resolveWorkBuddyMcpControlServerId(runtimeServerId: string): string;
