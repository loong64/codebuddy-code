/** Keep a single channel post readable while preserving room for a full page of results. */
export declare const WECOM_CHANNEL_ITEM_MAX_CHARS = 4000;
export declare function truncateWecomChannelContent(text: string, maxChars?: number): string;
