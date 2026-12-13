import { ContextVariable, ContextVariableDefinition } from '../context-variable-protocol.js';
export interface KnowledgeBaseContextVariableDefinition extends ContextVariableDefinition {
    resolveOptions: {
        /** 查询内容 */
        text?: string;
        knowledgeBaseIds?: string[];
    };
}
export interface KnowledgeBaseContextVariable extends ContextVariable {
    value: {
        knowledgeBaseId: string;
        references?: KnowledgeBaseReference[];
    }[];
}
export declare enum KnowledgeBaseType {
    /**
     * 企业自定义知识库
     */
    Custom = "custom",
    /**
     * 预置公共知识库
     */
    Common = "common"
}
export interface KnowledgeBase {
    name: string;
    id: string;
    type: KnowledgeBaseType;
    description: string;
}
export interface KnowledgeBaseReference {
    knowledgeBaseId: string;
    score: number;
    chunk: string;
    metadata: {
        fileName: string;
        sourceType: 'doc' | 'code';
        source: string;
        startPos?: number;
        endPos?: number;
    };
}
export type KnowledgeQueryResults = Omit<KnowledgeBaseReference, 'knowledgeBaseId'>;
