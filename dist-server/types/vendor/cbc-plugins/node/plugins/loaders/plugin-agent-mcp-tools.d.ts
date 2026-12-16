import type { Agent } from '@genie/product';
/**
 * Compatibility bridge for plugin-bundled agents (`agents/*.md`) when `cbc`
 * loads this plugin's own `mcpServers` under Claude Code's `plugin:<plugin>:<server>`
 * server key (non-strict execution).
 *
 * - Canonical Claude Code names (`mcp__plugin_<plugin>_<server>__*`) pass through unchanged.
 * - Bare references to THIS plugin's own declared servers in `tools` and `disallowedTools`
 *   are scoped to `mcp__plugin_<plugin>_<server>...` so allow and deny target the same
 *   plugin server without widening access to any external server.
 * - Never runs under `strictMcpConfig` (where plugin MCP servers are skipped and host-injected
 *   bare servers such as WorkBuddy Desktop's `sheetagent` keep bare tool names).
 * - Never rewrites hooks, skills, or commands (aligned with Claude Code & CodeBuddy docs:
 *   bare hook matchers do not fire for plugin-bundled servers).
 */
export declare function scopePluginAgentMcpTools(agents: Agent[], pluginName: string, serverNames: readonly string[]): Agent[];
//# sourceMappingURL=plugin-agent-mcp-tools.d.ts.map