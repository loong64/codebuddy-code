import { ContextVariable, ContextVariableDefinition } from '../context-variable-protocol.js';
export interface VCSDiffsContextVariableDefinition extends ContextVariableDefinition {
    resolveOptions: {
        maxDiffTokens?: number;
        commitHash?: string;
    };
}
export interface VCSDiffsContextVariable extends ContextVariable {
    value: string;
}
