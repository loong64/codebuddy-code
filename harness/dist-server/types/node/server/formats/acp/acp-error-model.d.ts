import type { Error as AcpV2Error } from '@agentclientprotocol/sdk/experimental/v2/unstable';
import type { PromptResponse } from '@agentclientprotocol/sdk/unstable';
import { RequestError } from '../../../acp/acp-sdk-values';
export declare const CODEBUDDY_ERROR_META_KEY = "codebuddy.ai/error";
export declare const CODEBUDDY_ERROR_UPDATE_TYPE = "_codebuddy.ai/error";
/**
 * Canonical, user-safe technical error shared by ACP v1 and v2 facades.
 *
 * The application core still has to preserve the legacy PromptResponse shape
 * for the product compatibility endpoint. Canonical facades normalize that
 * internal outcome at their last common boundary instead of leaking the
 * historical `refusal + errorMessage` dialect onto the wire.
 */
export interface CodeBuddyError {
    code: string;
    message: string;
    additionalDetails?: string | null;
    httpStatusCode?: number | null;
    /**
     * Upstream business code, distinct from HTTP and JSON-RPC codes: >= 1000,
     * 400-404, or a 429/5xx code that differs from `httpStatusCode`.
     */
    businessCode?: number;
    /** User-facing text the model service supplied, keyed by BCP 47 language tag. */
    display?: CodeBuddyErrorDisplay;
    /** Capacity queue facts the model service supplied with its business code. */
    queue?: CodeBuddyErrorQueue;
    /** The model service marked the request as a custom (user-configured) model request. */
    customModel?: boolean;
    /** Structured quota exhaustion the model service supplied (`quotaExceed`). */
    quotaExceed?: CodeBuddyErrorQuota;
    /** Unix seconds when the quota recovers; clients no longer parse it out of the copy. */
    resetAt?: number;
    /** Free-quota progress the model service supplied with its business code. */
    quota?: CodeBuddyErrorQuotaProgress;
    /** Client-visible, desensitized extension object the model service supplied (`extra`). */
    extra?: Record<string, unknown>;
}
/** Numbers and cycle the quota banner fills into its title. Unknown keys stay behind the boundary. */
export interface CodeBuddyErrorQuota {
    subject: string;
    consumed?: number;
    limit?: number;
    cycleStart?: string;
    cycleEnd?: string;
    departmentName?: string;
}
/**
 * Free-quota progress, structurally the progress API's object. It is not
 * `quotaExceed`: that one is the exhaustion banner (requires `subject`), and
 * the two may arrive together on the same 6004.
 */
export interface CodeBuddyErrorQuotaProgress {
    model: string;
    /** normal / exhausted / pending_auth / authorized; unknown values are preserved. */
    status?: string;
    percent?: number;
    /** Unix seconds. */
    resetAt?: number;
    sharedModels?: string[];
}
export interface CodeBuddyErrorDisplay {
    /** How clients render the error (`displayType`), e.g. LIMIT_AUTHORIZE. */
    type?: string;
    /** Title text per language (`displayMsg`). */
    message?: Record<string, string>;
    /** Supplementary line per language (`displayTips`). */
    tips?: Record<string, string>;
    /** User actions in display order (`actions`); unknown values are skipped by clients. */
    actions?: string[];
}
export interface CodeBuddyErrorQueue {
    position?: number;
    size?: number | string;
    /** Seconds. */
    estimatedWait?: number;
    /** Seconds until the next status poll. */
    retryAfter?: number;
    userType?: string;
}
export interface ParsedPromptTechnicalError {
    error: CodeBuddyError;
    rpcCode: number;
}
export declare function isCodeBuddyError(value: unknown): value is CodeBuddyError;
/**
 * The redacted diagnostic text of an error body (`data.details`), published as
 * `additionalDetails`. Clients render it where they render the legacy
 * `data.details`: the description line of a custom model error, and the title
 * of a business code the model service gave no display text for. Stack frames,
 * credential-shaped values, local home paths and excess length stay in the server log.
 */
export declare function maskHomeDir(text: string, home?: string, platform?: NodeJS.Platform): string;
export declare function publicDetails(value: unknown): string | undefined;
export declare function codeBuddyErrorFromFailure(failure: unknown, message: string): CodeBuddyError;
export declare function codeBuddyErrorFromRequestError(requestError: Pick<RequestError, 'code' | 'data' | 'message'>): CodeBuddyError;
/**
 * The canonical error an abort reason attributes to the run it stops. A host
 * that stops a run for a cause the user must act on attaches the public error
 * under the `codebuddy.ai/error` key of the reason it aborts with; the run's
 * durable terminal then records that error instead of a cancellation. Any
 * other reason attributes nothing.
 */
export declare function codeBuddyErrorOfAbortReason(reason: unknown): CodeBuddyError | undefined;
/**
 * Read the application core's internal technical outcome. A policy refusal
 * has no error payload and therefore remains a normal ACP refusal.
 */
export declare function readPromptTechnicalError(response: Pick<PromptResponse, '_meta' | 'stopReason'>): ParsedPromptTechnicalError | undefined;
export declare function createCanonicalPromptRequestError(response: Pick<PromptResponse, '_meta' | 'stopReason'>): RequestError | undefined;
/** Standard v2 terminal error; the legacy v1 response remains unchanged. */
export declare function codeBuddyAcpV2Error(error: CodeBuddyError): AcpV2Error;
