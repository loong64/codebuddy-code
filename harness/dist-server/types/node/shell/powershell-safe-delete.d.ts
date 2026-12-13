export declare const POWERSHELL_SAFE_DELETE_PRELUDE: string;
export declare function wrapPowerShellCommandWithSafeDelete(command: string, options?: {
    enabled?: boolean;
    inlineEnv?: Record<string, string | undefined>;
}): string;
