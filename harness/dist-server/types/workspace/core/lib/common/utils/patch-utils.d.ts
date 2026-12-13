export declare class PatchUtils {
    /**
     * 生成差异补丁
     *
     * @param startLine 编辑开始行号
     * @param endLine 编辑结束行号
     * @param oldContent 要替换的原始内容
     * @param newContent 新的替换内容
     * @param filePath 文件路径（可选，用于补丁头部）
     * @returns 生成的补丁内容
     */
    static generatePatch(startLine: number, endLine: number, oldContent: string, newContent: string, filePath?: string): string;
}
