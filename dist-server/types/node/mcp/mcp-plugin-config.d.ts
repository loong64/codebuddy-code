import type { RegisteredPluginMcp } from '@genie/agent-client-protocol';
import type { Session } from '../../vendor/cbc-core/node/index.js';
import { type McpConfig, McpScope } from './mcp-protocol';
export declare function rememberSessionPluginMcpSources(session: Session, plugins: object, host: object | undefined): void;
export interface McpInvocationSource {
    serverName: string;
    config: McpConfig;
    scope(): McpScope | undefined;
    sessionScoped?: boolean;
}
export declare function pluginMcpOwner(source: McpInvocationSource, session?: Session): RegisteredPluginMcp | undefined;
