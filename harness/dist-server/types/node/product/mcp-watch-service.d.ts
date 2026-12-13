import { Application, ApplicationLifecycle, Logger } from '@celljs/core';
import { McpServerModelManager } from '../mcp/mcp-protocol';
import { McpWatchService } from './product-protocol';
/**
 * MCP server connection watcher service for monitoring MCP server status changes
 * and reprojecting MCP-derived Product runtime state
 */
export declare class McpWatchServiceImpl implements McpWatchService, ApplicationLifecycle<Application> {
    protected readonly logger: Logger;
    protected readonly serverModelManager: McpServerModelManager;
    private subscription;
    private debounceTimer;
    private readonly pendingSyncs;
    private stopped;
    private readonly lastTerminalStates;
    protected debounceDelay: number;
    initialize(): void;
    cleanup(): Promise<void>;
    /**
     * Subscribe to MCP server model status changes
     */
    private setupServerModelSubscription;
    /**
     * Unsubscribe from MCP server model changes
     */
    private unsubscribe;
    /**
     * Reproject volatile Product providers with debounce to prevent excessive calls.
     */
    private debouncedSync;
}
