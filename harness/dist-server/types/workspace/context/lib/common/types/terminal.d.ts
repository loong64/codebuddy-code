import { ContextVariable } from '../context-variable-protocol.js';
export interface TerminalContextVariable extends ContextVariable {
    value: {
        shellType: string;
        output?: string;
        selection?: string;
        lastCommand?: string;
        lastCommandCwd?: string;
    };
}
