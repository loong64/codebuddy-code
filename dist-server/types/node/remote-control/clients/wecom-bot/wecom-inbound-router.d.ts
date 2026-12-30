/**
 * 企微入站路由决策：一条用户消息该进主会话，还是进某个 job 的收件箱。
 *
 * 纯决策 + 一次投递，不碰桥的内部状态，便于单测：
 *   - 没有绑定            → 主会话
 *   - 绑定的 job 已不存在  → 清掉绑定，主会话（绑定悬空不是用户的错）
 *   - 投递被拒（用户终止过该 job / 入队风暴限流）→ 主会话
 *   - 读 job / 投递抛错    → 主会话
 * 任何回落都落在主会话：用户的消息永远不会被吞掉。
 *
 * 隔离语义：
 *   - 机器人默认智能体 / dedicated 模式均按 (instanceId, chatId, target) 持久化独立映射，
 *     不复用 Web 智能体主 job（primaryJobId），不同聊天 / 不同机器人 / 不同智能体互相隔离。
 *   - 显式选已有会话（routeMode = job）才直接投递到该既有会话。
 */
import { type AgentHomeProfile } from '../../../agent-home/agent-home-directory';
import type { IJobStore } from '../../../agent-view/agent-view-protocol';
import { type WecomChatBinding } from './wecom-binding-store';
import { resetWecomConversation, type WecomConversationKey } from './wecom-conversation-store';
export { resetWecomConversation, type WecomConversationKey };
export type WecomInboundRoute = {
    kind: 'main';
    reason: 'job-gone' | 'user-stopped' | 'flood' | 'error' | 'agent-unavailable' | 'agent-unreachable';
} | {
    kind: 'job';
    jobId: string;
    jobName?: string;
    delivery: 'delivered' | 'deferred';
    /** 走的是哪条路：chat 绑定，还是机器人的默认智能体 / 独立会话。 */
    via: 'binding' | 'bot-default';
};
/** 强制把转发给独立 job / 智能体的信封标记为 reply，并附上不依赖宿主内存的回传提示。 */
export declare function formatForwardedWecomEnvelope(buildEnvelope: (metaOverride: Record<string, string>) => string, chatId: string): string;
export interface WecomInboundRouteInput {
    chatId: string;
    /** 已封装好的 `<channel …>` 信封文本（与主会话同一份）。 */
    envelope: string;
    store: IJobStore;
    homeDir: string;
    prepareStream?: (jobId: string) => string | undefined;
    onError?: (error: unknown) => void;
}
/**
 * 同步判断这个 chat 有没有绑定的 job。
 * 常态（没绑）必须零 await：流式场景下首帧 ack 不能拖慢主会话的启动，
 * 调用方只有拿到绑定才进入下面的异步投递。
 */
export declare function findWecomInboundBinding(chatId: string, homeDir: string): WecomChatBinding | undefined;
export declare function routeWecomInbound(input: WecomInboundRouteInput & {
    binding: Pick<WecomChatBinding, 'jobId'>;
    via?: 'binding' | 'bot-default';
    fallbackName?: string;
}): Promise<WecomInboundRoute>;
/**
 * 机器人默认智能体：按 (instanceId, chatId, agentId) 持久化独立会话映射，
 * 不复用 Web 智能体主 job（primaryJobId）。找不到 / 暂停 / 退役一律回落。
 * 保留已知 profile 配置（homeCwd/name/engine/model/permissionMode/systemPrompt），不降低权限约束。
 */
export declare function routeWecomInboundToAgent(input: WecomInboundRouteInput & {
    agentId: string;
    instanceId?: string;
    ensureJob?: (agentId: string) => Promise<string | undefined>;
    spawnJob?: (profile: AgentHomeProfile) => Promise<string | undefined>;
}): Promise<WecomInboundRoute>;
/**
 * 不依赖 Agent Home 的专用独立会话路由（dedicated 模式）。
 * 按 (instanceId, chatId, "dedicated") 持久化独立会话映射，
 * 不读/写 bot 级 routeJobId，不迁移可能混有别人内容的旧会话。
 */
export declare function routeWecomInboundToDedicatedJob(input: WecomInboundRouteInput & {
    instanceId: string;
    displayName?: string;
    spawnJob?: () => Promise<string | undefined>;
}): Promise<WecomInboundRoute>;
