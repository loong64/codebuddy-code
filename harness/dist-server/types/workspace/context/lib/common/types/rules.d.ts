import { ContextVariable } from '../context-variable-protocol.js';
export interface RulesContextVariable extends ContextVariable {
    value: {
        name: string;
        type: string;
        description: string;
    }[];
}
