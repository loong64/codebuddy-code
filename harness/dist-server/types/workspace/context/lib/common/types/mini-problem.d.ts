import { ContextVariable, ContextVariableDefinition } from '../context-variable-protocol.js';
export interface MiniProblemContextVariableDefinition extends ContextVariableDefinition {
    resolveOptions: {
        maxProblemTokens?: number;
    };
}
export interface MiniProblemContextVariable extends ContextVariable {
    value: string;
}
