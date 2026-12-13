/**
 * 文档变更事件的遥测数据接口定义
 */
export interface DocumentChangeTelemetry {
    /**
     * 文件的 URI
     */
    fileUri: string;
    /**
     * 文件语言类型
     */
    languageId: string;
    /**
     * 添加的字符数
     */
    addedChars: number;
    /**
     * 删除的字符数
     */
    deletedChars: number;
    /**
     * 添加的空白字符数
     */
    addedBlankChars: number;
    /**
     * 删除的空白字符数
     */
    deletedBlankChars: number;
    /**
     * 添加的行数
     */
    addedLines: number;
    /**
     * 删除的行数
     */
    deletedLines: number;
    /**
     * 事件发生的时间戳（毫秒）
     */
    timestamp: number;
}
