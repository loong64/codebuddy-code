/** Official channel event types that are not new post/reply content. */
export type WecomTopicLifecycleEventType = 'topic_bot_join_leave' | 'topic_member_change' | 'topic_info_change' | 'feedback_event';
export interface WecomTopicLifecycleEvent {
    type: WecomTopicLifecycleEventType;
    topicId: string;
    msgid: string;
    userId: string;
    createTime: number;
    changeType?: number;
    infoType?: number;
    feedback?: {
        type?: number;
        id?: string;
        content?: string;
        inaccurateReasonList?: number[];
        postId?: string;
        replyId?: string;
    };
}
export declare function isWecomTopicLifecycleEventType(eventtype: string | undefined): eventtype is WecomTopicLifecycleEventType;
/** Keep every official channel event observable without turning metadata events into agent turns. */
export declare function parseWecomTopicLifecycleEvent(body: {
    msgid?: string;
    create_time?: number;
    topic_id?: string;
    from?: {
        userid?: string;
        aibotid?: string;
    };
    event?: {
        eventtype?: string;
        [key: string]: unknown;
    };
}): WecomTopicLifecycleEvent | undefined;
