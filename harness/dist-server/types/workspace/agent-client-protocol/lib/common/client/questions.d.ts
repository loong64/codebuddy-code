/**
 * Question Manager for Streamable HTTP ACP Client
 * Handles ask_followup_question requests with timeout support
 */
import type { QuestionRequest, QuestionResponse } from '../types.js';
import type { Logger } from './types.js';
export type { QuestionRequest, QuestionResponse };
/**
 * Configuration for QuestionManager
 */
export interface QuestionManagerConfig {
    /** Default timeout for question requests (ms) */
    timeout?: number;
    /** Auto-cancel requests on timeout */
    autoCancelOnTimeout?: boolean;
    /** Logger instance */
    logger?: Logger;
}
/**
 * User's answers to questions
 */
export type QuestionAnswers = Record<string, string | string[]>;
/**
 * Event callbacks for question events
 */
export interface QuestionEventCallbacks {
    onRequest?: (toolCallId: string, request: QuestionRequest) => void;
    onAnswered?: (toolCallId: string, answers: QuestionAnswers) => void;
    onCancelled?: (toolCallId: string, reason?: string) => void;
    onTimeout?: (toolCallId: string) => void;
}
/**
 * Manages question requests from the agent (ask_followup_question tool)
 */
export declare class QuestionManager {
    private pending;
    private config;
    private callbacks;
    constructor(config?: QuestionManagerConfig);
    /**
     * Set event callbacks
     */
    setCallbacks(callbacks: QuestionEventCallbacks): void;
    /**
     * Handle a question request from the agent
     * Called when receiving _codebuddy.ai/question extMethod
     */
    handleRequest(request: QuestionRequest): Promise<QuestionResponse>;
    /**
     * Handle timeout for a question request
     */
    private handleTimeout;
    /**
     * Answer a question request with user's selections
     * Returns true if the request was found and answered
     */
    answer(toolCallId: string, answers: QuestionAnswers): boolean;
    /**
     * Cancel a question request
     * Returns true if the request was found and cancelled
     */
    cancel(toolCallId: string, reason?: string): boolean;
    /**
     * Get all pending question requests
     */
    getPending(): Map<string, {
        request: QuestionRequest;
        createdAt: number;
    }>;
    /**
     * Get a specific pending question request
     */
    getPendingById(toolCallId: string): {
        request: QuestionRequest;
        createdAt: number;
    } | undefined;
    /**
     * Check if there are any pending question requests
     */
    hasPending(): boolean;
    /**
     * Get the count of pending question requests
     */
    get pendingCount(): number;
    /**
     * Clear all pending question requests (cancel all)
     */
    clear(): void;
    /**
     * Update configuration
     */
    updateConfig(config: Partial<QuestionManagerConfig>): void;
}
