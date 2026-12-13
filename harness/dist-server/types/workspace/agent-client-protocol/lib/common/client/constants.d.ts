/**
 * Protocol constants for Streamable HTTP ACP Client
 */
import type { ClientCapabilities } from '../sdk.js';
import { ExtensionMethod, KNOWN_EXTENSIONS } from '../types.js';
export { ExtensionMethod, KNOWN_EXTENSIONS };
/**
 * Default timeout for initialize operation
 */
export declare const DEFAULT_INITIALIZE_TIMEOUT = 30000;
/**
 * Default timeout for session/new operation (waiting for sessionId via SSE)
 */
export declare const DEFAULT_SESSION_TIMEOUT = 30000;
/**
 * Default timeout for session/set_mode and session/set_model operations.
 *
 * These run on the hot sendPrompt path before every prompt. Without a timeout,
 * a briefly unresponsive sandbox makes the client Promise hang forever,
 * silently freezing the UI (issue #60808).
 */
export declare const DEFAULT_SET_MODE_TIMEOUT = 15000;
/**
 * Default timeout for prompt operation
 */
export declare const DEFAULT_PROMPT_TIMEOUT = 300000;
/**
 * Default timeout for permission requests
 */
export declare const DEFAULT_PERMISSION_TIMEOUT = 300000;
/**
 * Default timeout for question requests (ask_followup_question)
 */
export declare const DEFAULT_QUESTION_TIMEOUT = 300000;
/**
 * Default timeout for tool input requests
 * @deprecated Use DEFAULT_QUESTION_TIMEOUT instead
 */
export declare const DEFAULT_TOOL_INPUT_TIMEOUT = 300000;
/**
 * Default reconnect options
 */
export declare const DEFAULT_RECONNECT_OPTIONS: {
    readonly enabled: true;
    readonly initialDelay: 1000;
    readonly maxDelay: 30000;
    readonly maxRetries: number;
};
/**
 * Default client capabilities for cloud-based clients
 * Cloud clients typically have no direct file system access
 */
export declare const CLOUD_CLIENT_CAPABILITIES: ClientCapabilities;
/**
 * Default client capabilities for local (Node.js) clients
 * Local clients have file system access
 */
export declare const LOCAL_CLIENT_CAPABILITIES: ClientCapabilities;
