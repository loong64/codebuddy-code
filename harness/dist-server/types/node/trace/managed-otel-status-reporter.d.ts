import { RestOperations } from '@celljs/http';
import { AuthenticationManager } from '../../workspace/authentication/lib/common/index.js';
import { type ExportResult, Logger, ManagedOtelConfigSource } from '../../workspace/telemetry/lib/common/index.js';
export type ManagedOtelErrorCategory = 'auth' | 'server' | 'timeout' | 'connect' | 'tls' | 'unknown';
export declare function classifyManagedOtelError(error: unknown): {
    errorCategory: ManagedOtelErrorCategory;
    errorSummary: string;
};
export declare class ManagedOtelStatusReporter {
    protected readonly restOperations: RestOperations;
    protected readonly authenticationManager: AuthenticationManager;
    protected readonly source?: ManagedOtelConfigSource;
    protected readonly logger: Logger;
    private authSubscription?;
    private sourceSubscription?;
    private started;
    private disposed;
    private controller;
    private scope?;
    private lastStatus?;
    private lastFailedAt;
    private queue;
    private currentIdentity;
    private currentScope;
    private invalidate;
    start(): void;
    readonly onExportResult: (result: ExportResult) => void;
    dispose(): void;
}
