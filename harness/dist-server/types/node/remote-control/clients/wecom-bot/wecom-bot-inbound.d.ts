/**
 * Sync peek of aibot_msg_callback text so the bridge can route (permission / slash)
 * and open a stream before media download awaits.
 */
import { type ResolveWecomInboundHookOptions } from './wecom-bot-inbound-hook';
import type { WecomBotMediaFilePayload, WecomBotMsgCallback, WecomBotQuoteContent } from './wecom-bot-types';
export declare function extractWecomFileName(file: WecomBotMediaFilePayload | undefined): string | undefined;
export declare function hasWecomQuoteContent(quote: WecomBotQuoteContent | undefined): boolean;
export declare function peekWecomCallbackText(body: WecomBotMsgCallback['body']): string;
export declare function composeWecomPrompt(text: string, mediaFiles: string[]): string;
export interface WecomInboundLogger {
    info(message: string): void;
    warn(message: string): void;
}
export interface WecomExtractedContent {
    text: string;
    mediaFiles: string[];
    quoteText?: string;
    errors?: string[];
    /** True when the configured raw-message hook threw / timed out / rejected (fail-closed). */
    hookFailed?: boolean;
}
export interface ExtractWecomCallbackOptions extends ResolveWecomInboundHookOptions {
    botId?: string;
    reqId?: string;
}
export declare function extractWecomCallbackContent(body: WecomBotMsgCallback['body'], logger?: WecomInboundLogger, hookOptions?: ExtractWecomCallbackOptions): Promise<WecomExtractedContent>;
