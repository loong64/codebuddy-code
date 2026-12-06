import type { AgentInputItem, UserMessageItem } from '../../../cbc-shared/node/index.js';
/** Pure message classification shared by write linkage and history replay. */
export declare abstract class InputItemMessagePredicates {
    static isSkipRunItem(item: AgentInputItem): boolean;
    static isUserMessageItem(item: AgentInputItem): item is UserMessageItem;
    static isRealUserMessageItem(item: AgentInputItem): item is UserMessageItem;
    /**
     * 判断实时输出流中的 user item 是否应作为正常用户输入回显。
     *
     * 实时 item 带有完整 providerData，因此这里只信任结构化标记，
     * 避免将用户引用的队友消息文本误判为系统消息。
     */
    static isLiveStreamUserMessageItem(item: AgentInputItem): item is UserMessageItem;
    /** A user-visible stream-json echo, excluding framework context and meta triggers. */
    static isUserMessageAckEligible(item: AgentInputItem): item is UserMessageItem;
    /**
     * 判断一条消息是否为「会话外部真正发来的新用户请求」。
     *
     * 显式新输入按结构化标记判断，未标记输入保留 `isRealUserMessageItem` 兜底；排除：
     * - `agent === COMPACT`：compact agent 的内部用户消息
     * - `isAdditionalData`：附带的上下文/附加数据
     *
     * `isMeta` 只表示消息不应作为普通用户输入展示，不能单独证明它是同一 request
     * 内的续跑（例如 cron 触发的独立请求同样是 meta）。调用方可通过
     * `startsNewUserRequest` 显式覆盖：`true` 表示新请求，`false` 表示内部续跑；
     * 未标记时为兼容现有入口，普通消息视为新请求、meta 消息视为内部续跑。
     *
     * 用于界定「新用户请求边界」——跨请求才应重置的运行时状态（如
     * `consecutiveMaxTokenCompactCount`）以此为准，避免恢复重试刷新预算。
     */
    static isExternalUserPromptItem(item: AgentInputItem): item is UserMessageItem;
    static isManualCompactCommandItem(item: AgentInputItem): boolean;
    /**
     * 判断一条用户消息是否为「运行时注入的内部续跑」——不是用户发来的提问。
     *
     * 判据是两个标记**同时**成立：`isMeta`（不作为普通用户输入展示）与
     * `startsNewUserRequest === false`（延续当前 request，不是新回合）。缺一不可：
     *
     * - 只看 `startsNewUserRequest === false` 会误伤**排队的真实用户消息**——
     *   `rich-queue-manager` / `injectable-content` 给它们打这个标记是为了「回合中途注入、
     *   不重置请求级状态」，但它们确确实实是用户提问。
     * - 只看 `isMeta` 又太宽：通知注入（`buildNotificationInjectionInput`）、团队接管、
     *   agent-home 提醒、结构化输出续跑都带 isMeta，却各有自己的语义。
     *
     * 当前恰好命中两个生产方，都是运行时自己塞进去让模型接着干的：
     * `InputItemUtils.createErrorRecoveryInput`（截断续写 / 网络重试 / 流超时 / 模型降级）
     * 与 runner-factory 的 `'Please continue.'`。
     *
     * 用途是让「把用户输入当作新回合起点」的消费方（会话标题、外部 UserPromptSubmit hook）
     * 区分真实提问与内部机制——否则一条 3 次的恢复链会被当成 4 次用户提问。
     */
    static isInternalContinuationItem(item: AgentInputItem): boolean;
    /**
     * 检查是否为框架自动发送的队友消息（非用户主动输入）
     * 这类消息由 AgentTaskManager 在后台任务完成时自动生成
     */
    static isSystemTeammateMessage(item: AgentInputItem): boolean;
    /** 用户角色的压缩结果由写入方标记，普通用户粘贴的摘要也能带完整 XML。 */
    static isCompactBoundaryMessage(item: AgentInputItem): boolean;
    static isReplayRecoverableCompactMessage(item: AgentInputItem): item is UserMessageItem;
    static isCompactUserMessage(item: AgentInputItem): item is UserMessageItem;
    static isCompactEnvelopeMessage(item: AgentInputItem): item is UserMessageItem;
    private static hasCompactBoundaryContent;
    static isCompactContinuePromptMessage(item: AgentInputItem): item is UserMessageItem;
    private static hasTeammateMessageContent;
    protected static getUserMessageText(item: UserMessageItem): string;
}
//# sourceMappingURL=input-item-message-predicates.d.ts.map