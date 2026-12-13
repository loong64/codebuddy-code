import { ContextVariable } from '../context-variable-protocol.js';
export interface SystemInfoContextVariable extends ContextVariable {
    value: {
        os: string;
        workspace: string;
        defaultShell: string;
    };
}
