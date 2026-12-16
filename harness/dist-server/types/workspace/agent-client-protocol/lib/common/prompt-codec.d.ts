import type { ContentBlock } from '@agentclientprotocol/sdk/unstable' with { 'resolution-mode': 'import' };
export declare const ACP_RESOURCE_LINK_PROVIDER_DATA_KEY = "acpResourceLink";
export declare const INLINE_PROMPT_RESOURCE_MENTION_TYPE = "inline-prompt";
export interface AcpResourceLinkProviderData {
    uri: string;
    name: string;
    mimeType?: string;
    /**
     * 持久化层向回放层透传的 chip 图标 URL（如腾讯乐享文件类型图标）。
     *
     * 当 chip 显示依赖发送侧 picker 中已知但 URI 协议不携带的元数据（例如
     * 乐享 `extension` / `type`）时，将解析后的 icon URL 一起塞进 providerData，
     * 让回放侧不必反向推导即可还原 chip 图标，避免出现"切 tab 后图标全部退化
     * 成统一品牌 logo"的问题。
     */
    iconUrl?: string;
    /** 乐享 extension 字段（page / sheet / wechat / pdf 等），用于回放时挑选 chip 图标 */
    extension?: string;
    /** 乐享 type 字段（doc / sheet / mind / slide / folder 等） */
    kind?: string;
    /** 是否为文件夹（用于回放兜底选择 folder 图标） */
    isFolder?: boolean;
    /** 标记该 file:// 附件由粘贴长文本落盘生成；展示名为内容前缀预览，图标扩展名仍取真实路径文件名（#181735） */
    pastedLongText?: boolean;
    /** 允许扩展字段（如 codebuddy_displayUri）原样透传，由各自调用方负责语义。 */
    [extra: string]: unknown;
}
export interface DecodeInputTextToAcpContentBlocksOptions {
    /** Defaults to legacy badge parsing. False restores only explicit resource metadata. */
    parseInlineReferences?: boolean;
    resolveImageOrdinal?: (ordinal: number, label: string) => ContentBlock | undefined;
    /** 标题/摘要等纯展示场景允许缺少 providerData 的 badge 降级为不可交互的可读块。 */
    allowDisplayOnlyFallback?: boolean;
    /**
     * 仅在持久化历史回放中启用 Unicode slash token。
     *
     * 此 codec 也用于实时消息与普通文本兜底；默认维持 ASCII slash command
     * 的既有行为，避免任意 `/中文文本` 被提升为结构化 phrase。
     */
    allowUnicodeSlashTokens?: boolean;
    /**
     * 同条 persisted 文本 `<user_references>` 里的绝对路径。decode 内部填充；
     * 解析 `@"相对路径"` 时按后缀对上，拼成 `file:///` chip（#173512）。
     */
    userReferencePaths?: string[];
    /**
     * 粘贴长文本临时文件的「规范化绝对路径 → 内容预览名」映射（#181735）。
     * 发送时写入 `<system-reminder data-role="additional-data"><pasted_long_text_labels>`，
     * 历史回放时据此把 `@"/.../pasted-text-<hash>.txt"` 还原为输入框一致的前缀预览文案，
     * 同时不改动 `<user_query>` 中给模型读取的真实文件路径。
     */
    pastedLongTextLabels?: Map<string, string>;
    /**
     * 微信聊天记录 transcript hints（按 file 名分组、按出现顺序排列），由
     * `decodePersistedUserContentToAcpContentBlocks` 从同消息隐藏上下文收集。
     * 传给每个 badge 逐个消费：第 i 个同名 badge 对第 i 条同名 transcript。
     * 单条消息带多个聊天记录 chip 时，providerData 只能承载一个 hint，
     * 旧「整块合并一个 hint + 按 name 匹配」会让同名 chip 串台成同一条记录、
     * 后续不同名 chip 拿不到数据（回放 0 条消息，#198488）。
     */
    wechatChatHistoryHints?: Map<string, AcpResourceLinkProviderData[]>;
}
export interface DecodePersistedUserContentToAcpContentBlocksOptions {
    /** Keep ordinary text literal while restoring explicitly encoded attachments. */
    parseInlineReferences?: boolean;
    convertPersistedImageBlock?: (block: Record<string, any>) => ContentBlock | undefined;
}
export declare const REMOTE_AGENT_URI_PREFIX = "remote-agent://";
export declare const REMOTE_AGENT_MENTION_TYPE = "remote-agent";
/** `@remote-agent#<agentRef>:"<名称>"`，agentRef 写原文，模型照抄就能当 agent_id。 */
export declare const REMOTE_AGENT_BADGE_PREFIX = "@remote-agent#";
export declare function getAcpResourceLinkDisplayName(uri: string, name?: string): string;
/** Preserve the URI/display identity for durable SDK input. Existing CLI badge encoding stays unchanged. */
export declare function encodePersistedResourceLinkToInputText(block: Parameters<typeof encodeAcpResourceLinkToInputText>[0]): ReturnType<typeof encodeAcpResourceLinkToInputText>;
export declare function encodeAcpResourceLinkToInputText(block: {
    uri: string;
    name?: string;
    mimeType?: string;
    relativePath?: string;
    meta?: Record<string, any>;
}): {
    text: string;
    providerData?: Record<string, any>;
};
export declare function isInlineEncodableResourceLink(block: {
    uri?: string;
    meta?: Record<string, any>;
}): boolean;
/**
 * 只还原 `@remote-agent#` badge，给不走完整解码的回放链用：那些链路把 `@xxx/yyy` 当普通文字，
 * 整体解码会误认文件。没有 badge 时返回 undefined。头像由渲染层按 agentRef 补，这里不写。
 */
export declare function decodeRemoteAgentBadges(text: string): ContentBlock[] | undefined;
export declare function decodeInputTextToAcpContentBlocks(text: string, providerData?: Record<string, any>, options?: DecodeInputTextToAcpContentBlocksOptions): ContentBlock[] | undefined;
export declare function decodePersistedUserContentToAcpContentBlocks(content: any[], options?: DecodePersistedUserContentToAcpContentBlocksOptions): ContentBlock[];
/** SDK file content is the attachment itself; the existing hint supplies its resource URI. */
export declare function decodeInputFileToAcpContentBlock(block: Record<string, any>): ContentBlock | undefined;
/** The existing context wrapper keeps resource text visible to text admission/protection. */
export declare function decodeEmbeddedTextToAcpContentBlock(block: Record<string, any>): ContentBlock | undefined;
export declare function getAcpResourceLinkProviderData(providerData?: Record<string, any>): AcpResourceLinkProviderData | undefined;
/**
 * 多行选区压成单行展示：
 * - 含 \\n 时折叠为 ⏎（纯换行也显示 ⏎）
 * - 纯空格原样保留，不 trim 成空、也不换成 ⏎
 * agent-ui chip / prompt-codec badge 共用此实现，避免两处规则漂移。
 */
export declare function formatDocumentSelectionContextText(text: string): string;
export declare function createAcpResourceLinkBlock(uri: string, name?: string, 
/**
 * 可选的 providerData hint。它只是 persisted input_text 的回放容器；
 * 各 URI 分支只消费自己的字段，不在这里建立跨业务共享语义。
 */
providerHint?: AcpResourceLinkProviderData): ContentBlock;
export declare function extractVisiblePromptText(prompt: ContentBlock[] | undefined): string;
export declare function extractRuntimePromptText(prompt: ContentBlock[] | undefined): string;
export interface ParsedLexiangUri {
    entityId: string;
    entityType?: string;
    kbId?: string;
    teamId?: string;
}
export declare function parseLexiangUri(uri: string): ParsedLexiangUri | undefined;
/**
 * Strip inline badge markup from a plain text string, returning only the human-readable values.
 *
 * Examples:
 *  - `@ima:"知识库名"` → `知识库名`
 *  - `@skill:mySkill` → `mySkill`
 *  - `@scene:demo` → `demo`
 *  - `@tdoc#fileId:"文档标题"` / `@tdoc:"文档标题"` → `文档标题`
 *  - `@tdoc-selection#timestamp:"选区"` → `选区`
 *  - `@lexiang:"乐享文档标题"` → `乐享文档标题`
 *  - `@image#1:label` → `label`
 *  - `@/path/to/file` → `/path/to/file`
 *  - `Hello @ima:"KB" world` → `Hello KB world`
 */
export declare function stripInlineBadgesFromText(text: string): string;
/** 只清理标题里的微信/企微隐藏上下文，不修改发给模型或用于回放的原始消息。 */
export declare function stripWechatContextFromTitle(text: string): string;
/**
 * Extract human-readable text from a flattened prompt for use as a conversation title.
 * This is the single title-display policy for typed badges:
 * - image labels are attachment metadata and are omitted when other visible content exists;
 * - image-only prompts retain their filenames as a useful fallback;
 * - display-only badges such as application retain their labels without fabricating interaction data;
 * - malformed badges and ordinary `@word` text are preserved verbatim.
 */
export declare function extractConversationTitleText(text: string): string;
