import { AgentScopedMcpManager, McpSubagentToolManager, type McpToolAllowOptions } from './mcp-protocol';
export declare class McpSubagentToolManagerImpl implements McpSubagentToolManager {
    protected readonly agentScopedMcpManager: AgentScopedMcpManager;
    private readonly inheritance;
    private readonly processTools;
    private readonly queryTools;
    private readonly productSessionTools;
    private readonly sessionUnregistered;
    private getOrCreate;
    private hasSessionAgentScope;
    private resolveScope;
    private lookupTools;
    register(agentName: string, mcpTools: string[], options?: {
        inheritMcp: boolean;
    }): void;
    getTools(agentName: string): string[] | undefined;
    isToolAllowed(agentName: string, toolName: string, options?: McpToolAllowOptions): boolean;
    isServerAllowed(agentName: string, serverName: string, options?: McpToolAllowOptions): boolean;
    unregister(agentName: string): void;
    clear(): void;
}
