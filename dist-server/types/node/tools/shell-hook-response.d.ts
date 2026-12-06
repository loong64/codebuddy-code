import type { ToolResult } from './tool-protocol';
export declare function withShellHookOutput(result: ToolResult, stdout: string, stderr: string): ToolResult;
export declare function extractShellHookResponse(result: ToolResult): unknown;
/** Keep hook-only output out of the existing shell telemetry payload. */
export declare function shellHookTelemetryResponse(response: unknown): unknown;
/** Preserve the hook-to-telemetry mapping when an outer wrapper clones a shell hook response. */
export declare function forwardShellHookTelemetryResponse(source: unknown, target: unknown): void;
