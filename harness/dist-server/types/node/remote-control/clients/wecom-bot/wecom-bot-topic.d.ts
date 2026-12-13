/**
 * WeCom AI Bot channel (频道) support.
 *
 * Channel content is available through two mutually exclusive transports: URL
 * callbacks use the HTTPS endpoints below, while long connections use the
 * aibot_topic_* WebSocket commands. Both are exposed through WecomTopicApi so
 * tools and inbound replies work with either configured API mode.
 *
 * Docs (灰度中): 频道接收与发送 → 使用 URL 回调 / 使用长连接.
 */
import { type WecomBotEventCallback } from './wecom-bot-types';
export type WecomTopicEventKind = 'post' | 'reply' | 'at_bot';
/** Normalized channel event the bridge consumes. */
export interface WecomTopicEvent {
    kind: WecomTopicEventKind;
    msgid: string;
    topicId: string;
    postId: string;
    /** Present for reply events, and for @ inside a reply. */
    replyId?: string;
    /** Author / operator userid. Bot-originated events never reach this type. */
    userId: string;
    createTime: number;
}
/** Whether the frame is one of the channel content events we may consume. */
export declare function isWecomTopicContentEventType(eventtype: string | undefined): boolean;
export type ParsedTopicEvent = {
    ok: true;
    event: WecomTopicEvent;
} | {
    ok: false;
    reason: string;
};
/**
 * Normalize a channel event frame body.
 *
 * Only *new* posts / replies (`type === 1`) are consumed; updates and deletions
 * are ignored. Events from a bot (`from.aibotid`) are dropped: our own replies
 * come back as `topic_reply_event`, consuming them would make the agent answer
 * itself forever.
 */
export declare function parseWecomTopicEvent(body: WecomBotEventCallback['body']): ParsedTopicEvent;
/**
 * Same content can be announced by more than one event (a post that @s the bot
 * yields `topic_event` and `topic_at_bot`). Key identifies the content, not the event.
 */
export declare function wecomTopicContentKey(event: Pick<WecomTopicEvent, 'topicId' | 'postId' | 'replyId'>): string;
export interface WecomTopicUser {
    type?: number;
    userid?: string;
    aibotid?: string;
    botid?: string;
}
export interface WecomTopicChannel {
    topic_id?: string;
    topic_name?: string;
    topic_desc?: string;
    /** 0 公开 / 1 私有 */
    permission?: number;
    create_time?: number;
    creator?: WecomTopicUser;
}
export interface WecomTopicSearchOptions {
    keywordList?: string[];
    topicIdList?: string[];
    topicKeywordList?: string[];
    creatorList?: WecomTopicUser[];
    beginTime?: number;
    endTime?: number;
    limit?: number;
    cursor?: string;
}
export interface WecomTopicSearchHit {
    post_id?: string;
    brief_content?: string;
    reply_list?: Array<{
        reply_id?: string;
        brief_content?: string;
    }>;
}
export interface WecomTopicChatRecord {
    status?: number;
    msgtype?: string;
    merged_msg?: {
        msg_item?: Array<{
            from?: {
                type?: number;
                id?: string;
                name?: string;
            };
            send_time?: number;
            msgtype?: string;
            text?: {
                content?: string;
            };
            [key: string]: unknown;
        }>;
    };
}
export interface WecomTopicItem {
    post_id?: string;
    reply_id?: string;
    parent_reply_id?: string;
    creator?: WecomTopicUser;
    /** Some long-connection response examples use creator_info for the same shape. */
    creator_info?: WecomTopicUser;
    create_time?: number;
    is_recalled?: boolean;
    is_modified?: boolean;
    modify_time?: number;
    content?: string;
    inline_file_list?: Array<WecomTopicAttachment>;
    inline_mention_list?: Array<{
        placeholder?: string;
        member?: WecomTopicUser;
    }>;
    inline_chat_record_list?: Array<{
        placeholder?: string;
        chat_record_id?: string;
    }>;
    image_list?: Array<WecomTopicAttachment>;
    emoji_list?: Array<{
        emoji_type?: number;
        user_list?: WecomTopicUser[];
    }>;
}
export interface WecomTopicAttachment {
    placeholder?: string;
    file_name?: string;
    download_url?: string;
    cookie_name?: string;
    cookie_value?: string;
}
export interface WecomTopicPublishOptions {
    parentReplyId?: string;
    mentionUserId?: string;
    inlineFiles?: Array<{
        placeholder: string;
        media_id: string;
    }>;
    images?: Array<{
        media_id: string;
    }>;
    feedbackId?: string;
}
export declare class WecomTopicApiError extends Error {
    readonly errcode: number;
    constructor(errcode: number, message: string);
}
/** 682004: the enterprise has not been enabled for the (灰度) channel capability. */
export declare const WECOM_TOPIC_ERRCODE_NOT_GRAY = 682004;
export interface WecomTopicApiDeps {
    fetch?: typeof fetch;
    now?: () => number;
    baseUrl?: string;
    sendFrame?: (frame: WecomTopicWsFrame) => Promise<WecomTopicWsResponse>;
}
interface WecomTopicWsFrame {
    cmd: string;
    headers: {
        req_id: string;
    };
    body: Record<string, unknown>;
}
interface WecomTopicWsResponse {
    body?: Record<string, unknown>;
    errcode?: number;
    errmsg?: string;
}
export declare class WecomTopicApi {
    private readonly credentials;
    private token?;
    private tokenInflight?;
    private readonly fetchFn;
    private readonly now;
    private readonly baseUrl;
    private readonly sendFrameFn?;
    private readonly transport;
    constructor(credentials: {
        botId: string;
        secret: string;
    }, deps?: WecomTopicApiDeps);
    /** Channels this bot has joined (paginated). */
    listChannels(opts?: {
        limit?: number;
        cursor?: string;
    }): Promise<{
        channels: WecomTopicChannel[];
        hasMore: boolean;
        nextCursor?: string;
    }>;
    /** Fetch channel details by id; without ids this walks the joined-channel list. */
    getChannels(topicIds?: string[]): Promise<WecomTopicChannel[]>;
    /** Members and bots of one channel (paginated). */
    listMembers(topicId: string, opts?: {
        limit?: number;
        cursor?: string;
    }): Promise<{
        members: WecomTopicUser[];
        hasMore: boolean;
        nextCursor?: string;
    }>;
    /** All posts of a channel (paginated); without a cursor the newest/oldest end is returned. */
    listPosts(topicId: string, opts?: {
        limit?: number;
        cursor?: string;
        sort?: 'oldest' | 'newest';
        beginTime?: number;
        endTime?: number;
    }): Promise<{
        posts: WecomTopicItem[];
        hasMore: boolean;
        nextCursor?: string;
    }>;
    /** All replies under a post (paginated). */
    listReplies(topicId: string, postId: string, opts?: {
        limit?: number;
        cursor?: string;
        sort?: 'oldest' | 'newest';
    }): Promise<{
        replies: WecomTopicItem[];
        hasMore: boolean;
        nextCursor?: string;
    }>;
    getPost(topicId: string, postId: string): Promise<WecomTopicItem | undefined>;
    /** Exact post lookup for a bounded list of ids. */
    getPosts(topicId: string, postIds: string[]): Promise<WecomTopicItem[]>;
    getReply(topicId: string, postId: string, replyId: string): Promise<WecomTopicItem | undefined>;
    /** Exact reply lookup for a bounded list of ids. */
    getReplies(topicId: string, postId: string, replyIds: string[]): Promise<WecomTopicItem[]>;
    /** Step 1 of search: resolve keywords to a job id and matching channels. */
    search(opts: WecomTopicSearchOptions): Promise<{
        jobId: string;
        channels: Array<{
            topic_id?: string;
        }>;
        hasMore: boolean;
        nextCursor?: string;
    }>;
    /** Step 2 of search: fetch post/reply hits and plain-text briefs in one channel. */
    getSearchResults(jobId: string, topicId: string, opts?: {
        limit?: number;
        cursor?: string;
    }): Promise<{
        results: WecomTopicSearchHit[];
        hasMore: boolean;
        nextCursor?: string;
    }>;
    /** Publish a new post without an inbound @ event. Long text is split into posts. */
    sendPost(topicId: string, content: string, options?: WecomTopicPublishOptions): Promise<string[]>;
    /** Reply to a post or a nested reply, with optional mentions, file/image media and feedback id. */
    sendReplyWithOptions(topicId: string, postId: string, content: string, options?: WecomTopicPublishOptions): Promise<string[]>;
    /** Add or remove a reaction on a post or reply. */
    postEmoji(topicId: string, postId: string, emojiType: number, action: 0 | 1, replyId?: string): Promise<void>;
    /**
     * Reply under a post; `parentReplyId` threads under an existing reply. Long text is split.
     * `mentionUserId` @-mentions that member in the first chunk: channels have no
     * interactive card / popup, so an @ is the only way to signal the addressed person.
     */
    sendReply(topicId: string, postId: string, content: string, parentReplyId?: string, mentionUserId?: string): Promise<void>;
    /** Read a forwarded chat record using the transport for the selected API mode. */
    getChatRecord(topicId: string, postId: string, chatRecordId: string): Promise<WecomTopicChatRecord>;
    private call;
    private callWs;
    private getToken;
    private fetchToken;
    private post;
}
/** Split reply text into chunks the API accepts, preferring line breaks. */
export declare function splitWecomTopicReply(content: string): string[];
/** Turn placeholder markdown into plain readable text for the model. */
export declare function renderWecomTopicContent(item: WecomTopicItem | undefined): string;
export interface WecomTopicPromptInput {
    kind: WecomTopicEventKind;
    topicId: string;
    postId: string;
    replyId?: string;
    userId: string;
    /** Content of the new item (post body, or reply body). */
    content: string;
    /** For replies: the post they hang under, for context. */
    postContent?: string;
}
/** Prompt body of the <channel> event: what happened + how to respond. */
export declare function buildWecomTopicPrompt(input: WecomTopicPromptInput): string;
export {};
