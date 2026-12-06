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
 * 目的地的优先级：chat 绑定（智能体先发消息建立的）> 机器人的默认智能体 > 主会话。
 * 机器人默认智能体由用户在 Web UI 里给机器人选，见 routeWecomInboundToAgent。
 */
import type { IJobStore } from '../../../agent-view/agent-view-protocol';
import { type WecomChatBinding } from './wecom-binding-store';
export type WecomInboundRoute = {
    kind: 'main';
    reason: 'job-gone' | 'user-stopped' | 'flood' | 'error' | 'agent-unavailable' | 'agent-unreachable';
} | {
    kind: 'job';
    jobId: string;
    jobName?: string;
    delivery: 'delivered' | 'deferred';
    /** 走的是哪条路：chat 绑定，还是机器人的默认智能体。 */
    via: 'binding' | 'bot-default';
};
export interface WecomInboundRouteInput {
    chatId: string;
    /** 已封装好的 `<channel …>` 信封文本（与主会话同一份）。 */
    envelope: string;
    store: IJobStore;
    homeDir: string;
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
}): Promise<WecomInboundRoute>;
/**
 * 机器人默认智能体：这个 chat 没有绑定，但机器人被设了默认接话的智能体 → 把消息送给它。
 * 找不到 / 暂停 / 拉不起会话一律回落主会话（原因写在结果里），消息不丢。
 * 智能体还没有会话时会按招人同一条路起一个；起会话的依赖可注入，便于单测。
 */
export declare function routeWecomInboundToAgent(input: WecomInboundRouteInput & {
    agentId: string;
    ensureJob?: (agentId: string) => Promise<string | undefined>;
}): Promise<WecomInboundRoute>;
