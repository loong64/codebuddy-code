import { AuthenticationManager } from '../../workspace/authentication/lib/common/index.js';
import { Session } from '../../vendor/cbc-core/node/index.js';
import { type FunctionCallItem } from '../../vendor/cbc-shared/node/index.js';
import { ToolNames } from '../../vendor/cbc-shared/node/index.js';
import { AbTestService, ClientInfoProvider, ProductManager } from '../../workspace/product/lib/common/index.js';
import { Logger } from '../../workspace/telemetry/lib/common/index.js';
import type { RunContext } from '@openai/agents';
import { z } from 'zod';
import { CustomHeadersProvider } from '../http';
import { ThreatDomainChecker } from '../sandbox-cli/threat-domain-checker';
import { SettingsManager } from '../settings';
import type { SandboxTelemetryReporter as ISandboxTelemetryReporter } from '../telemetry/sandbox-telemetry-protocol';
import { BaseTool } from './base-tool';
import { Tool, ToolCallArgumentRenderer, ToolResult } from './tool-protocol';
declare const WebSearchParameters: z.ZodObject<{
    mode: z.ZodUnion<[z.ZodLiteral<"lite">, z.ZodLiteral<"deep">]>;
    query: z.ZodOptional<z.ZodString>;
    task: z.ZodOptional<z.ZodString>;
    result_type: z.ZodOptional<z.ZodEnum<["web", "image"]>>;
    count: z.ZodOptional<z.ZodNumber>;
    allowed_domains: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    blocked_domains: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    freshness: z.ZodOptional<z.ZodString>;
    wechat_source: z.ZodOptional<z.ZodEnum<["article", "channel"]>>;
    wechat_account_name: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    mode: "lite" | "deep";
    count?: number | undefined;
    task?: string | undefined;
    query?: string | undefined;
    result_type?: "image" | "web" | undefined;
    allowed_domains?: string[] | undefined;
    blocked_domains?: string[] | undefined;
    freshness?: string | undefined;
    wechat_source?: "article" | "channel" | undefined;
    wechat_account_name?: string | undefined;
}, {
    mode: "lite" | "deep";
    count?: number | undefined;
    task?: string | undefined;
    query?: string | undefined;
    result_type?: "image" | "web" | undefined;
    allowed_domains?: string[] | undefined;
    blocked_domains?: string[] | undefined;
    freshness?: string | undefined;
    wechat_source?: "article" | "channel" | undefined;
    wechat_account_name?: string | undefined;
}>;
interface SearchResult {
    title: string;
    url: string;
    snippet: string;
    site?: string;
    favicon?: string;
    /**
     * 视频号正文（ASR 语音转写 + OCR 画面文字拼接），网页结果为空。
     *
     * 有值时替代 snippet 进入模型上下文。
     */
    content?: string;
    /** 视频号播放链接。仅 UI 渲染使用，禁止拼入给模型的文本。 */
    play_url?: string;
    /** 视频号封面。仅 UI 使用。 */
    cover_url?: string;
    /** 视频号作者昵称。仅 UI 使用。 */
    author_name?: string;
    /** 视频号时长（毫秒）。仅 UI 使用。 */
    duration_ms?: number;
    /** 条目类型：video 为视频号结果。 */
    kind?: string;
    /** 视频号 export id；微信信源识别优先用它，缺失时退回 play_url / url。 */
    video_id?: string;
}
interface ImageSearchResult {
    url: string;
    thumbnailUrl?: string;
    thumbnailWidth?: number;
    thumbnailHeight?: number;
    title?: string;
    description?: string;
    siteName?: string;
    sourceUrl?: string;
    width?: number;
    height?: number;
    localPath?: string;
}
/**
 * 结构化结果，经 ACP `_meta['codebuddy.ai/rawResponse']` 透传给 UI renderer。
 *
 * content 字段承载的 markdown 是给模型读的，site/favicon 这类展示字段在其中无处安放，
 * 因此结果同时以结构化形态透出，避免 UI 侧靠正则反解析 markdown 而丢失字段。
 * 字段与 agent-craft-core 的 WebSearchToolResult 对齐。文搜图额外带 images[].localPath，deep 模式额外带 synthesis。
 */
export interface WebSearchToolResultPayload {
    type: 'web_search_tool_result';
    query: string;
    searchType: 'text2text' | 'text2image';
    provider: string;
    results: SearchResult[];
    images: ImageSearchResult[];
    totalResults: number;
    responseTimeMs: number;
    mode: 'lite' | 'deep';
    synthesis?: string;
}
export declare class WebSearchTool extends BaseTool implements Tool {
    protected readonly productManager: ProductManager;
    protected readonly authenticationManager: AuthenticationManager;
    protected readonly clientInfoProvider: ClientInfoProvider;
    protected readonly settingsManager: SettingsManager;
    protected readonly customHeadersProvider: CustomHeadersProvider;
    protected readonly logger: Logger;
    protected readonly abTestService?: AbTestService;
    protected readonly threatDomainChecker?: ThreatDomainChecker;
    protected readonly sandboxTelemetryReporter?: ISandboxTelemetryReporter;
    private readonly WEB_SEARCH_API_PATH;
    private readonly DEEP_SEARCH_API_PATH;
    private readonly WEB_SEARCH_TIMEOUT_MS;
    name: ToolNames;
    isConcurrencySafe(input: unknown): boolean;
    resolveSensitiveEgress(input: z.infer<typeof WebSearchParameters>): {
        source: "web-search";
        inspectionContent: string;
        destinationKey: string;
    } | undefined;
    parameters: z.ZodObject<{
        mode: z.ZodUnion<[z.ZodLiteral<"lite">, z.ZodLiteral<"deep">]>;
        query: z.ZodOptional<z.ZodString>;
        task: z.ZodOptional<z.ZodString>;
        result_type: z.ZodOptional<z.ZodEnum<["web", "image"]>>;
        count: z.ZodOptional<z.ZodNumber>;
        allowed_domains: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        blocked_domains: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        freshness: z.ZodOptional<z.ZodString>;
        wechat_source: z.ZodOptional<z.ZodEnum<["article", "channel"]>>;
        wechat_account_name: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        mode: "lite" | "deep";
        count?: number | undefined;
        task?: string | undefined;
        query?: string | undefined;
        result_type?: "image" | "web" | undefined;
        allowed_domains?: string[] | undefined;
        blocked_domains?: string[] | undefined;
        freshness?: string | undefined;
        wechat_source?: "article" | "channel" | undefined;
        wechat_account_name?: string | undefined;
    }, {
        mode: "lite" | "deep";
        count?: number | undefined;
        task?: string | undefined;
        query?: string | undefined;
        result_type?: "image" | "web" | undefined;
        allowed_domains?: string[] | undefined;
        blocked_domains?: string[] | undefined;
        freshness?: string | undefined;
        wechat_source?: "article" | "channel" | undefined;
        wechat_account_name?: string | undefined;
    }>;
    argumentRenderer: ToolCallArgumentRenderer;
    aliases: string[];
    execute(params: z.infer<typeof WebSearchParameters>, _context: RunContext<Session>, _details?: {
        toolCall: FunctionCallItem;
    }): Promise<ToolResult>;
    /**
     * 微信信源脱敏总开关。缺省关闭：未下发配置的环境保持接入前行为。
     */
    private isWechatRedactionEnabled;
    /**
     * 本次搜索按当前会话模型取权限。模型解析失败时不带 modelId，由服务端按未知拒绝。
     */
    private resolveSearchPolicy;
    private executeDeepSearch;
    private performDeepSearch;
    private filterUnsafeResults;
    private isPrivateImageUrl;
    /** 展示和点击只用 https，且主机名不能是回环、内网、链路本地或 localhost。IP 字面量不交给威胁库判断。 */
    private isPublishableImageLink;
    private isImageResponse;
    private filterUnsafeImages;
    private executeImageSearch;
    private recordMaliciousDomainHit;
    private validateParams;
    /** 本次调用实际发给后端与展示的查询词：lite 读 query，deep 读 task。 */
    private resolveQuery;
    private resolveBizVia;
    private buildSearchRequest;
    private performWebSearch;
    /** 读错误响应体；非 JSON 或读取失败时返回 undefined，不覆盖原始状态码错误。 */
    private readErrorBody;
    private normalizeImageResults;
    private buildRequestBody;
    private buildStructuredResult;
    private formatSearchResults;
    private formatImageResults;
}
export {};
