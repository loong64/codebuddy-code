/**
 * 转发聊天记录落到数据侧的 query 来源标识（#121420）。
 *
 * 数据管道 `ExtractUserQuery` 只抽 `<user_query>` 正文，hidden context 进不了训练语料。
 * 因此标识以 `<query_source>` 写进 user_query 内文，算法侧按中文标签过滤；
 * 展示 / 回放再剥掉，避免串进用户气泡。
 */
export declare const WECHAT_CHAT_HISTORY_QUERY_SOURCE = "\u6765\u81EA\u5FAE\u4FE1\u804A\u5929\u8BB0\u5F55";
export declare const WECOM_CHAT_HISTORY_QUERY_SOURCE = "\u6765\u81EA\u4F01\u4E1A\u5FAE\u4FE1\u804A\u5929\u8BB0\u5F55";
/** 拼进 `<user_query>` 正文的来源标识；普通输入返回空串。 */
export declare function formatChatHistoryQuerySourcePrefix(prompt: readonly unknown[] | undefined): string;
export declare function withChatHistoryQuerySource(visibleText: string, prompt: readonly unknown[] | undefined): string;
/** 展示 / 回放剥掉来源标识，训练侧抽取 user_query 时不要走这条。 */
export declare function stripChatHistoryQuerySourceXml(text: string): string;
