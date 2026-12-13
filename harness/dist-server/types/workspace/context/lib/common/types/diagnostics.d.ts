import { ContextVariable } from '../context-variable-protocol.js';
export interface DiagnosticsContextVariable extends ContextVariable {
    value: {
        filePath: string;
        language: string;
        errors: {
            startLine: number;
            startColumn: number;
            endLine: number;
            endColumn: number;
            message: string;
        }[];
    }[];
}
