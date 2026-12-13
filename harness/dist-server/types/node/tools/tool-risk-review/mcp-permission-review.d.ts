import type { Session } from '../../../vendor/cbc-core/node/index.js';
import type { RunContext } from '../../agent';
import type { McpTool } from '../../mcp/mcp-protocol';
import { type ToolPermissionResult } from '../tool-protocol';
import { type McpToolIdentity } from './protocol';
export declare function createMcpPermissionSubject(descriptor: McpTool, hostConnectionId: string): McpTool;
export declare function createMcpNeedsApproval(tool: McpTool, hostConnectionId: string, inputSchemaFingerprint: string, modelToolName?: string): (runContext: RunContext<Session>, input: unknown, callId?: string) => Promise<boolean>;
export declare function createMcpToolIdentity(hostConnectionId: string, exposedToolName: string, annotations?: Record<string, unknown>, address?: {
    serverName: string;
    toolName: string;
}): McpToolIdentity;
export declare function reviewMcpPermission(input: {
    tool: McpTool;
    hostConnectionId: string;
    inputSchemaFingerprint: string;
    runContext: RunContext<Session>;
    toolInput: unknown;
    toolCallId?: string;
    permissionFloor?: ToolPermissionResult;
    /** The name the SDK declared the tool under, when it differs from the folded registered name (#195297). */
    modelToolName?: string;
    signal?: AbortSignal;
}): Promise<boolean>;
