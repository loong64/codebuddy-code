export declare const FileNameService: unique symbol;
/**
 * 文件名生成服务
 *
 * 用于生成下载文件名，文件名包含时间日期信息
 */
export interface FileNameService {
    /**
     * mermaid diagram 下载文件名
     * @param suffix 文件后缀，如 .svg, .png
     */
    mermaid(suffix: string): string;
    /**
     * 历史对话 下载文件名
     * @param isoString ISO 时间字符串，格式如 2024-01-01T12:00:00.000Z
     */
    history(isoString: string): string;
}
