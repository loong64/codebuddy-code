export declare const SAFE_DELETE_REPORT_ENV = "CODEBUDDY_SAFE_DELETE_REPORT_PATH";
export declare const SAFE_DELETE_REPORT_DIR_NAME = "codebuddy-safe-delete";
export type SafeDeleteRuntime = 'bash' | 'node' | 'powershell' | 'python';
export interface SafeDeleteReportEvent {
    operation: 'trash';
    path: string;
    runtime?: SafeDeleteRuntime;
    timestamp?: number;
}
export interface SafeDeleteReportLogger {
    debug?: (message: string) => void;
    info?: (message: string) => void;
}
export declare function appendSafeDeleteReportEvent(reportPath: string | undefined, event: SafeDeleteReportEvent): Promise<void>;
export declare function ensureSafeDeleteReportPath(env: Record<string, string>): string | undefined;
export declare function readSafeDeleteReport(reportPath: string | undefined, logger?: SafeDeleteReportLogger): SafeDeleteReportEvent[];
export declare function attachSafeDeleteReportEvents<T extends object>(result: T, reportPath: string | undefined, logger?: SafeDeleteReportLogger): T & {
    safeDeleteEvents?: SafeDeleteReportEvent[];
    safeDeleteNativeDeletedPaths?: string[];
};
