import type { Session } from '../../vendor/cbc-core/node/index.js';
/** Flat ACP meta keys a real-time assistant frame carries for model attribution. */
export declare const ACP_REQUEST_MODEL_ID_META_KEY = "codebuddy.ai/requestModelId";
export declare const ACP_REQUEST_MODEL_NAME_META_KEY = "codebuddy.ai/requestModelName";
export interface RequestModelAttribution {
    readonly id: string;
    readonly name?: string;
}
/**
 * The model this Session's current run was requested with.
 *
 * `session.telemetry` is the per-run snapshot taken when the run started (and
 * refreshed when a queued model switch commits), so it is the closest live
 * equivalent of the `providerData.requestModelId` that replay reads off a
 * history item. Once the run settles telemetry is cleared; the durable runtime
 * model (`requestOptions.model` / `options.model`) then keeps the last request
 * model available for late frames.
 *
 * Never resolve the model from a parent Session for a child frame: callers pass
 * the child Session (or `null` when it is not available) instead.
 */
export declare function resolveRequestModel(session: Session | undefined | null): RequestModelAttribution | undefined;
/**
 * Stamp the request model onto an ACP meta bag without overwriting what the
 * frame already carries (a history item's own `providerData` wins).
 */
export declare function withRequestModelMeta(meta: Record<string, unknown> | undefined, session: Session | undefined | null): Record<string, unknown> | undefined;
/**
 * Which Session owns the model of a frame forwarded from a child Agent.
 *
 * Forwarded child events carry `subagentSession` (the process-local child
 * Session). A child frame without it must not inherit the parent's model, so it
 * maps to `null` (no attribution) instead of the parent.
 */
export declare function frameModelSession(session: Session, event: {
    readonly subagentSession?: Session;
    readonly subagent?: unknown;
}): Session | null;
