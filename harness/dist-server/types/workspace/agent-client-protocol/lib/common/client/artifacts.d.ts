/**
 * Artifact Manager for Streamable HTTP ACP Client
 * Handles artifact notification processing
 */
import type { Artifact, ArtifactEvent, ArtifactNotificationParams } from '../types.js';
import type { Logger } from './types.js';
/**
 * Configuration for ArtifactManager
 */
export interface ArtifactManagerConfig {
    /** Logger instance */
    logger?: Logger;
}
/**
 * Callback for artifact events
 */
export type ArtifactEventCallback = (artifact: Artifact, event: ArtifactEvent) => void;
/**
 * Manages artifact notifications from the agent
 */
export declare class ArtifactManager {
    private artifacts;
    private logger?;
    private eventCallbacks;
    constructor(config: ArtifactManagerConfig);
    /**
     * Register a callback for artifact events
     */
    onArtifactEvent(callback: ArtifactEventCallback): () => void;
    /**
     * Handle an artifact notification from the agent
     */
    handleNotification(notification: ArtifactNotificationParams): void;
    private notifyCallbacks;
    /**
     * Get an artifact by URI (used internally for deleted event handling)
     */
    get(uri: string): Artifact | undefined;
    /**
     * Clear all artifacts
     */
    clear(): void;
}
