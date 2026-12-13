import { ContextVariable, ContextVariableDefinition } from '../context-variable-protocol.js';
export interface RelatedFilesContextVariableDefinition extends ContextVariableDefinition {
    resolveOptions: {
        maximumNumber?: number;
        includeRecentlyOpened?: boolean;
        includeRecentlyOpenedEvenClosed?: boolean;
        includeAstDependence?: boolean;
        includePathAssociated?: boolean;
        includeTestFiles?: boolean;
    };
}
export interface RelatedFilesContextVariable extends ContextVariable {
    value: RelatedFile[];
}
export interface RelatedFile {
    filePath: string;
    language: string;
    relatedType: string;
    contents: string[];
}
export declare enum RelatedFileRelatedType {
    RECENTLY_OPENED = "RECENTLY_OPENED",// 最近打开
    PATH_ASSOCIATED = "PATH_ASSOCIATED",// 路径关联
    AST_DEPENDENCE = "AST_DEPENDENCE",// AST 依赖
    CURRENT_TEST = "CURRENT_TEST",// 当前文件的测试文件
    OTHER_TEST = "OTHER_TEST"
}
