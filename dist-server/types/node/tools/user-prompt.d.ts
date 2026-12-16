/** 取会话里最后一条用户提问；历史混有工具结果与系统注入，只认 role=user 的 message。 */
export declare function latestUserPrompt(history: readonly unknown[] | undefined): string;
