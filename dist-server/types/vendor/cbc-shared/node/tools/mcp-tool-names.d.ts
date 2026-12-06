/** Turn one MCP name component into the tool-name segment the model sees: ASCII letters, digits and `_`. */
export declare function mcpNameSegment(value: string): string;
/** Registered plugin server keys retain the manifest and declaration names. */
export declare function pluginMcpServerKey(plugin: string, server: string): string;
/** The first separator belongs to the plugin; subsequent separators belong to the server. */
export declare function parsePluginMcpServerKey(key: string): {
    plugin: string;
    server: string;
} | undefined;
/** Identify a registered plugin server, including declarations with punctuation. */
export declare function isPluginMcpServerKey(key: string): boolean;
/** Plugin names are escaped at registration; other MCP owners retain their naming policy. */
export declare function buildMcpToolName(serverKey: string, rawTool: string): string;
/** Names accepted by the MCP call API, without changing the raw wire name. */
export declare function mcpCallToolNames(serverKey: string, tool: string): string[];
/** Prefer one connected match; ambiguous connected segments must never route a call. */
export declare function resolveMcpServerBySegment<T extends {
    name: string;
    status?: string;
}>(segment: string, servers: Iterable<T>): {
    server: T | undefined;
    ambiguous: boolean;
};
/** A tool's registered name and the raw parts it is built from. */
export interface McpToolNameParts {
    /** Registered name: the identity permission rules, hooks and routing use. */
    identity: string;
    /** Raw server or connector name of an `mcp__<namespace>__<tool>` identity; absent for a bare name. */
    namespace?: string;
    /** Raw tool part of the identity. */
    tool: string;
}
/**
 * Model-facing names for MCP tools whose names collide once folded by
 * mcpNameSegment, the conversion agents-core applies (#195297). Distinct raw
 * names such as `企业微信会议` and `企业微信日程` fold to one function name,
 * and the SDK then rejects every run as having duplicate tools.
 *
 * Same idea as agent-rs (agent-rs/mcp/src/tools.rs), over the tools one Agent
 * lists for a model call: a namespace that folds onto a different raw
 * namespace gets `_<sha1(raw namespace)>`; tools still sharing a name within
 * one namespace get `_<sha1(namespace, tool)>` on the tool part (12 hex
 * digits each). The seeds and the 64-character limit, the agents-core bound,
 * are this runtime's own: the Rust agent hashes a wider identity over a 128
 * byte limit, so a collision need not produce the same name in both runtimes,
 * which read separate sessions. Renamed names are checked for uniqueness.
 * Suffixes depend only on raw names, never on listing or connection order.
 *
 * Returns only the renamed tools, keyed by identity; every other tool keeps
 * the folded name. Identities themselves never change.
 */
export declare function disambiguateMcpModelToolNames(tools: readonly McpToolNameParts[]): Map<string, string>;
//# sourceMappingURL=mcp-tool-names.d.ts.map