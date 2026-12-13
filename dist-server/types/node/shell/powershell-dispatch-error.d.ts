/** Only a rejected backend execute(), before it returned a handle, gets this classification. */
export declare class PowerShellDispatchError extends Error {
    readonly backend: 'sandbox' | 'local';
    constructor(backend: 'sandbox' | 'local', cause: unknown);
}
