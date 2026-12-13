import { ContextVariable } from '../context-variable-protocol.js';
export interface CodebaseContextVariable extends ContextVariable {
    value: {
        filepath: string;
        relativePath: string;
        isFullFile: boolean;
        chunk: string;
        range: {
            startLine: number;
            startColumn: number;
            endLine: number;
            endColumn: number;
        };
    }[];
}
