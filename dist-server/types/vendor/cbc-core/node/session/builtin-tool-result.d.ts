import type { FunctionCallItem, FunctionCallResultItem } from '../../../cbc-shared/node/index.js';
type TextResult = FunctionCallResultItem & {
    output: {
        type: 'text';
        text: string;
    };
    providerData: Record<string, any>;
};
export declare function stripSensitiveProtectionSideband(value: unknown): unknown;
export declare function applyBuiltinToolResult(item: TextResult, toolResult: Record<string, any>): void;
export declare function finalizeToolResult(item: TextResult): void;
export declare function snapshotToolResultForHistory(item: FunctionCallResultItem): void;
export declare function tryNormalizeBuiltinToolResult(toolCall: FunctionCallItem, originalOutput: unknown): TextResult | undefined;
export {};
//# sourceMappingURL=builtin-tool-result.d.ts.map