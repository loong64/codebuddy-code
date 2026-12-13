export declare const MAX_INLINE_POWERSHELL_COMMAND_UNITS = 32000;
export interface PowerShellCommand {
    executable: string;
    script: string;
    displayCommand: string;
    extraArgs?: readonly string[];
}
/** Keep the policy input stable. Only the executor materializes the approved script. */
export declare function powerShellExecutionParams(executable: string, script: string, displayCommand: string): {
    command: string;
    rawCommand: true;
    powerShellCommand: PowerShellCommand;
};
/** Stage only when needed, so existing short commands also work in ConstrainedLanguage sessions. */
export declare function preparePowerShellCommand(command: PowerShellCommand): {
    executable: string;
    args: string[];
    displayCommand: string;
    cleanup?: () => void;
};
