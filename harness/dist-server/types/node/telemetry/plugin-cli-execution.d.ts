import type { RegisteredPluginCli } from '../../workspace/agent-client-protocol/lib/common/index.js';
import { type Session } from '../../vendor/cbc-core/node/index.js';
import { type ToolResult } from '../tools/tool-protocol';
type CliBinding = Omit<RegisteredPluginCli, 'executables'>;
type Bindings = ReadonlyMap<string, CliBinding | null>;
export declare function indexCliBindings(registered: readonly RegisteredPluginCli[], platform: NodeJS.Platform): Bindings;
/** A whole shell result can be attributed to a single direct executable only. */
export declare function matchPluginCliCommand(command: string, toolName: string | undefined, bindings: Bindings, platform?: NodeJS.Platform): CliBinding | undefined;
export declare function beginPluginCliTool(toolName: 'Bash' | 'PowerShell', input: {
    command: string;
}, context: {
    context: Session;
}, call: {
    callId?: string;
    id?: string;
} | undefined): ((completion: Promise<ToolResult>) => void) | undefined;
export {};
