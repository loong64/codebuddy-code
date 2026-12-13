import { Logger } from '@celljs/core';
import type { Session } from '../../vendor/cbc-core/node/index.js';
import { AgentScopedMcpManager, McpManager, MCPServer } from './mcp-protocol';
import { McpResourceCatalogService, McpResourceDescription, McpResourceListing } from './mcp-resource-catalog-protocol';
/**
 * Default implementation backed by `McpManager.getConnectedServers()` merged
 * with the session's scoped servers (`AgentScopedMcpManager`).
 *
 * Mirrors the role of Claude Code's resource discovery layer: aggregate all
 * resources/resource-templates from connected MCP servers so the LLM can list
 * them via `ListMcpResources` and decide what to read. Template instantiation
 * (RFC 6570 placeholder substitution) is intentionally NOT done here — the
 * LLM substitutes `{param}` placeholders itself before passing the URI to
 * `ReadMcpResource`, which keeps this layer minimal and 100% MCP-spec compliant.
 */
export declare class McpResourceCatalogServiceImpl implements McpResourceCatalogService {
    protected readonly mcpManager: McpManager;
    protected readonly agentScopedMcpManager?: AgentScopedMcpManager;
    protected readonly logger: Logger;
    /**
     * Last successful listing per server instance; see RESOURCE_CACHE_TTL_MS.
     *
     * Keyed by WeakMap<MCPServer, ...>, not name or strong Map:
     * 1. Two sessions can each mount their own server under the same name
     *    (e.g. `ardot` with different credentials) without sharing cache entries.
     * 2. Once a server disconnects / a session ends, the instance can be GC'd
     *    immediately instead of being retained in memory until TTL pruning.
     */
    private readonly listingCache;
    /** Last capability answer logged at info; repeats of the same answer go to debug. */
    private lastCapabilitySummary?;
    getVisibleServers(session?: Session): Promise<MCPServer[]>;
    hasResourceCapableServer(session?: Session): Promise<boolean>;
    listResources(session?: Session): Promise<McpResourceDescription[]>;
    listResourcesDetailed(session?: Session): Promise<McpResourceListing>;
    /**
     * Per-server listing with a short success cache and a failure fallback.
     *
     * Never rejects: aggregation must survive one bad server.
     */
    private loadServerListing;
    private safeListResources;
    private safeListResourceTemplates;
}
