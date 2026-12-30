/**
 * WeComChannel tool.
 *
 * Lets the agent read channel (频道) context that the inbound event does not carry:
 * which channels the bot joined, all posts of a channel, and all replies under a post.
 * Content is pulled through WecomTopicApi, which uses the official HTTPS or
 * long-connection channel commands for the configured API mode. Replying to an
 * existing post happens through WeComReply.
 */
import type { Session } from '../../vendor/cbc-core/node/index.js';
import type { RunContext } from '../../vendor/cbc-shared/node/index.js';
import { z } from 'zod';
import { type WecomChannelOutboxRequest } from '../remote-control/clients/wecom-bot/wecom-outbox';
import { BaseTool } from './base-tool';
import { Tool, type ToolResult } from './tool-protocol';
export declare const WECOM_SEARCH_ALL_LIMITS: {
    readonly maxSearchPages: 12;
    readonly maxIndexingPolls: 3;
    readonly maxChannelsPerPage: 50;
    readonly maxTotalChannels: 30;
    readonly maxResultPagesPerChannel: 10;
    readonly maxTotalRequests: 60;
};
export declare const WECOM_REPLY_FETCH_CONCURRENCY = 5;
/**
 * Immutable Zod input schema kept separate from `tool.parameters`, because
 * `ToolManager` mutates `tool.parameters` in-place to plain JSON Schema at startup.
 */
declare const wecomChannelInputSchema: z.ZodObject<{
    action: z.ZodEnum<["channels", "channel", "members", "posts", "post", "replies", "reply", "search", "search_all", "search_results", "chat_record", "download_attachment", "read_attachment", "upload_media", "publish_file", "send_post", "send_reply", "post_emoji", "get_compat_sync", "set_compat_sync", "recent_events", "event_cursor", "cleanup_local_test"]>;
    chat_id: z.ZodOptional<z.ZodString>;
    topic_id: z.ZodOptional<z.ZodString>;
    topic_ids: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    post_id: z.ZodOptional<z.ZodString>;
    post_ids: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    reply_ids: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    keywords: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    topic_keywords: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    creators: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    job_id: z.ZodOptional<z.ZodString>;
    chat_record_id: z.ZodOptional<z.ZodString>;
    attachment_name: z.ZodOptional<z.ZodString>;
    attachment_placeholder: z.ZodOptional<z.ZodString>;
    output_path: z.ZodOptional<z.ZodString>;
    file_path: z.ZodOptional<z.ZodString>;
    media_type: z.ZodOptional<z.ZodEnum<["file", "image", "voice", "video"]>>;
    media_id: z.ZodOptional<z.ZodString>;
    media_ids: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    inline_files: z.ZodOptional<z.ZodArray<z.ZodObject<{
        placeholder: z.ZodString;
        media_id: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        placeholder: string;
        media_id: string;
    }, {
        placeholder: string;
        media_id: string;
    }>, "many">>;
    parent_reply_id: z.ZodOptional<z.ZodString>;
    feedback_id: z.ZodOptional<z.ZodString>;
    stop_compat_from_channel: z.ZodOptional<z.ZodBoolean>;
    begin_time: z.ZodOptional<z.ZodNumber>;
    end_time: z.ZodOptional<z.ZodNumber>;
    content: z.ZodOptional<z.ZodString>;
    mention_user_id: z.ZodOptional<z.ZodString>;
    emoji_type: z.ZodOptional<z.ZodNumber>;
    emoji_action: z.ZodOptional<z.ZodEnum<["add", "remove"]>>;
    limit: z.ZodOptional<z.ZodNumber>;
    cursor: z.ZodOptional<z.ZodString>;
    event_cursor: z.ZodOptional<z.ZodNumber>;
    file_paths: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    sort: z.ZodOptional<z.ZodEnum<["oldest", "newest"]>>;
}, "strip", z.ZodTypeAny, {
    action: "search" | "channel" | "channels" | "members" | "post" | "reply" | "posts" | "replies" | "search_all" | "search_results" | "chat_record" | "download_attachment" | "read_attachment" | "upload_media" | "publish_file" | "send_post" | "send_reply" | "post_emoji" | "get_compat_sync" | "set_compat_sync" | "recent_events" | "event_cursor" | "cleanup_local_test";
    sort?: "oldest" | "newest" | undefined;
    content?: string | undefined;
    cursor?: string | undefined;
    limit?: number | undefined;
    file_path?: string | undefined;
    keywords?: string[] | undefined;
    chat_id?: string | undefined;
    post_id?: string | undefined;
    topic_id?: string | undefined;
    begin_time?: number | undefined;
    end_time?: number | undefined;
    media_id?: string | undefined;
    parent_reply_id?: string | undefined;
    emoji_type?: number | undefined;
    file_paths?: string[] | undefined;
    inline_files?: {
        placeholder: string;
        media_id: string;
    }[] | undefined;
    event_cursor?: number | undefined;
    topic_ids?: string[] | undefined;
    post_ids?: string[] | undefined;
    reply_ids?: string[] | undefined;
    topic_keywords?: string[] | undefined;
    creators?: string[] | undefined;
    job_id?: string | undefined;
    chat_record_id?: string | undefined;
    attachment_name?: string | undefined;
    attachment_placeholder?: string | undefined;
    output_path?: string | undefined;
    media_type?: "file" | "image" | "video" | "voice" | undefined;
    media_ids?: string[] | undefined;
    feedback_id?: string | undefined;
    stop_compat_from_channel?: boolean | undefined;
    mention_user_id?: string | undefined;
    emoji_action?: "add" | "remove" | undefined;
}, {
    action: "search" | "channel" | "channels" | "members" | "post" | "reply" | "posts" | "replies" | "search_all" | "search_results" | "chat_record" | "download_attachment" | "read_attachment" | "upload_media" | "publish_file" | "send_post" | "send_reply" | "post_emoji" | "get_compat_sync" | "set_compat_sync" | "recent_events" | "event_cursor" | "cleanup_local_test";
    sort?: "oldest" | "newest" | undefined;
    content?: string | undefined;
    cursor?: string | undefined;
    limit?: number | undefined;
    file_path?: string | undefined;
    keywords?: string[] | undefined;
    chat_id?: string | undefined;
    post_id?: string | undefined;
    topic_id?: string | undefined;
    begin_time?: number | undefined;
    end_time?: number | undefined;
    media_id?: string | undefined;
    parent_reply_id?: string | undefined;
    emoji_type?: number | undefined;
    file_paths?: string[] | undefined;
    inline_files?: {
        placeholder: string;
        media_id: string;
    }[] | undefined;
    event_cursor?: number | undefined;
    topic_ids?: string[] | undefined;
    post_ids?: string[] | undefined;
    reply_ids?: string[] | undefined;
    topic_keywords?: string[] | undefined;
    creators?: string[] | undefined;
    job_id?: string | undefined;
    chat_record_id?: string | undefined;
    attachment_name?: string | undefined;
    attachment_placeholder?: string | undefined;
    output_path?: string | undefined;
    media_type?: "file" | "image" | "video" | "voice" | undefined;
    media_ids?: string[] | undefined;
    feedback_id?: string | undefined;
    stop_compat_from_channel?: boolean | undefined;
    mention_user_id?: string | undefined;
    emoji_action?: "add" | "remove" | undefined;
}>;
type WecomChannelToolInput = z.infer<typeof wecomChannelInputSchema>;
export declare class WeComChannelTool extends BaseTool implements Tool {
    name: string;
    description: string;
    needsApproval: boolean;
    /**
     * Available whenever a WeCom bot is connected locally OR a host process is serving
     * the WeCom outbox (for headless Web UI / Agent Home job workers).
     * Always disabled on WorkBuddy Desktop.
     */
    isEnabled: () => boolean;
    private hasLocalConnection;
    private static readonly WORKSPACE_ACTIONS;
    parameters: z.ZodObject<{
        action: z.ZodEnum<["channels", "channel", "members", "posts", "post", "replies", "reply", "search", "search_all", "search_results", "chat_record", "download_attachment", "read_attachment", "upload_media", "publish_file", "send_post", "send_reply", "post_emoji", "get_compat_sync", "set_compat_sync", "recent_events", "event_cursor", "cleanup_local_test"]>;
        chat_id: z.ZodOptional<z.ZodString>;
        topic_id: z.ZodOptional<z.ZodString>;
        topic_ids: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        post_id: z.ZodOptional<z.ZodString>;
        post_ids: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        reply_ids: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        keywords: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        topic_keywords: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        creators: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        job_id: z.ZodOptional<z.ZodString>;
        chat_record_id: z.ZodOptional<z.ZodString>;
        attachment_name: z.ZodOptional<z.ZodString>;
        attachment_placeholder: z.ZodOptional<z.ZodString>;
        output_path: z.ZodOptional<z.ZodString>;
        file_path: z.ZodOptional<z.ZodString>;
        media_type: z.ZodOptional<z.ZodEnum<["file", "image", "voice", "video"]>>;
        media_id: z.ZodOptional<z.ZodString>;
        media_ids: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        inline_files: z.ZodOptional<z.ZodArray<z.ZodObject<{
            placeholder: z.ZodString;
            media_id: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            placeholder: string;
            media_id: string;
        }, {
            placeholder: string;
            media_id: string;
        }>, "many">>;
        parent_reply_id: z.ZodOptional<z.ZodString>;
        feedback_id: z.ZodOptional<z.ZodString>;
        stop_compat_from_channel: z.ZodOptional<z.ZodBoolean>;
        begin_time: z.ZodOptional<z.ZodNumber>;
        end_time: z.ZodOptional<z.ZodNumber>;
        content: z.ZodOptional<z.ZodString>;
        mention_user_id: z.ZodOptional<z.ZodString>;
        emoji_type: z.ZodOptional<z.ZodNumber>;
        emoji_action: z.ZodOptional<z.ZodEnum<["add", "remove"]>>;
        limit: z.ZodOptional<z.ZodNumber>;
        cursor: z.ZodOptional<z.ZodString>;
        event_cursor: z.ZodOptional<z.ZodNumber>;
        file_paths: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        sort: z.ZodOptional<z.ZodEnum<["oldest", "newest"]>>;
    }, "strip", z.ZodTypeAny, {
        action: "search" | "channel" | "channels" | "members" | "post" | "reply" | "posts" | "replies" | "search_all" | "search_results" | "chat_record" | "download_attachment" | "read_attachment" | "upload_media" | "publish_file" | "send_post" | "send_reply" | "post_emoji" | "get_compat_sync" | "set_compat_sync" | "recent_events" | "event_cursor" | "cleanup_local_test";
        sort?: "oldest" | "newest" | undefined;
        content?: string | undefined;
        cursor?: string | undefined;
        limit?: number | undefined;
        file_path?: string | undefined;
        keywords?: string[] | undefined;
        chat_id?: string | undefined;
        post_id?: string | undefined;
        topic_id?: string | undefined;
        begin_time?: number | undefined;
        end_time?: number | undefined;
        media_id?: string | undefined;
        parent_reply_id?: string | undefined;
        emoji_type?: number | undefined;
        file_paths?: string[] | undefined;
        inline_files?: {
            placeholder: string;
            media_id: string;
        }[] | undefined;
        event_cursor?: number | undefined;
        topic_ids?: string[] | undefined;
        post_ids?: string[] | undefined;
        reply_ids?: string[] | undefined;
        topic_keywords?: string[] | undefined;
        creators?: string[] | undefined;
        job_id?: string | undefined;
        chat_record_id?: string | undefined;
        attachment_name?: string | undefined;
        attachment_placeholder?: string | undefined;
        output_path?: string | undefined;
        media_type?: "file" | "image" | "video" | "voice" | undefined;
        media_ids?: string[] | undefined;
        feedback_id?: string | undefined;
        stop_compat_from_channel?: boolean | undefined;
        mention_user_id?: string | undefined;
        emoji_action?: "add" | "remove" | undefined;
    }, {
        action: "search" | "channel" | "channels" | "members" | "post" | "reply" | "posts" | "replies" | "search_all" | "search_results" | "chat_record" | "download_attachment" | "read_attachment" | "upload_media" | "publish_file" | "send_post" | "send_reply" | "post_emoji" | "get_compat_sync" | "set_compat_sync" | "recent_events" | "event_cursor" | "cleanup_local_test";
        sort?: "oldest" | "newest" | undefined;
        content?: string | undefined;
        cursor?: string | undefined;
        limit?: number | undefined;
        file_path?: string | undefined;
        keywords?: string[] | undefined;
        chat_id?: string | undefined;
        post_id?: string | undefined;
        topic_id?: string | undefined;
        begin_time?: number | undefined;
        end_time?: number | undefined;
        media_id?: string | undefined;
        parent_reply_id?: string | undefined;
        emoji_type?: number | undefined;
        file_paths?: string[] | undefined;
        inline_files?: {
            placeholder: string;
            media_id: string;
        }[] | undefined;
        event_cursor?: number | undefined;
        topic_ids?: string[] | undefined;
        post_ids?: string[] | undefined;
        reply_ids?: string[] | undefined;
        topic_keywords?: string[] | undefined;
        creators?: string[] | undefined;
        job_id?: string | undefined;
        chat_record_id?: string | undefined;
        attachment_name?: string | undefined;
        attachment_placeholder?: string | undefined;
        output_path?: string | undefined;
        media_type?: "file" | "image" | "video" | "voice" | undefined;
        media_ids?: string[] | undefined;
        feedback_id?: string | undefined;
        stop_compat_from_channel?: boolean | undefined;
        mention_user_id?: string | undefined;
        emoji_action?: "add" | "remove" | undefined;
    }>;
    execute(input: WecomChannelToolInput, context?: RunContext<Session>): Promise<ToolResult>;
    executeFromOutbox(request: WecomChannelOutboxRequest): Promise<ToolResult>;
    private executeLocal;
    private resolveTopicRoute;
    /** If the bot joined exactly one channel, use it instead of forcing the model to repeat the id. */
    private resolveOnlyJoinedChannel;
    /** Complete the official two-step search in one action with explicit budgets and cancellation. */
    private searchAll;
    /** Read back a write so a 200 with missing media is an explicit tool failure. */
    private verifyPublishedFiles;
    /**
     * Prefer the connected bot that owns `chatId` when multiple bots are active;
     * otherwise fall back to any connected client with channel API support.
     */
    private resolveApi;
}
export {};
