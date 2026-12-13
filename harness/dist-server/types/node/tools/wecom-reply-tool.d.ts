/**
 * WeComReply Tool
 *
 * Allows the AI to send replies back to WeCom (企业微信) users via the WecomBotChannelBridge.
 * Dynamically enabled/disabled based on WeCom connection status.
 * Supports multiple client instances — any connected instance enables the tool.
 *
 * Supports:
 *   - text: plain markdown text
 *   - image_url: image URL (data: or http:) to upload and send
 *   - file_path: local file path to upload and send
 *   - file_url: remote file URL to download and send
 */
import type { Session } from '../../vendor/cbc-core/node/index.js';
import type { RunContext } from '../../vendor/cbc-shared/node/index.js';
import { z } from 'zod';
import { BaseTool } from './base-tool';
import { Tool, type ToolResult } from './tool-protocol';
export declare class WecomReplyTool extends BaseTool implements Tool {
    name: string;
    description: string;
    needsApproval: boolean;
    /**
     * Enabled when this process holds a connected WeCom client, or a host process
     * that does is serving the outbox (job workers never hold the bot connection).
     */
    isEnabled: () => boolean;
    private hasLocalConnection;
    private hasOutboxHost;
    /** 本进程发（持有 bot 连接）或交给宿主进程代发（job worker），都走同一套出站实现。 */
    private send;
    private resultToToolResult;
    parameters: z.ZodObject<{
        chat_id: z.ZodString;
        text: z.ZodOptional<z.ZodString>;
        image_url: z.ZodOptional<z.ZodString>;
        file_path: z.ZodOptional<z.ZodString>;
        file_url: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        chat_id: string;
        text?: string | undefined;
        file_path?: string | undefined;
        image_url?: string | undefined;
        file_url?: string | undefined;
    }, {
        chat_id: string;
        text?: string | undefined;
        file_path?: string | undefined;
        image_url?: string | undefined;
        file_url?: string | undefined;
    }>;
    execute(input: {
        chat_id: string;
        text?: string;
        image_url?: string;
        file_path?: string;
        file_url?: string;
    }, context?: RunContext<Session>): Promise<ToolResult>;
    private getBridge;
}
