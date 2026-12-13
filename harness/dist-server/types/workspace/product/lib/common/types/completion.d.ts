export interface CompletionConfiguration {
    /**
     * 是否启用普通补全功能
     */
    enabled?: boolean;
    sensitivity?: 'low' | 'medium' | 'high';
    maxInputTokens?: number;
    maxInputCharacters?: number;
    suffixPercent?: number;
    currentFileMaxLines?: number;
    firstStepMaxLines?: number;
    stopWords?: string[];
    /**
     * NES 补全后缀行在当前文件中前缀加后缀之和的占比，不包含关联文件
     * @default 0.5
     */
    nesSuffixPercent?: number;
    /**
     * NES 当前补全文件中前缀加后缀之和的最大行数，不包含关联文件
     * @default 70
     */
    nesContextMaxLines?: number;
    /**
     * NES 当前补全文件中需要被重写代码之和的最大行数，不包含关联文件
     * @default 6
     */
    nesPredictionMaxLines?: number;
    /**
     * NES 编辑历史记录的最大条数
     * @default 5
     */
    nesDiffRecordCount?: number;
    /**
     * 变更历史中是否包含非当前文件的变更历史
     * @default false
     */
    includeAllFileDiff?: boolean;
    /**
     * NES JumpToHere 功能配置
     */
    jumpToHere?: {
        instruction: string;
        variables: string[];
        userMessageInstruction?: string;
        model: string;
        models: string[];
    };
}
