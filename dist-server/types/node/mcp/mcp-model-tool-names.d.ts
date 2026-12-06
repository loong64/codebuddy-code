import type { AgentConfiguration } from '@openai/agents';
/**
 * The naming function the agents-core patch calls with the tools of one Agent's
 * MCP servers: `listedTools` as the server listed them, `tools` as toolFilter
 * kept them. It returns names for `tools`, per server.
 */
export type McpModelToolNames = (args: {
    runContext?: unknown;
    servers: ReadonlyArray<{
        tools: ReadonlyArray<{
            name: string;
        }>;
        listedTools?: ReadonlyArray<{
            name: string;
        }>;
    }>;
}) => Array<Array<string | undefined>>;
/** `Agent.mcpConfig` as extended by the agents-core patch. */
export type PatchedMcpConfig = AgentConfiguration['mcpConfig'] & {
    codebuddyModelToolNames?: McpModelToolNames;
};
/** Name apart the tools that fold together; the others keep the name agents-core gives them. */
export declare const assignMcpModelToolNames: McpModelToolNames;
/** `Agent.mcpConfig` for Agents that may list MCP servers. */
export declare function mcpModelToolNamesConfig(): PatchedMcpConfig;
