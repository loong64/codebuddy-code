export interface AgentTool {
    name: string;
    description: string;
    /**
     * Deferred loading flag (camelCase in config, converted to snake_case internally).
     * When true, the tool is not loaded by default and needs to be activated via ToolSearch.
     * Note: If the agent doesn't have ToolSearch configured, this setting is ignored.
     */
    deferLoading?: boolean;
}
