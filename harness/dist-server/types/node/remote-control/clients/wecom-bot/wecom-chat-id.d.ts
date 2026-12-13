/** Opaque, instance-scoped chat identity. Components are escaped; underscores are valid WeCom ids. */
export interface WecomChatTarget {
    instanceId: string;
    chatid: string;
    chattype: 'single' | 'group';
    userId: string;
}
export declare function createWecomChatId(target: WecomChatTarget): string;
export declare function parseWecomChatId(chatId: string): WecomChatTarget | undefined;
