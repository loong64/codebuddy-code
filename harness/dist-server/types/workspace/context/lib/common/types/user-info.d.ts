import { ContextVariable } from '../context-variable-protocol.js';
export interface UserInfoContextVariable extends ContextVariable {
    value: {
        id: string;
        name?: string;
        nickname: string;
    };
}
