import { ContextVariable } from '../context-variable-protocol.js';
export interface McpServerContextVariable extends ContextVariable {
    name: string;
    value: ConnectedMcpServer[];
}
export interface ConnectedMcpServer {
    serverName: string;
    tools?: ConnectedMcpServerTool[];
}
export interface ConnectedMcpServerTool {
    toolName?: string;
    toolDescription?: string;
    toolInputSchema?: {
        [param: string]: string;
    };
}
