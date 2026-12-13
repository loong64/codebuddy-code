import { ContextVariable, ContextVariableDefinition } from '../context-variable-protocol.js';
export interface VCSLogsContextVariableDefinition extends ContextVariableDefinition {
    resolveOptions: {
        maxLogCount?: number;
    };
}
export interface VCSLogsContextVariable extends ContextVariable {
    value: string;
}
