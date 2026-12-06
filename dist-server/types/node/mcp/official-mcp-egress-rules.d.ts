import { type McpConfig, McpScope } from './mcp-protocol';
/** Select only COS SecretIds returned to official Ardot; mediation still requires a session grant. */
export declare function selectArdotEgressCandidates(model: {
    config: McpConfig;
    scope?: McpScope;
} | undefined, payload: Readonly<Record<string, unknown>>, toolName: string): readonly string[];
