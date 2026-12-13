import { BuddyContextProvider } from '../buddy-context-provider-protocol.js';
import { EventProcessContext, EventProcessor } from '../event-protocol.js';
/**
 * 在每条上报事件上注入 Buddy 应用归属（`buddyId` / `buddyName`）。
 *
 * 注入是**兜底**语义，与 `UserinfoEventProcessor` / `ClientIpEventProcessor` 一致：
 * 事件已显式带值时不覆盖。这一点对会话内事件是必需的 —— 会话在创建时固化了
 * `buddyAppSnapshot`，续聊历史会话时全局选中的 Buddy 可能已经换了，此时调用方
 * 显式传入会话归属的 Buddy，不能被全局态覆盖。
 *
 * 两个字段成对写入：只要 provider 就绪就一起注入，避免出现「有 id 无 name」这类
 * BI 侧难以解释的半残行。
 */
export declare class BuddyEventProcessor implements EventProcessor {
    protected readonly provider?: BuddyContextProvider;
    process({ event }: EventProcessContext): Promise<void>;
}
