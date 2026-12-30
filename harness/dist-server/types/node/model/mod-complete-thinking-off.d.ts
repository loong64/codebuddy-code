/**
 * Whether product-gateway Chat must force `reasoning_effort=none` when thinking
 * is turned off (#163753).
 *
 * Session-level off always forces `none` for every purpose. Global
 * `alwaysThinkingEnabled=false` still forces `none` on the main conversation,
 * but keeps an explicit non-`none` effort on Mod `$.model.complete` (`mod:*`)
 * so plugins such as Advisor can request `high` without resurrecting thinking
 * for the user's own turns.
 */
export declare function shouldForceProductGatewayThinkingOff(input: {
    readonly sessionThinkingEnabled: boolean | undefined;
    readonly globalThinkingEnabled: boolean | undefined;
    readonly purpose: string | undefined;
    readonly explicitEffort: string | undefined;
}): boolean;
/** Prefer top-level Chat `reasoning_effort`, else nested `reasoning.effort`. */
export declare function readOutboundReasoningEffort(body: {
    readonly reasoning_effort?: unknown;
    readonly reasoning?: {
        readonly effort?: unknown;
    };
} | undefined): string | undefined;
