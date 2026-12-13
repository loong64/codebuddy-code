import { ContextVariable, ContextVariableDefinition } from '../context-variable-protocol.js';
export interface WorkspaceFileDiff {
    /** 文件路径 */
    filePath: string;
    /** 差异历史 */
    diffHistory: string[];
}
export interface WorkspaceFileDiffsContextVariableDefinition extends ContextVariableDefinition {
    resolveOptions: {
        /** 文件匹配规则 */
        filePathPattern?: string;
        /** 最大文件个数 */
        maxFiles?: number;
        /** 单个文件变更历史次数 */
        maxChangesPerFile?: number;
        /** 变更时间窗口 */
        recentTime?: number;
    };
}
export interface WorkspaceFileDiffsContextVariable extends ContextVariable {
    name: string;
    value: WorkspaceFileDiff[];
}
