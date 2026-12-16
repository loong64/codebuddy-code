/** 从工具入参提取目标 .txt 文件路径；非写入工具或非 .txt 返回 undefined。 */
export declare function extractBackupTargetTxtPath(toolName: string, toolInput: unknown): string | undefined;
/**
 * AI 工具（Write/Edit/MultiEdit）修改 .txt 前调用：若首次编辑则先留存 original.txt。
 * 与 workbuddy-server 的 TextEditBackupService 共享目录和 meta.json 协议（CNB #197355）。
 */
export declare function recordAiTxtBackupBeforeWrite(absolutePath: string, options?: {
    configDir?: string;
    now?: () => number;
}): Promise<void>;
/**
 * AI 工具（Write/Edit/MultiEdit）修改 .txt 成功后调用：记录 source='ai' 的历史快照。
 */
export declare function recordAiTxtBackupAfterWrite(absolutePath: string, options?: {
    configDir?: string;
    now?: () => number;
}): Promise<void>;
