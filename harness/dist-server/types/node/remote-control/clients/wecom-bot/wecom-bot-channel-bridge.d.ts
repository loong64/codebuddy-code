/**
 * WeChat Work (WeCom) Channel Bridge
 *
 * Bridges the WecomBotClient (ILongConnectionClient) to the channel system.
 * Converts WecomBotClient messages into channel events and provides a reply mechanism
 * that the AI can invoke to send messages back to WeCom users.
 *
 * Supports both direct messages (single) and group chats.
 *
 * Architecture:
 *   WecomBotClient.onMessage -> WecomBotChannelBridge -> ChannelManager.eventSubject -> session
 *   AI WecomReplyTool -> WecomBotChannelBridge -> WecomBotClient.sendAsyncReply -> WeCom WebSocket
 */
import type { WecomBotClient } from './wecom-bot-client';
interface WecomTopicRoute {
    topicId: string;
    postId: string;
    /** Reply the new content hangs under (threads our answer when present). */
    replyId?: string;
}
/** Read the channel route from route platformData, if this chat is a channel post. */
export declare function getWecomTopicRoute(platformData: Record<string, unknown> | undefined): WecomTopicRoute | undefined;
export declare class WecomBotChannelBridge {
    private readonly logger;
    private readonly clientFactory;
    private readonly channelManager;
    private readonly sessionManager;
    private readonly agentManager;
    private readonly productManager;
    private readonly runtimeResolver;
    private readonly channelPermissionAdapter;
    private readonly askService;
    private readonly interruptionService;
    private readonly planStorageService;
    private readonly commandManager;
    private readonly stateMachine;
    private readonly chatRoutes;
    private topicChain;
    private readonly topicRouteKeys;
    private readonly handledTopicContent;
    private lastReplyContext?;
    /**
     * Channel (topic) turn that owns the current approval prompt, if any.
     * Pinned when the turn starts: only this member, in this post, may answer a
     * permission / AskUserQuestion prompt — channel content is otherwise untrusted input.
     */
    private channelApprovalTarget?;
    private pendingPermissionRequests;
    private pendingSuggestionApproval?;
    private pendingAsk?;
    private readonly subscribedClients;
    private readonly subscribedInstanceIds;
    private readonly connectedClients;
    private readonly pendingTurns;
    private activeTurn?;
    private endWatch?;
    private endWatchSession?;
    /** Ignore BehaviorSubject replay of a previous agent_end. */
    private endArmed;
    /** Bounded log of recent ordinary group messages per chat for multi-word `@bot` disambiguation. */
    private readonly groupAddressedTexts;
    private slashCommandHandler?;
    /** Preserves FIFO order between async slash-command resolution and subsequent normal messages. */
    private inboundOrderChain;
    protected initialize(): void;
    /**
     * Subscribe to a client's events. Called for each new client instance.
     * Dedupes by instance object identity so a re-created instance with the
     * same id is always (re-)subscribed.
     */
    subscribeToClient(client: WecomBotClient): void;
    /**
     * Register the wecom bridge as an internal channel in ChannelManager.
     */
    private registerAsChannel;
    /**
     * Refresh agent tools after WeCom connection.
     * Ensures the WeCom reply/context tools are added to eligible agents' tools lists.
     * Injects 'WeComReply' / 'WeComChannel' into agent config tools if missing, then refreshes.
     */
    private refreshAgentToolsAfterConnection;
    /**
     * Resolve the session that channel messages belong to.
     *
     * Channel messages arrive from a long-connection callback, which runs outside
     * any session's AsyncLocalStorage context. In that case `getCurrent()` falls
     * back to the cls-hooked Request attribute, which still holds the session
     * captured during startup — a stale one once the user resumes/forks/clears.
     * Acting on that stale session makes the bridge run in a discarded session and
     * makes `setCurrent()` tear down the genuinely active one.
     *
     * `sessionSubject` is the authoritative current session, so prefer it here and
     * keep `getCurrent()` only as a fallback (same rationale as
     * `SessionMiddleware.findExistingSession`).
     */
    private resolveActiveSession;
    /**
     * Read the current plan file and extract a concise summary for WeCom display.
     */
    private getPlanSummary;
    /**
     * Build a natural-language permission request message.
     */
    private formatPermissionMessage;
    /**
     * Reconcile bridge-local request cache with adapter pending state.
     * Local TUI approvals can cancel adapter requests first; without this,
     * stale ids may consume the next WeCom approval reply.
     */
    private pruneStalePendingPermissionRequests;
    /**
     * Send a permission request message to the WeCom user.
     */
    private sendPermissionRequestToUser;
    /**
     * Subscribe to session interruptionSubject to handle AskUserQuestion via WeCom.
     */
    private subscribeToAskInterruptions;
    private interruptionSubscription?;
    private subscribeToSessionInterruptions;
    /**
     * Handle AskUserQuestion by sending questions to WeCom and collecting answers.
     */
    private handleAskUserQuestion;
    /**
     * Send the current question to WeCom.
     */
    private sendCurrentQuestion;
    private deliverCurrentQuestion;
    /**
     * Delivery target of the running turn's prompt: the turn that raised it, never the
     * process-wide newest inbound message. A channel post arriving while another chat
     * waits for approval must not steal the prompt.
     */
    private approvalTargetChatId;
    /**
     * Channel approvals: only the member who asked may answer, and only in the same post.
     * Returns the userid to @-mention for approval prompts sent to a channel.
     */
    private approvalMentionUserId;
    /**
     * Try to handle a WeCom message as an answer to a pending AskUserQuestion.
     * Returns true if consumed.
     */
    private tryHandleAskReply;
    private buildCurrentAskCard;
    private applyAskAnswer;
    /**
     * Check if a message is a permission reply and handle it.
     * @returns 'consumed' if handled as permission reply,
     *          'deny_and_forward' if denied and message should be forwarded as new input,
     *          false if no pending permission request
     */
    private tryHandlePermissionReply;
    private handleCardClick;
    private dispatchCardClick;
    private findPendingPermissionByTaskId;
    private rememberCardContext;
    private scheduleTopicEvent;
    private isPendingTopicOwnerReply;
    private handleTopicEvent;
    private tryHandleChannelOwnerReply;
    private rememberTopicRoute;
    private handleWecomMessage;
    /**
     * Agent-bound inbound: first frame before media/agent awaits, then bind after open completes.
     */
    private dispatchWecomAgentMessage;
    private tryCreateLive;
    /**
     * A stream bubble the stream could not carry (rejected, expired, over the frame
     * limit, socket lost) goes out as proactive messages instead, as the daemon does.
     */
    private deliverStreamFallback;
    private acknowledgeRoutedToJob;
    private abandonLive;
    private continueWecomAgentTurn;
    private reportInboundMediaFailure;
    private resolveInboundPrompt;
    private buildChannelEvent;
    private isWaking;
    /**
     * Check if the main agent should route channel messages to queue.
     */
    private isMainAgentRunning;
    /**
     * 入站路由，优先级：chat 绑定的 job（它往这个 chat 发过消息）> 机器人的默认智能体 >
     * 主会话。任何一级没接住（没绑 / 绑定失效 / 智能体暂停 / 被拒 / 出错）都回落主会话，
     * 消息不丢。决策与投递见 wecom-inbound-router。
     */
    private routeInbound;
    /**
     * 这条消息所在的机器人有没有设默认智能体。
     * 用户在远程控制页为机器人配置了「回复进入」智能体时，单聊、群聊与频道事件
     * 统一进入该智能体，不再把频道消息旁路广播回主会话（我的分身）。
     */
    private botDefaultAgentId;
    /**
     * 进主会话 = 先入主会话的 channel 事件队列（下一轮 agent 会把它注入为 system-reminder），
     * 再唤醒 agent。两件事必须一起做，也必须一起不做：回复已经交给 job 时若仍入队，
     * 这条本该只给 job 的消息会在主会话下一轮泄露出来。
     */
    private deliverToMainSession;
    private routeInboundToBoundJob;
    private routeInboundToBotAgent;
    /** `<channel …>` 信封：主会话注入与 job 收件箱投递共用同一份。 */
    private buildChannelEnvelope;
    /**
     * Inject a <channel> tagged message into the session.
     * Busy inbound stays on this bridge's turn queue (own stream) — never merged into session.queue.
     */
    private injectAndWakeAgent;
    private startTurn;
    private watchSessionEnd;
    private onSessionAgentEnd;
    private pumpPending;
    /**
     * Run the agent with a channel message.
     * Do not forceIdle a running session. Startup-cancelled is an expected supersede.
     */
    private runAgentWithMessage;
    /**
     * Send a prompt suggestion to the user and wait for approval.
     * Returns true if user confirms, false on explicit rejection/session change.
     * When input is unrecognized, returns false and the message flows through as new user input.
     * No timeout — the approval stays pending until the user replies or a new conversation starts.
     */
    sendPromptSuggestionAndWaitForApproval(suggestion: string, chatId: string, sessionId: string): Promise<boolean>;
    private deliverSuggestionPrompt;
    /**
     * Check if a message is an approval reply for a pending prompt suggestion.
     * Returns true if handled, false if no pending suggestion approval.
     */
    private tryHandleSuggestionApprovalReply;
    private resolvePendingSuggestionApproval;
    /**
     * 直接在 WeCom 渠道执行斜杠命令（委托给 WecomSlashCommandHandler）。
     *
     * 返回 true 表示已经消化（命中并回复执行结果），调用方应立即 return。
     * 返回 false 表示非本地消费（需继续走原有 agent 流程）。
     */
    protected tryHandleLocalCommand(promptText: string, chatId: string): Promise<boolean>;
    private executeSlashCommand;
    private getSlashCommandHandler;
    private isSessionOrBridgeBusy;
    private clearSessionInteractions;
    private stopActiveWork;
    private getBridgeStatusSnapshot;
    private getBotSecretsForChat;
    private buildSlashParseOptions;
    private withNormalizedPrompt;
    private recordGroupAddressedText;
    /**
     * Send a text reply from the AI back to WeCom.
     * Uses sendAsyncReply (aibot_send_msg) for proactive push, not bound by stream timeout.
     * Resolves with the number of messages the text was sent as.
     */
    sendReply(chatId: string, text: string): Promise<number>;
    /**
     * Internal reply method that routes through WecomBotClient.sendAsyncReply.
     */
    private sealActiveLiveForCard;
    private sendInteractionCard;
    private doSendReply;
    /** Compat group copies carry the original channel ids, so replies land under the channel post. */
    private compatTopicRoute;
    private isCardsEnabledForChat;
    /**
     * 宿主重启后内存里的 chatRoutes 是空的，而 job 仍可能往老 chat 回话：
     * 绑定里记着当时的投递路由（bot 实例 / 原始 chatid / 单聊or群聊），优先于
     * 「最近一个说话的 chat」和拆 chat_id 字符串的猜测——那两个都可能指到别的会话。
     */
    private boundChatRoute;
    /**
     * Resolve the WecomBotClient instance and platform data for a given chatId.
     * Used by WecomReplyTool for media upload and sending.
     *
     * New chat ids encode the bot instance and full destination (wecom_v2:...).
     * Legacy format: wecom_{sendMsgChatId}_{userid}.
     * - For single chats: sendMsgChatId === userid
     * - For group chats: sendMsgChatId === groupChatId
     */
    resolveClientForChat(chatId: string): {
        client: WecomBotClient;
        platformData: Record<string, unknown>;
    };
}
export {};
