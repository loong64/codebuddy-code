/**
 * 企微 chat → job 绑定：job 成功往某个 chat 发过消息后，用户在该 chat 里的下一条回复
 * 回到这个 job 的收件箱，而不是主会话。
 *
 * 设计要点：
 * - **点对点**：一个 chat 最多绑一个 job，没有广播。这里的 chat 就是 job 拿到的 `chat_id`：
 *   单聊是「机器人 + 用户」，群聊是「机器人 + 群 + 发消息的人」。所以群里绑定的是
 *   那一个人，不是整个群：另一个成员的下一条消息仍进主会话。这是当前的取舍（也避免群里
 *   任何人都能把消息塞给 job），不是「整群接管」；要整群接管得另做按群 chatid 的绑定。
 * - **一个 chat 一个文件**（channels/wecom/bindings/<hash>.json）：绑定 = 原子写自己的文件，
 *   解除 = 删自己的文件，没有「读整表→改→写回」。宿主（认领 outbox 时记账）与网关
 *   （Web UI 里「收回主会话」）两个进程可以同时写而不互相覆盖，查找也只读一个小文件。
 * - 同一 chat 后来者覆盖前者（最近一个说话的 job 拥有会话）。
 * - 绑定可以被用户解除（企微里发 /main，或 Web UI 收回），也会随 job 被删而失效。
 * - 绑定同时记下发送时的路由（instanceId / chatid / chattype）：宿主重启后内存里的
 *   chatRoutes 没了，job 回复仍能找对 bot 实例与单聊/群聊，不必靠拆 chat_id 字符串猜。
 */
export interface WecomChatRoute {
    instanceId: string;
    chatid: string;
    chattype: 'single' | 'group';
}
export interface WecomChatBinding {
    jobId: string;
    boundAt: number;
    /** 发送时记下的投递路由；缺省表示旧记录 / 路由未知。 */
    route?: WecomChatRoute;
}
export declare function wecomBindingsDir(homeDir?: string): string;
export declare function getWecomChatBinding(chatId: string, homeDir?: string): WecomChatBinding | undefined;
/** Upgrade only a legacy binding whose recorded bot and destination match this inbound chat.
 * Unknown/other-bot legacy records are never adopted. Run before handling /main as well.
 */
export declare function migrateLegacyWecomChatBinding(chatId: string, homeDir?: string): void;
/** 绑定（或改绑）一个 chat。返回改绑前的 jobId（没有则 undefined）。 */
export declare function bindWecomChat(chatId: string, binding: {
    jobId: string;
    route?: WecomChatRoute;
}, options?: {
    homeDir?: string;
    now?: () => number;
}): {
    previousJobId?: string;
};
/**
 * 解除绑定。返回被解除的 jobId；本来就没绑返回 undefined。
 * 给了 onlyIfJobId 就只解除仍属于该 job 的绑定（读到别人的则原样放回）：先 rename 把文件
 * 原子地拿走再看内容，而不是「读一眼再按路径删」——后者在读和删之间，宿主可能刚把这个
 * chat 绑给了另一个 job，会误删它。
 */
export declare function clearWecomChatBinding(chatId: string, homeDir?: string, options?: {
    onlyIfJobId?: string;
}): string | undefined;
export interface WecomJobBinding extends WecomChatBinding {
    chatId: string;
}
/** 某个 job 名下的全部绑定（最近绑定的在前）。网关读用。 */
export declare function listWecomBindingsOfJob(jobId: string, homeDir?: string): Promise<WecomJobBinding[]>;
export interface WecomBotBoundJob {
    jobId: string;
    /** 这个机器人上，该 job 当前接着几个企微会话。 */
    chats: number;
    lastBoundAt: number;
}
/**
 * 按机器人实例汇总「哪些 job 正接着它的会话」（机器人设置页用）。
 * 只认绑定里记下的 route.instanceId：没有路由的旧绑定归不到具体机器人，不猜。
 */
export declare function summarizeWecomBindingsByInstance(homeDir?: string): Promise<Map<string, WecomBotBoundJob[]>>;
/**
 * 解除某个 job 名下的绑定：给了 chatId 只解那一个，没给全部解。
 * 只动属于这个 job 的绑定——别的 job 后来接管了的 chat 不会被误伤。返回被解除的 chatId。
 */
export declare function releaseWecomBindingsOfJob(jobId: string, chatId?: string, homeDir?: string): Promise<string[]>;
/**
 * 解除某个机器人名下的全部会话绑定。机器人级「回复进入」改变时调用：用户改了默认去向，
 * 旧的 per-chat 绑定不再代表他的选择，必须一起收回，否则卡片上仍显示旧的「正在接话的智能体」。
 * 只按绑定里记下的 route.instanceId 匹配；没有路由的旧记录不猜。
 */
export declare function releaseWecomBindingsOfInstance(instanceId: string, homeDir?: string): Promise<string[]>;
