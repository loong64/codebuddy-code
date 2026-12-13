/**
 * 可替换的文本型公共信息配置
 */
export interface ReplacementContent {
    /**
     * 匹配需要替换的文件，支持 glob 语法
     */
    pattern: string;
    /**
     * 匹配需要替换的文件内容，支持正则表达式或者纯文本
     */
    search: string;
    /**
     * 替换后的文本内容
     */
    replace: string;
}
export declare namespace ReplacementContent {
    function is(replacement: Replacement): replacement is ReplacementContent;
}
/**
 * 可替换的非文本型文件，例如图片等二进制文件
 */
export interface ReplacementFile {
    /**
     * 需要替换的文件，相对产品配置文件所在目录
     */
    sourcePath: string;
    /**
     * 替换后的文件，相对插件根目录
     */
    targetPath: string;
}
export declare namespace ReplacementFile {
    function is(replacement: Replacement): replacement is ReplacementFile;
}
export type Replacement = ReplacementContent | ReplacementFile;
