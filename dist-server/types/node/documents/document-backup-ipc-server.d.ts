import { Logger } from '@celljs/core';
export declare class DocumentBackupIpcServer {
    protected readonly logger?: Logger;
    private server;
    private socketPath;
    private startPromise;
    private readonly sockets;
    private nextConnectionId;
    private activeRequests;
    private activeDataRequests;
    private readonly requestWaiters;
    private readonly requestHandlers;
    /** Registered handlers must authenticate their own requests. */
    registerRequestHandler(command: string, handler: (request: Record<string, any>, signal: AbortSignal) => Promise<Record<string, unknown>>): void;
    ensureStarted(): Promise<string>;
    private start;
    getSocketPath(): string | undefined;
    stop(): Promise<void>;
    private closeServer;
    private removeSocketResources;
    private requestLogContext;
    private writeLineResponse;
    private acquireRequestCapacity;
    private canAdmitRequest;
    private admitRequest;
    private releaseRequestCapacity;
    private drainRequestWaiters;
    private handleLine;
}
