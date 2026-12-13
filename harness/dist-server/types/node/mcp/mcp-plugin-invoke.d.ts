import type { PluginExecutionContext } from '../telemetry/plugin-extension-execution';
import { type McpInvocationSource } from './mcp-plugin-config';
type McpOutcome = {
    isError?: boolean;
} | {
    error: unknown;
};
/** One upper-level call, including any reconnect and retry performed by its transport. */
export declare function beginPluginMcpInvocation(source: McpInvocationSource, invocation: PluginExecutionContext & {
    type: 'mcp_tool' | 'mcp_prompt';
    action: string;
}, signal?: AbortSignal): ((outcome: McpOutcome) => void) | undefined;
export {};
