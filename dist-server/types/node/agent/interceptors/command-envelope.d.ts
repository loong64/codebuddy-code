/** User command text plus the hidden context that must survive a rewrite. */
export interface CommandEnvelope {
    text: string;
    hiddenContext: string;
}
/**
 * Unwrap supported client envelopes without changing the command text.
 *
 * It supports a channel nested inside `<user_query>` and a channel wrapping
 * the whole hidden-context envelope. This keeps command dispatch and early
 * compact routing aligned across protocol envelope combinations.
 */
export declare const parseCommandEnvelope: (text: string) => CommandEnvelope;
/** Restore hidden context after an interceptor rewrites the visible command. */
export declare const restoreCommandHiddenContext: (envelope: CommandEnvelope, text: string) => string;
