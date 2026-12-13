export interface WecomChannelPerson extends Record<string, unknown> {
    id?: string;
    display_name?: string | null;
    display_name_status?: string;
}
export declare function describeWecomPerson(user: {
    userid?: string;
    aibotid?: string;
} | undefined): WecomChannelPerson;
export declare function describeRepliesAsUnsupported(): Record<string, unknown>;
export declare function describeWecomTime(timestamp: number | undefined): Record<string, unknown>;
export type WecomReplyState = 'unavailable' | 'empty' | 'not_synced' | 'available' | 'unsupported';
export declare function describeRepliesState(input: {
    status: WecomReplyState;
    count: number;
    hasMore?: boolean;
}): Record<string, unknown>;
