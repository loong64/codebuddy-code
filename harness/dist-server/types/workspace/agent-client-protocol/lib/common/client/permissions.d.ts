/**
 * Permission Manager for Streamable HTTP ACP Client
 * Handles permission requests with timeout support
 */
import type { RequestPermissionRequest, RequestPermissionResponse } from '@agentclientprotocol/sdk/unstable' with { 'resolution-mode': 'import' };
import type { Logger, PermissionHandler } from './types.js';
/**
 * Configuration for PermissionManager
 */
export interface PermissionManagerConfig {
    /** Default timeout for permission requests (ms) */
    timeout?: number;
    /** Auto-reject permissions on timeout */
    autoRejectOnTimeout?: boolean;
    /** Auto-approve all permissions (for testing) */
    autoApprove?: boolean;
    /** Custom permission handler */
    handler?: PermissionHandler;
    /** Logger instance */
    logger?: Logger;
}
/**
 * Event callbacks for permission events
 */
export interface PermissionEventCallbacks {
    onRequest?: (requestId: string, params: RequestPermissionRequest) => void;
    onResolved?: (requestId: string, optionId: string) => void;
    onRejected?: (requestId: string, reason?: string) => void;
    onTimeout?: (requestId: string) => void;
}
/**
 * Manages permission requests from the agent
 */
export declare class PermissionManager {
    private pending;
    private config;
    private callbacks;
    constructor(config?: PermissionManagerConfig);
    /**
     * Set event callbacks
     */
    setCallbacks(callbacks: PermissionEventCallbacks): void;
    /**
     * Handle a permission request from the agent
     */
    handleRequest(params: RequestPermissionRequest): Promise<RequestPermissionResponse>;
    /**
     * Handle timeout for a permission request
     */
    private handleTimeout;
    /**
     * Resolve a permission request with a selected option
     * Returns true if the permission was found and resolved
     */
    resolve(requestId: string, optionId: string): boolean;
    /**
     * Reject (cancel) a permission request
     * Returns true if the permission was found and rejected
     */
    reject(requestId: string, reason?: string): boolean;
    /**
     * Get all pending permissions
     */
    getPending(): Map<string, {
        params: RequestPermissionRequest;
        createdAt: number;
    }>;
    /**
     * Get a specific pending permission
     */
    getPendingById(requestId: string): {
        params: RequestPermissionRequest;
        createdAt: number;
    } | undefined;
    /**
     * Check if there are any pending permissions
     */
    hasPending(): boolean;
    /**
     * Get the count of pending permissions
     */
    get pendingCount(): number;
    /**
     * Clear all pending permissions (reject all)
     */
    clear(): void;
    /**
     * Update configuration
     */
    updateConfig(config: Partial<PermissionManagerConfig>): void;
}
