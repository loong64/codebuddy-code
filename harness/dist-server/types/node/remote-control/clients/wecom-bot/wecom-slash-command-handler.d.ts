/**
 * WeCom Remote Control Slash Command Handler
 *
 * Centralizes slash command discovery, classification, concurrency gating,
 * execution, deduplication, and WeCom Markdown formatting for WecomBotChannelBridge.
 *
 * Design principles:
 * - Reuse existing agent-cli / cbc-core abstractions (CommandManager, ProductManager,
 *   AgentManager, SessionManager, SessionRunStateMachine, ManualCompactRequestHandler,
 *   cancelSessionRuntimeState, GoalService) — no parallel command registry.
 * - Immediate control commands (/stop, /status, /help, /main) execute without blocking
 *   on a running agent turn and without accidentally consuming pending approvals/asks.
 * - State-mutating session commands (/clear, /new, /compact, /resume <id>, /fork, /mode <m>)
 *   fail closed with actionable guidance while a turn is busy.
 * - Custom commands, skills, MCP prompts, saved workflows, and built-in prompt commands
 *   return `dispatch-agent` with normalized `/cmd args` (group `@bot` stripped) so
 *   AgentSwitchAgentRunInterceptor expands them identically to TUI / Web UI.
 * - TUI-only and security-restricted commands degrade gracefully with clear messages.
 */
import { type AgentManager, type ManualCompactRequestHandler, type Session, type SessionManager, type SessionRunStateMachine } from '../../../../vendor/cbc-core/node/index.js';
import { GoalService } from '../../../../workspace/cbc-goal/lib/node/index.js';
import type { ProductManager } from '../../../../workspace/product/lib/common/index.js';
import type { Logger } from '../../../../workspace/telemetry/lib/common/index.js';
import { type AcpBroadcastService } from '../../../acp/acp-protocol';
import { type CommandManager } from '../../../command/command-protocol';
import { type SettingsManager } from '../../../settings/settings-protocol';
import { type ParsedWecomSlashCommand, type WecomSlashParseOptions } from './wecom-slash-command-parser';
/** Commands that MUST execute immediately even while an agent turn or approval prompt is active. */
export declare const WECOM_IMMEDIATE_CONTROL_COMMANDS: ReadonlySet<string>;
/** Commands blocked in WeCom for security or host process stability reasons. */
export declare const WECOM_SECURITY_RESTRICTED_COMMANDS: ReadonlySet<string>;
/** Commands that strictly require an interactive terminal UI or local host UI. */
export declare const WECOM_TUI_ONLY_COMMANDS: ReadonlySet<string>;
export interface WecomStopResult {
    stopped: boolean;
    cancelledPendingTurns: number;
    cancelledInteractions: number;
    boundJobId?: string;
}
export interface WecomBridgeStatusSnapshot {
    instanceId?: string;
    displayName?: string;
    connectionStatus?: string;
    streaming?: boolean;
    cards?: boolean;
    routeMode?: 'main' | 'dedicated' | 'job' | 'agent';
    routeJobId?: string;
    routeAgentId?: string;
    pendingTurnsCount: number;
    hasActiveTurn: boolean;
    hasPendingPermission: boolean;
    hasPendingAsk: boolean;
    hasPendingSuggestion: boolean;
}
export interface WecomSlashCommandDeps {
    logger: Logger;
    commandManager: CommandManager;
    sessionManager: SessionManager;
    agentManager?: AgentManager;
    productManager?: ProductManager;
    stateMachine?: SessionRunStateMachine;
    interruptionService?: unknown;
    resolveActiveSession: () => Session | undefined;
    isBusy: (session: Session | undefined) => boolean;
    sendReply: (chatId: string, text: string) => Promise<number>;
    stopActiveWork: (chatId: string, session: Session | undefined) => Promise<WecomStopResult>;
    clearSessionInteractions: () => void;
    getBridgeStatusSnapshot: (chatId: string) => WecomBridgeStatusSnapshot;
    getBotSecrets: (chatId: string) => string[];
    getManualCompactHandler?: () => ManualCompactRequestHandler | undefined;
    getGoalService?: () => GoalService | undefined;
    getSettingsManager?: () => SettingsManager | undefined;
    getAcpBroadcastService?: () => AcpBroadcastService | undefined;
    getHomeDir?: () => string;
}
export type WecomSlashDispatchResult = {
    kind: 'handled';
    commandName: string;
    deduplicated?: boolean;
} | {
    kind: 'dispatch-agent';
    commandName: string;
    normalizedPrompt: string;
} | {
    kind: 'pass-through';
};
export declare function isImmediateWecomControlCommand(parsed: ParsedWecomSlashCommand | null): boolean;
export declare class WecomSlashCommandHandler {
    private readonly deps;
    private readonly handledRequestIds;
    private commandChain;
    private activeCompactAbortController?;
    constructor(deps: WecomSlashCommandDeps);
    /**
     * Parse input with WeCom chat metadata and bot display aliases.
     */
    parse(rawText: string, options?: WecomSlashParseOptions): ParsedWecomSlashCommand | null;
    /**
     * Handle a parsed (or raw) slash command from WeCom.
     * - Deduplicates by `requestId` synchronously before queueing to prevent concurrent races.
     * - Executes `/stop` immediately without waiting for any queued local command.
     * - Serializes other local commands so rapid consecutive commands cannot race.
     */
    handle(input: {
        rawText: string;
        chatId: string;
        requestId?: string;
        parseOptions?: WecomSlashParseOptions;
        parsed?: ParsedWecomSlashCommand | null;
        hasMediaAttachments?: boolean;
        independent?: boolean;
        resetConversation?: () => Promise<void>;
    }): Promise<WecomSlashDispatchResult>;
    private enqueueSerialCommand;
    private isDuplicateRequest;
    private recordRequestId;
    private pruneDedupMap;
    private dispatchParsedCommand;
    private buildNormalizedPromptForCommand;
    private executeBuiltinCommand;
    private handleStop;
    private handleMain;
    private handleHelp;
    private handleStatus;
    private handleSkills;
    private handleClearOrNew;
    private handleCompact;
    private handleResume;
    private handleMode;
    private handleRename;
    private handleConfig;
    private handleGoal;
    private handleOutputStyle;
    /**
     * Execute a built-in/local command via CommandManager on the active session and capture
     * `<local-command-stdout>` AND `<plan-content>` outputs cleanly.
     */
    private executeViaCommandManager;
    private discoverDynamicCatalog;
    private matchDynamicCommand;
    private collectAllDiscoverableCommandNames;
    private replySanitized;
    private resolveManualCompactHandler;
    private resolveGoalService;
    private resolveSettingsManager;
    private resolveAcpBroadcastService;
}
/**
 * Shared cancellation routine used by `/stop`: mirrors InterruptHandler's cleanup
 * (abortController, cancelSessionRuntimeState, workflow/sub-agent termination,
 * lead inbox pause, and stale-run-safe forceIdle safety net).
 */
export declare function interruptWecomActiveSession(options: {
    session: Session;
    logger: Logger;
    stateMachine?: SessionRunStateMachine;
    interruptionService?: any;
}): Promise<void>;
