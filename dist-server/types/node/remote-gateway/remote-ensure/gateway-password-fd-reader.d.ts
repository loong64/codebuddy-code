export declare const GATEWAY_PASSWORD_FD_ENV = "CODEBUDDY_GATEWAY_PASSWORD_FD";
/** Windows daemon supervision cannot inherit an already-open fd across its IPC handoff. */
export declare const GATEWAY_PASSWORD_FILE_ENV = "CODEBUDDY_GATEWAY_PASSWORD_FILE";
export declare const GATEWAY_PASSWORD_ENV = "CODEBUDDY_GATEWAY_PASSWORD";
export declare const DEFAULT_GATEWAY_PASSWORD_FD_TIMEOUT_MS = 5000;
export declare const GATEWAY_PASSWORD_FD_MAX_BYTES = 1024;
export type GatewayPasswordFdFailureReason = 'invalidFd' | 'readError' | 'timeout' | 'tooLarge' | 'invalidCharset' | 'empty';
export type GatewayPasswordFdReadResult = {
    readonly kind: 'absent';
} | {
    readonly kind: 'ok';
    readonly password: string;
} | {
    readonly kind: 'failed';
    readonly reason: GatewayPasswordFdFailureReason;
};
export interface GatewayPasswordFdReadable {
    on(event: 'data', listener: (chunk: Buffer | string) => void): unknown;
    on(event: 'end', listener: () => void): unknown;
    on(event: 'close', listener: () => void): unknown;
    on(event: 'error', listener: (error: Error) => void): unknown;
    destroy(): unknown;
}
export interface GatewayPasswordFdDependencies {
    createReadable?: (fd: number) => GatewayPasswordFdReadable;
    setTimeout?: (callback: () => void, timeoutMs: number) => unknown;
    clearTimeout?: (handle: unknown) => void;
}
export interface ReadGatewayPasswordFromFdOptions extends GatewayPasswordFdDependencies {
    readonly env: Readonly<Record<string, string | undefined>>;
    readonly timeoutMs?: number;
}
export interface ReadGatewayPasswordFromFileOptions {
    readonly env: Readonly<Record<string, string | undefined>>;
}
/**
 * Read a one-shot gateway password from the inherited fd named by the marker
 * environment variable. This function never reads or writes process.env.
 */
export declare function readGatewayPasswordFromFd(options: ReadGatewayPasswordFromFdOptions): Promise<GatewayPasswordFdReadResult>;
/**
 * One-shot Windows fallback for the daemon supervisor boundary.
 *
 * The file contains the secret only while the child is starting and is created
 * by the remote-daemon launcher inside its private state directory. The path is
 * passed through the environment, never the secret; this is necessary because
 * the Windows Job supervisor is a separate process and cannot inherit the
 * caller's descriptor. The reader unlinks it immediately after the first read.
 */
export declare function readGatewayPasswordFromFile(options: ReadGatewayPasswordFromFileOptions): Promise<GatewayPasswordFdReadResult>;
/**
 * Apply a successful handoff to a caller-provided env object. The reader stays
 * pure; this helper is the only mutation point and never touches process.env.
 */
export declare function applyGatewayPasswordHandoff(env: Record<string, string | undefined>, result: GatewayPasswordFdReadResult): boolean;
export declare function describeFailure(reason: GatewayPasswordFdFailureReason): string;
