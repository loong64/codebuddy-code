/**
 * 企微聊天与智能体 / 独立会话的持久映射（channels/wecom/conversations/<hash>.json）。
 *
 * 设计要点：
 * - 按 (instanceId, chatId, target) 隔离：target 为 `dedicated` 或 `agent:<agentId>`。
 *   同一个企微聊天在 A -> B -> A 切换时各自保留独立历史，不同聊天（或不同机器人）
 *   绝不串线；也不复用 Web 端智能体的 primaryJobId。
 * - 一个 key 一个文件，原子写 + 跨进程目录锁（同进程排队 + mkdir/pid 锁），
 *   确保并发首次消息和进程重启后都不会重复起会话或覆盖新映射。
 * - 只负责映射生命周期；resetWecomConversation 只删映射，绝不删旧 job。
 */
export interface WecomConversationKey {
    homeDir: string;
    instanceId: string;
    chatId: string;
    /** 缺省表示 dedicated 独立会话。 */
    agentId?: string;
}
export interface WecomConversationRecord {
    version: 1;
    key: string;
    instanceId: string;
    chatId: string;
    target: string;
    jobId: string;
    createdAt: number;
    updatedAt: number;
}
export declare function wecomConversationsDir(homeDir?: string): string;
export declare function buildWecomConversationKey(input: Pick<WecomConversationKey, 'instanceId' | 'chatId' | 'agentId'>): {
    key: string;
    target: string;
};
/** 同 key 串行互斥（进程内 Promise 链 + 跨进程 mkdir/pid 锁）。 */
export declare function withWecomConversationLock<T>(input: WecomConversationKey, task: () => Promise<T>): Promise<T>;
export declare function getWecomConversation(input: WecomConversationKey): WecomConversationRecord | undefined;
export declare function setWecomConversation(input: WecomConversationKey, jobId: string, now?: () => number): WecomConversationRecord;
export declare function deleteWecomConversation(input: WecomConversationKey): Promise<boolean>;
/**
 * 重置企微会话映射（供 `/new` 使用）：与创建共用同一把锁。
 * 只移除映射，绝不删除旧 job。
 */
export declare function resetWecomConversation(input: WecomConversationKey): Promise<boolean>;
