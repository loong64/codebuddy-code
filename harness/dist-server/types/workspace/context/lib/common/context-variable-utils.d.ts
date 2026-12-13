import { ContextVariable } from './context-variable-protocol.js';
export declare abstract class ContextVariableUtils {
    static toObject(variables: ContextVariable[]): Record<string, unknown>;
    static toArray(variables: Record<string, unknown>): ContextVariable[];
}
