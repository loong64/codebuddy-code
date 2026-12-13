import { ContextVariable, ContextVariableDefinition } from '../context-variable-protocol.js';
export interface ActiveEditorContextVariableDefinition extends ContextVariableDefinition {
    resolveOptions: {
        uri?: string;
        range?: {
            startLine: number;
            startColumn: number;
            endLine: number;
            endColumn: number;
        };
        contentExpandLines?: number;
        contentBeforeSelectionLines?: number;
        contentAfterSelectionLines?: number;
    };
}
export interface ActiveEditor {
    filePath: string;
    fileVersion: number;
    language: string;
    content: string;
    cursorPosition: Record<string, number>;
    visibleRange?: {
        content: string;
        startLine: number;
        startColumn: number;
        endLine: number;
        endColumn: number;
    };
    selectedRanges?: {
        content: string;
        startLine: number;
        startColumn: number;
        endLine: number;
        endColumn: number;
        contentBeforeSelection?: string;
        contentAfterSelection?: string;
    }[];
}
export interface ActiveEditorContextVariable extends ContextVariable {
    value: ActiveEditor;
}
