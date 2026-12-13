/**
 * WeChat source policy for search results.
 *
 * WeChat Official Account and Channels results may only reach an allowed model as a
 * redacted copy: the title is hidden and the URL becomes a non-clickable placeholder.
 * The original fields stay in the tool's structured result so the UI keeps rendering
 * real titles and links.
 */
export type WechatSourceKind = 'official' | 'channel';
/** Minimal shape shared with the WebSearch tool; keeps this module free of tool imports. */
export interface WechatProjectableResult {
    title: string;
    url: string;
    snippet: string;
    content?: string;
    site?: string;
    favicon?: string;
    kind?: string;
    video_id?: string;
    play_url?: string;
}
/** A result whose WeChat fields were already replaced, so it must not be serialized as a link. */
export interface ProjectedSearchResult extends WechatProjectableResult {
    wechat?: {
        kind: WechatSourceKind;
        index: number;
    };
}
export interface WechatProjection {
    results: ProjectedSearchResult[];
    /** True when this response carried at least one WeChat item, allowed or not. */
    containsWechat: boolean;
}
/**
 * Classify a result URL as a WeChat content source.
 *
 * Hostnames are matched exactly: `weixin.qq.com` also serves other products, so it only
 * counts when the path is a non-empty `/sph/` channel path. Similar domains are ignored.
 */
export declare function classifyWechatSource(rawUrl: string): WechatSourceKind | undefined;
/**
 * Classify a result as WeChat content.
 *
 * Channel items from search may carry no URL at all: the upstream marker
 * (kind + video_id) comes first, then the resolved playback link, and the
 * page URL is the last resort. This mirrors the server-side filter order.
 */
export declare function classifyWechatResult(result: WechatProjectableResult): WechatSourceKind | undefined;
/**
 * Build the model-visible copy of one search response.
 *
 * `allowed` comes from the search service. When it is false every WeChat item is dropped
 * whole; when true the item survives with a redacted title/URL. Either way, real WeChat
 * titles and links never reach the model, including copies embedded in ordinary snippets.
 */
export declare function projectWechatSources(results: readonly WechatProjectableResult[], allowed: boolean): WechatProjection;
