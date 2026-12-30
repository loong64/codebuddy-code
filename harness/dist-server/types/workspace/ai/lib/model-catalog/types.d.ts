export type ThinkingLevel = 'minimal' | 'low' | 'medium' | 'high' | 'xhigh' | 'max';
export type ModelThinkingLevel = 'off' | ThinkingLevel;
export type ThinkingLevelMap = Partial<Record<ModelThinkingLevel, string | null>>;
/**
 * Subset of pi's `OpenAICompletionsCompat` / `AnthropicMessagesCompat` that the
 * genie compat rules read, plus an index signature so newer upstream fields
 * (grammar tools, session affinity, routing preferences, …) ride along
 * untouched. Semantics and defaults are pi's: an absent field means the pi
 * default for that api (see `resolveModelCapabilities`).
 */
export interface ModelCatalogCompat {
    maxTokensField?: 'max_tokens' | 'max_completion_tokens';
    /** pi `thinkingFormat` enum (openai / openrouter / deepseek / together / zai / qwen / …). */
    thinkingFormat?: string;
    supportsReasoningEffort?: boolean;
    requiresReasoningContentOnAssistantMessages?: boolean;
    /** Whether assistant messages must carry a non-null/present `content` field (e.g. Cloudflare Workers AI). */
    requiresNonNullAssistantContent?: boolean;
    requiresToolResultName?: boolean;
    /** Request body field name that receives the thinking token budget (e.g. `thinking_budget` on Qwen token plans). */
    thinkingTokenBudgetField?: string;
    /** Anthropic-style `cache_control` markers on an OpenAI-compatible endpoint. */
    cacheControlFormat?: 'anthropic';
    /**
     * Whether the endpoint accepts an explicit `temperature`. genie always injects a
     * default temperature, so `false` makes the request layer drop the field and let
     * the upstream apply its own (fixed or mode-dependent) value. Mirrors pi's
     * Anthropic compat field; genie also applies it to OpenAI-compatible endpoints.
     */
    supportsTemperature?: boolean;
    supportsDeveloperRole?: boolean;
    supportsStore?: boolean;
    deferredToolsMode?: string;
    /**
     * genie extension (not in pi): placeholder written into `reasoning_content` of
     * replayed assistant messages that carry no reasoning while thinking is on.
     * Moonshot documents `"-"`; DeepSeek requires the empty string and uses
     * `requiresReasoningContentOnAssistantMessages` instead.
     */
    reasoningContentPlaceholder?: string;
    /**
     * genie extension (not in pi): copy a replayed assistant message's `reasoning`
     * into `reasoning_content`, but do not invent a placeholder when the message
     * has no reasoning. Ignored when `requiresReasoningContentOnAssistantMessages`
     * or `reasoningContentPlaceholder` already defines the stricter backfill.
     */
    reasoningContentCopyOnly?: boolean;
    /**
     * genie extension: use `reasoning_content` as the only assistant-history
     * reasoning field. The OpenAI Agents SDK also serializes `reasoning`; omit
     * that non-standard field when the upstream accepts only `reasoning_content`.
     */
    reasoningContentOnly?: boolean;
    /**
     * genie extension (not in pi): `reasoning_effort: "none"` is the OpenAI way to
     * say "no thinking", but this endpoint has no such level and turns thinking off
     * only through its toggle. The field is dropped and the request is treated as
     * thinking off, so the toggle format sends its off value.
     */
    effortNoneDisablesThinking?: boolean;
    /**
     * genie extension (not in pi): the endpoint validates Gemini thought signatures
     * on replayed tool calls through its OpenAI-compatible API and expects them as
     * `tool_calls[].extra_content.google.thought_signature`. pi talks to Gemini
     * natively and needs no such field.
     */
    toolCallThoughtSignature?: 'google';
    /**
     * genie extension (not in pi): the endpoint rejects JSON Schema keywords in
     * tool parameter schemas (`$schema`, `exclusiveMinimum` / `exclusiveMaximum`
     * for Google's OpenAI-compatible API); they are stripped before sending.
     */
    toolSchemaSanitize?: 'google';
    [k: string]: unknown;
}
/**
 * Narrow type used by the generated catalog file. Captures only the fields the
 * resolver reads; unknown extras are accepted via the index signatures so the
 * data file imports cleanly without pulling in a fuller provider-config type tree.
 */
export interface ModelCatalogEntry<TApi extends string = string> {
    id: string;
    name: string;
    api: TApi;
    provider: string;
    baseUrl: string;
    reasoning: boolean;
    thinkingLevelMap?: ThinkingLevelMap;
    input: ('text' | 'image')[];
    cost?: {
        input: number;
        output: number;
        cacheRead: number;
        cacheWrite: number;
    };
    contextWindow: number;
    maxTokens: number;
    headers?: Record<string, string>;
    compat?: ModelCatalogCompat;
}
