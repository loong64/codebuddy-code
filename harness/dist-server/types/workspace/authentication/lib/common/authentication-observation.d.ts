import { type Span } from '../../../telemetry/lib/common/index.js';
/** Login observation helpers. Every export swallows its own failures; authentication never depends on them. */
/** W3C context for the login chain only; the shared Span.requestHeaders stay legacy-only. */
export declare function loginTraceCarrier(span?: Span): {
    traceparent?: string;
    tracestate?: string;
};
/** Only for a host that registered login observation; other products keep their legacy login trace unchanged. */
export declare function addLoginSpanEvent(span: Span | undefined, name: string, attributes?: Record<string, string>): void;
/** Host login observation context registered together with setLoginStepCallback. */
export interface LoginObservationContext {
    /** Reauthentication correlation (`recovery_of_loss_id` / `previous_auth_session_id`). */
    recovery?: Record<string, string>;
    /** The host's login attempt ID; the web login page records it as the owner of its journey. */
    journeyOwnerId?: string;
    /** Entry context of the host-owned login journey. */
    traceparent?: string;
    /** Called once when a token/account poll phase settles. */
    onPollPhase?: (summary: LoginPollSummary) => void;
    /** Called by the host's external URI opener, the only place that sees the real open result. */
    onBrowserOpen?: (result: LoginBrowserOpenResult, durationMs: number) => void;
}
export declare function setLoginObservationContext(context?: LoginObservationContext): void;
/** `rejected`: the system declined to open it; `failed`: opening threw; `unavailable`: no opener. */
export type LoginBrowserOpenResult = 'opened' | 'rejected' | 'failed' | 'unavailable';
/** The opener serves every external link; only the login page carrying this attempt's owner ID is reported. */
export declare function reportLoginBrowserOpen(uri: string, result: LoginBrowserOpenResult, durationMs: number): void;
/** One summary per poll phase. Never the token, the account body or a per-request record. */
export interface LoginPollSummary {
    phase: 'token' | 'account';
    result: 'succeeded' | 'timeout' | 'cancelled' | 'failed';
    attempts: number;
    durationMs: number;
    /** Failure only: business code, else HTTP status, else network error code. */
    errorCode?: string;
    errorMessage?: string;
    requestId?: string;
    errorType?: string;
}
/**
 * Wraps one poll phase and returns its promise unchanged. Without a host observer it only calls `run`.
 * Requests are counted by the HTTP interceptor (observeAuthResponse) while the phase is active.
 * The observer is captured up front: a timed-out phase settles after the login already cleared its context.
 */
export declare function observeLoginPoll<T>(phase: LoginPollSummary['phase'], run: () => Promise<T>): Promise<T>;
export declare function appendLoginTraceParams(url: URL, span?: Span): void;
/** Web login page parameters that join the host login journey. */
export declare function appendLoginObservationParams(url: URL, handoffSpan?: Span): void;
/**
 * Why a process is logging out, attached for login-state loss observation only. Logout behaves the
 * same with or without it. Never credentials, request bodies or full URLs.
 */
export interface LogoutOrigin {
    /** e.g. `user_logout`, `auth_error`, `session_expired`, `unauthorized_response`, `acp_reauthenticate`. */
    reason: string;
    /** Absent: the observer keeps its own classification. */
    intent?: 'explicit_logout' | 'unexpected' | 'expected_transition';
    /** Entry point that decided to log out, e.g. `renderer.auth_expired`, `cli.fetch_interceptor`. */
    trigger?: string;
    evidence?: Record<string, string | number | boolean>;
}
/** Narrow host hook: no credential/header objects or telemetry implementation cross this boundary. */
export interface AuthRequestObservationInput {
    method?: string;
    url?: string;
    traceparent?: string;
}
export type AuthRequestObservation = (request: AuthRequestObservationInput) => ((status?: number, businessCode?: number) => void) | undefined;
export declare function setAuthRequestObservation(observer?: AuthRequestObservation): void;
export declare function observeAuthRequest(config: {
    method?: string;
    url?: string;
    headers?: Record<string, unknown>;
}): void;
/** `outcome` is the axios response or error as the interceptor received it. */
export declare function observeAuthResponse(config: unknown, status?: number, businessCode?: unknown, outcome?: unknown): void;
