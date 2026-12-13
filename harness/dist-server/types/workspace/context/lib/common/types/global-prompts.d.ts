import { ContextVariable } from '../context-variable-protocol.js';
export interface GlobalPromptsContextVariable extends ContextVariable {
    value: {
        role: string;
        content: string;
    }[];
}
