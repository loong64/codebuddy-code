import type { Agent, FunctionTool, MCPToolFilterCallable, RunContext, Tool } from '@openai/agents';
import type { McpTool } from './mcp-protocol';
export declare function withMcpToolDiscovery(serverName: string, filter: MCPToolFilterCallable): MCPToolFilterCallable;
export declare function applyMcpToolPolicy(tool: FunctionTool<any, any>, descriptor: McpTool, hostConnectionId: string): void;
export declare function readMcpToolsWithPolicy(agent: Agent, reader: Agent['getAllTools'], context: RunContext): Promise<Tool[]>;
export declare function assertMcpToolUnchanged(checked: Tool, latest: Tool): void;
export declare function assertMcpApprovedRecipient(checked: Tool, latest: Tool, context: RunContext, callId?: string): void;
