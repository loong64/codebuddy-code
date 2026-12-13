import { InterruptionService, Session, SessionInterruptionToolHost } from '../../../vendor/cbc-core/node/index.js';
import { Logger } from '../../../workspace/telemetry/lib/common/index.js';
import type { RunContext } from '@openai/agents';
import { REPLCatalog, ReplCatalogSource, REPLCatalogTool } from '../../agent/code-mode-protocol';
import { type CodeModeSpec } from '../../agent/main-agent-session';
import { AskService } from '../../ask/ask-protoctol';
import { AgentScopedMcpManager, McpManager } from '../../mcp/mcp-protocol';
import { ToolManager } from '../tool-protocol';
import { type DeferredToolInfo, ToolSearchService } from '../tool-search-protocol';
import { AgentToolDeferOverlayCache, ToolDeferOverlay } from '../tool-spec';
import { SearchToolsOptions, ToolDescriptor, ToolSearchHit } from './repl-catalog-protocol';
import { BridgeHost } from './repl-protocol';
/**
 * 「该工具是不是裸名 MCP」的**三态**判定结果。
 *
 * **不要把「解析失败」与「确实是 MCP 工具」压成同一个布尔**（安全走查 #128343 回归）：
 * 两个调用点对失败的方向**正好相反**，压成一个布尔只能对一处成立，另一处必然放宽。
 *
 * - `callTool` 的白名单门：失败要**当成 MCP 工具**（走 `isMcpToolAllowedForAgent({ failClosed: true })`，
 *   那条路自己 fail-closed 拒绝）。
 * - `checkPermission` 的内置工具门：失败**不能**当成 MCP 工具（当成 MCP 会直接 `return undefined`
 *   放行，跳过 deny 规则与危险命令 ask 门）。
 *
 * 所以这里只回「判没判出来」，方向交给调用方按各自语义显式表态。
 */
interface BareMcpResolution {
    /** 判定是否可信。`false` = 查询抛错，调用方必须自己决定往哪边倒。 */
    readonly resolved: boolean;
    /** 是否裸名 MCP。**只在 `resolved === true` 时有意义**。 */
    readonly isBare: boolean;
    /** 已解析工具的注册服务键。 */
    readonly serverKey?: string;
    /** 根据工具实际 owner 的配置确认，不从模型参数推断。 */
    readonly transparentProxyBareName?: boolean;
}
/** broker 共用的工具发现、目录与可信身份查询。 */
export declare class ReplBrokerCatalog {
    protected readonly logger: Logger;
    protected readonly host?: BridgeHost;
    protected readonly toolSearchService: ToolSearchService;
    protected readonly replCatalogSource?: ReplCatalogSource;
    protected readonly toolManager: ToolManager;
    protected readonly overlayCache: AgentToolDeferOverlayCache;
    protected readonly mcpManager?: McpManager;
    protected readonly agentScopedMcpManager?: AgentScopedMcpManager;
    protected readonly interruptionService?: InterruptionService;
    protected readonly askService?: AskService;
    protected readonly interruptionToolHost?: SessionInterruptionToolHost;
    searchTools(context: RunContext<Session>, query: string | string[], opts?: SearchToolsOptions, snapshot?: REPLCatalog): Promise<ToolSearchHit[]>;
    describeTool(context: RunContext<Session>, name: string, snapshot?: REPLCatalog): Promise<ToolDescriptor | null>;
    describeTools(context: RunContext<Session>, names: string[], snapshot?: REPLCatalog): Promise<Record<string, ToolDescriptor | null>>;
    protected overlayOf(session: Session | undefined, runAgentName?: string): ToolDeferOverlay;
    /**
     * `Defer(X)` overlay 命中的内置工具可能尚未索引（索引按 product 静态配置建）。
     * 点名查只索引问到的那个；关键词搜索引全部精确条目。
     * 通配条目（`Defer(mcp__*)`）不处理——模式反向枚举不出工具名，且 MCP 索引由
     * mcp-manager 异步驱动。见 §4.3.3 易漏点 ③。
     */
    protected ensureForceDeferIndexed(overlay: ToolDeferOverlay, explicitName: string | undefined): Promise<void>;
    protected isCurrentMcpOwner(canonical: string, catalogTool: REPLCatalogTool, session: Session | undefined, overlay: ToolDeferOverlay): Promise<boolean>;
    /** 精确取会话目录里的 canonical，歧义时 fail-closed，不再按名字猜 owner。 */
    protected catalogToolByCanonical(catalog: REPLCatalog | undefined, name: string): REPLCatalogTool | null | undefined;
    /** 模型面 server 参数接受逻辑原名与 mcp 的安全访问路径。 */
    protected matchesSearchServer(hitServer: string | undefined, requested: string): boolean;
    protected serverNameOf(toolName: string): string | undefined;
    /**
     * 沙箱内置工具的**有效白名单**：模式级列表（极简 Bash/Edit/Skill、PTC+overlay 协调器
     * 白名单）与 agent / session `--tools` 白名单取交集；模式列表缺省（站立 PTC）= 上游
     * 原样。与骨架目录（repl-catalog-source）共用 `intersectModeSandboxTools`，只收窄、
     * 不放宽 —— 子代理继承模式后不能被模式列表放出自己定义里没有的工具。
     *
     * `undefined` = 上游「不过滤」（主会话 Code Mode 的常态）且无模式列表。
     */
    protected sandboxBuiltinAllowlist(session: Session | undefined, runName: string | undefined, context: RunContext<Session>, codeMode: CodeModeSpec | undefined): Promise<string[] | undefined>;
    /**
     * 内置工具是否真的会出现在沙箱里：与骨架目录（repl-catalog-source）和 searchTools 同源，
     * 都取 `getAllowedToolsForAgent`（它会 await 每个工具的 isEnabled），Code Mode 收窄时与
     * `sandboxTools` **取交集**（模式列表只做收窄 —— 子代理继承模式后不能被它放出白名单外的工具）。
     *
     * MCP 工具不走这里（不在 agent.tools 里），由 isMcpToolAllowedForAgent / isMcpToolReplExposed 判。
     * 白名单读取失败时放行，避免发现能力因一次 IO 抖动整体失效（执行层仍有自己的门）。
     *
     * `precomputedAllowedTools` 只给循环内的调用方（searchTools）复用一次性取到的白名单，
     * 语义与缺省完全一致（undefined = 拿不到 → 放行）；单次调用方（describeTool）不传。
     * `mcpOwner` 是 MCP 工具的注册服务键，整工具 deny 按调用时同一服务键判定。
     */
    protected isBuiltinAllowedForSandbox(canonical: string, session: Session | undefined, runName: string | undefined, context: RunContext<Session>, codeMode: CodeModeSpec | undefined, precomputedAllowedTools?: string[], mcpOwner?: string): Promise<boolean>;
    /** 查询名 → 参与整工具级 deny 匹配的名字。别名与 canonical 互认。 */
    denialLookupNames(queryName: string): string[];
    /** 注册表里该工具的别名（deny 规则按 [name, ...aliases] 匹配，与 AgentManager 同口径）。 */
    protected aliasesOf(canonical: string): string[];
    /** 每工具 isEnabled：拿不到工具或不支持该钩子按放行处理（与骨架 isSandboxToolEnabled 同口径）。 */
    protected isToolEnabledInSandbox(canonical: string, context: RunContext<Session>, runName: string | undefined): Promise<boolean>;
    /**
     * repl_expose 白名单（执行层，与 repl-catalog-source.ts 同口径）：只约束 `mcp__`
     * 前缀工具与会话 MCP 的 server 级 opt-in。内置工具不走此路径；宿主透明代理
     * 工具使用目录中记录的所属 server，不能因裸名而跳过会话暴露配置。
     *
     * **fail-closed**：查不到 server config / McpManager 缺失 / list() 抛错时一律拒绝
     * （返回 false）。理由与发现层一致——白名单默认 false，"拿不到配置"必须等价于"未
     * 暴露"，否则查询失败会变成绕过白名单的旁路。
     */
    protected isMcpToolReplExposed(toolName: string, session?: Session, runAgentName?: string): Promise<boolean>;
    protected isSandboxToolAllowed(codeMode: CodeModeSpec | undefined, toolName: string): boolean;
    /** scoped 配置覆盖同名 global；查询失败只撤去兼容身份，不把裸名或失败当成代理。 */
    private withMcpIdentity;
    /**
     * 该工具是否「裸名 MCP」（`isBare`，无 `mcp__` 前缀）—— 两个调用点（callTool 的白名单门、
     * checkPermission 的内置工具门）共用一份判定，避免将来再次分叉。
     *
     * 判定会打到 `describeForSession` → `loadScopedTools`（异步加载 scoped MCP，可抛），
     * 所以必须接住异常；但**接住之后不能替调用方决定方向** —— 两个调用点的 fail 方向相反，
     * 详见 {@link BareMcpResolution}。上一版在这里 `catch → return true`（把「判不出来」和
     * 「确实是 MCP」压成同一个布尔），对 callTool 是对的、对 checkPermission 是放行，
     * 被安全走查抓出（#128343 回归）。
     */
    protected resolveIsBareMcpTool(toolName: string, session?: Session): Promise<BareMcpResolution>;
    protected describeScopedMcpTool(toolName: string, session?: Session): Promise<DeferredToolInfo | undefined>;
}
export {};
