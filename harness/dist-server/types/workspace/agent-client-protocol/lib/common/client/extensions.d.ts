/**
 * Extension Method Handler for Streamable HTTP ACP Client
 * Routes and handles custom extension notifications
 */
import type { Logger } from './types.js';
/**
 * Configuration for ExtensionManager
 */
export interface ExtensionManagerConfig {
    /** Logger instance */
    logger?: Logger;
}
/**
 * Handler for extension notifications
 */
export type ExtensionNotificationHandler = (method: string, params: Record<string, unknown>) => void | Promise<void>;
/**
 * Manages extension methods and notifications
 */
export declare class ExtensionManager {
    private config;
    private handlers;
    private fallbackHandler?;
    constructor(config?: ExtensionManagerConfig);
    /**
     * Register a handler for a specific extension method
     */
    registerHandler(method: string, handler: ExtensionNotificationHandler): () => void;
    /**
     * Set a fallback handler for unknown extensions
     */
    setFallbackHandler(handler: ExtensionNotificationHandler): void;
    /**
     * Handle an extension notification
     */
    handleNotification(method: string, params: Record<string, unknown>): Promise<void>;
    /**
     * Check if a method is a known extension
     */
    isKnownExtension(method: string): boolean;
    /**
     * Check if method is the artifact extension
     */
    isArtifactExtension(method: string): boolean;
    /**
     * Clear all handlers
     */
    clear(): void;
}
