import { ContextVariable, ContextVariableDefinition } from '../context-variable-protocol.js';
export interface PackageFilesContextVariableDefinition extends ContextVariableDefinition {
    resolveOptions: {
        maximumNumber: number;
    };
}
export interface PackageFilesContextVariable extends ContextVariable {
    value: {
        filePath: string;
        content: string;
    }[];
}
