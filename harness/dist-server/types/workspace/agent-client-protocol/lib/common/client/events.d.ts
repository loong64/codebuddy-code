/**
 * Type-safe event emitter for Streamable HTTP ACP Client
 * Platform-agnostic implementation (no browser dependencies)
 */
/**
 * Event listener function type
 */
export type EventListener<T> = (data: T) => void | Promise<void>;
/**
 * Type-safe event emitter implementation
 */
export declare class EventEmitter<TEvents extends Record<string, unknown>> {
    private listeners;
    private onceListeners;
    /**
     * Add an event listener
     */
    on<K extends keyof TEvents>(event: K, listener: EventListener<TEvents[K]>): this;
    /**
     * Remove an event listener
     */
    off<K extends keyof TEvents>(event: K, listener: EventListener<TEvents[K]>): this;
    /**
     * Add a one-time event listener
     */
    once<K extends keyof TEvents>(event: K, listener: EventListener<TEvents[K]>): this;
    /**
     * Emit an event to all registered listeners
     * Returns true if any listeners were invoked
     */
    emit<K extends keyof TEvents>(event: K, data: TEvents[K]): boolean;
    /**
     * Remove all listeners for an event, or all listeners if no event specified
     */
    removeAllListeners<K extends keyof TEvents>(event?: K): this;
    /**
     * Get the number of listeners for an event
     */
    listenerCount<K extends keyof TEvents>(event: K): number;
    /**
     * Get all event names that have listeners
     */
    eventNames(): Array<keyof TEvents>;
}
