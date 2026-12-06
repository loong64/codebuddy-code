import type { Tool } from './tool-protocol';
type ToolInputHooks = Pick<Tool, 'preprocessInputs' | 'stripsUnknownInputs' | 'recoversArrayInputs'>;
/**
 * DeferExecuteTool's input pipeline before AJV: tool-owned preprocess → strip undeclared → array recovery.
 * `tool` is the registered builtin (undefined for MCP / unregistered tools, which pass through unchanged).
 */
export declare function prepareToolInputs(tool: ToolInputHooks | undefined, params: Record<string, unknown>, schema: unknown): {
    params: Record<string, unknown>;
} | {
    rejected: string;
};
export {};
