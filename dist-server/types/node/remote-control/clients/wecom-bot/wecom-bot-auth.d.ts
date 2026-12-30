/**
 * WeChat Work AI Bot Credential Management
 *
 * Credentials are stored as a JSON array in a single file:
 *   ~/.codebuddy/channels/wecom/instances.json
 *
 * Each entry: { instanceId, displayName, credentials: WecomBotCredentials }
 *
 * Environment variables (CODEBUDDY_WECOM_BOT_ID, CODEBUDDY_WECOM_BOT_SECRET)
 * are still supported: when instances.json is empty and env vars are set,
 * an instance is auto-created from them.
 */
import type { WecomGroupPolicy } from './wecom-access-policy';
import { type WecomBotInboundHookSpec } from './wecom-bot-types';
export interface WecomBotCredentials {
    botId: string;
    secret: string;
    wsUrl: string;
}
export type WecomRouteMode = 'main' | 'dedicated' | 'job' | 'agent';
export interface WecomInstanceEntry {
    instanceId: string;
    displayName: string;
    credentials: WecomBotCredentials;
    /** daemon 启动时是否自动连接（默认 true） */
    autoConnect?: boolean;
    /**
     * Whether this bot streams assistant text into WeCom.
     * Omitted / true → stream; false → 2.140.0-style WeComReply only.
     */
    streaming?: boolean;
    /**
     * Whether Ask / permission / suggestion use template cards.
     * Omitted / true → vote cards; false → 2.140.0-style text (y/n / 编号).
     */
    cards?: boolean;
    /** 开启后通过频道原生事件接收 @ 机器人的帖子和评论；默认关闭。 */
    topicEvents?: boolean;
    /**
     * 默认路由模式：
     * - 'main': 进主会话（历史默认）
     * - 'dedicated': 自动创建/复用本机器人专属独立会话（不依赖 Agent Home）
     * - 'job': 转给指定的独立会话 jobId（不依赖 Agent Home）
     * - 'agent': 转给指定的 Agent Home 智能体档案 id
     * 缺省时：有 routeAgentId 视为 'agent'，有 routeJobId 视为 'job'，否则 'main'。
     */
    routeMode?: WecomRouteMode;
    /** routeMode === 'job' 或 'dedicated' 自动创建后的目标 jobId（不依赖 Agent Home）。 */
    routeJobId?: string;
    /**
     * 这个机器人默认把企微会话转给哪个智能体（agent-home 档案 id）。
     * 缺省 = 进主会话（历史行为）。只管「没被别的智能体单独接走」的会话：
     * 智能体先发消息建立的 chat 绑定优先。
     */
    routeAgentId?: string;
    /** Optional allowlist of WeCom user IDs permitted to interact with this bot. */
    allowedUsers?: string[];
    /** Optional allowlist of WeCom group chat IDs permitted to interact with this bot. */
    allowedChats?: string[];
    /** Group chat policy ('open' | 'allowlist' | 'disabled'). Defaults to 'open'. */
    groupPolicy?: WecomGroupPolicy;
    /** Whether slash command interception is enabled on this bot (default: true). */
    slashCommandsEnabled?: boolean;
    /** Optional inbound raw-message hook spec/command/URL (e.g. for IDC URL rewriting). */
    inboundHook?: WecomBotInboundHookSpec | string;
}
/** Streaming is on unless the instance explicitly opts out. */
export declare function isWecomStreamingEnabled(streaming?: boolean): boolean;
/** Cards are on unless the instance explicitly opts out. */
export declare function isWecomCardsEnabled(cards?: boolean): boolean;
/** Channel events are off unless the instance explicitly opts in. */
export declare function isWecomTopicEventsEnabled(topicEvents?: boolean): boolean;
export declare function wecomDeliveryMode(streaming?: boolean): 'stream' | 'reply';
/** 解析实例当前生效的路由模式（兼容旧配置只存 routeAgentId 的情况）。 */
export declare function resolveWecomRouteMode(entry: {
    routeMode?: WecomRouteMode;
    routeJobId?: string;
    routeAgentId?: string;
}): WecomRouteMode;
/** 解析 0/1/true/false/on/off 风格的环境变量；未设置或无法识别返回 undefined。 */
export declare function parseWecomFlagEnv(name: string): boolean | undefined;
/**
 * 企微机器人全局默认（供多个机器人共享，避免逐个配置）。
 * 优先级：global.json（UI/TUI 设置） > 环境变量(CODEBUDDY_WECOM_*_DEFAULT) > 内置默认(true)。
 * 未配置的项返回 undefined，调用方落到"实例级 > 内置默认"语义。
 */
export declare function wecomGlobalDefaults(): {
    streaming?: boolean;
    cards?: boolean;
};
/** 读取 global.json 中配置的全局企微入站 Hook（未配置返回 undefined；非字符串/非法类型保留原值以便上层 Fail-closed 校验）。 */
export declare function loadWecomGlobalInboundHook(): unknown;
/** 保存全局默认到 global.json（原子写）。返回合并后的最新值。 */
export declare function saveWecomGlobalDefaults(patch: {
    streaming?: boolean;
    cards?: boolean;
}): {
    streaming?: boolean;
    cards?: boolean;
};
/** Load all instance entries from instances.json (with legacy migration). */
export declare function loadAllInstances(): WecomInstanceEntry[];
/** Load credentials for a specific instance. */
export declare function loadWecomCredentials(instanceId: string): WecomBotCredentials | undefined;
/** Save (upsert) credentials for an instance. Preserves streaming / cards / autoConnect. */
export declare function saveWecomCredentials(credentials: WecomBotCredentials, instanceId: string, displayName?: string): void;
/**
 * Patch instance options. If the instance has no disk row yet, upsert one when
 * credentials are provided or resolvable from env (env-created `default`).
 */
export declare function updateWecomInstanceOptions(instanceId: string, patch: Partial<Pick<WecomInstanceEntry, 'streaming' | 'cards' | 'topicEvents' | 'autoConnect' | 'displayName' | 'routeMode' | 'routeJobId' | 'routeAgentId' | 'allowedUsers' | 'allowedChats' | 'groupPolicy' | 'slashCommandsEnabled' | 'inboundHook'>>, credentials?: WecomBotCredentials): WecomInstanceEntry | undefined;
/** Remove credentials for an instance. */
export declare function clearWecomCredentials(instanceId: string): void;
/** List all saved instance IDs. */
export declare function listWecomCredentialInstances(): string[];
export declare function wecomInstanceIdFromBotId(botId: string): string;
export declare function isWecomQrPendingInstanceId(instanceId: string): boolean;
/**
 * Resolve credentials from environment variables or disk for a given instance.
 * Environment variables take priority over saved credentials.
 *
 * Env var naming: CODEBUDDY_WECOM_BOT_ID_{INSTANCE} / CODEBUDDY_WECOM_BOT_SECRET_{INSTANCE}
 * Legacy no-suffix env vars (CODEBUDDY_WECOM_BOT_ID) are checked for the 'default' instance.
 */
export declare function resolveWecomCredentials(instanceId: string): WecomBotCredentials | undefined;
