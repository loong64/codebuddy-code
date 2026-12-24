/**
 * Pure parser, normalizer, alias resolver, and output sanitizer for WeCom slash commands.
 *
 * Design goals:
 * - Zero false positives on filesystem paths (`/Users/foo/bar`), API paths (`/api/v1/test`),
 *   comments (`//comment`), bare slashes (`/`), or prose (`@bot 不要 /clear`).
 * - Robust group-chat `@bot /cmd args` extraction, handling full-width `@` / spaces,
 *   multiline arguments, multi-word bot names, and trailing `@bot` on zero-arg control commands.
 * - Strict output sanitization: strip ANSI escape codes, unwrap internal `<system-reminder>` tags,
 *   redact credentials/tokens, and bound total size.
 */
export interface WecomSlashParseOptions {
    /** Message chat type: 'single' | 'group' | 'topic'. Topic posts never trigger slash commands. */
    chattype?: string;
    /** Known bot display names / aliases (e.g. displayName, productName, instanceId). */
    botNames?: readonly string[];
    /** Recent ordinary messages addressed to this bot in the same group (for multi-word bot names). */
    knownAddressedTexts?: readonly string[];
}
export interface ParsedWecomSlashCommand {
    /** Raw command token with leading `/`, preserving original casing (e.g. `/MySkill`). */
    rawCommand: string;
    /** Normalized command token (ASCII lowercased, CJK exact, e.g. `/help`, `/清空`). */
    name: string;
    /** Canonical command name after alias resolution (e.g. `/cancel` -> `/stop`, `/清空` -> `/clear`). */
    canonicalName: string;
    /** Raw argument text after the command token (preserving newlines & quoting). */
    rawArgs: string;
    /** Whitespace-split argument tokens (matching CommandManager.parseCommand semantics). */
    args: string[];
    /** Clean `/cmd args` string with any `@bot` mention stripped (ready for agent pipeline). */
    normalizedInput: string;
    /** Whether a leading/trailing group `@mention` was stripped. */
    hadMentionPrefix: boolean;
    /** Whether the command token ends with a common file extension (e.g. `.ts`, `.md`, `.json`). */
    looksLikeFilename: boolean;
}
/** Resolve canonical command name for aliases (ASCII case-insensitive, CJK exact). */
export declare function resolveWecomSlashAlias(name: string): string;
/**
 * Strip leading `@mention` prefix(es) from a group chat message using known bot names and
 * Unicode-aware whitespace (` `, `\t`, `\u00A0`, `\u2005`, `\u3000`, newlines).
 * Returns `''` when the entire text consists solely of `@mention` token(s).
 */
export declare function stripWecomAtMentions(text: string, options?: Pick<WecomSlashParseOptions, 'botNames'>): string;
/**
 * Determine whether a message paired with inbound media/quote carries no substantive text
 * beyond a bare `@Bot` / multi-word `@Bot Display Name` / `@Other @Bot` mention.
 */
export declare function isWecomMentionOnlyAttachmentPrompt(text: string, options?: Pick<WecomSlashParseOptions, 'botNames'>): boolean;
/**
 * Parse a WeCom message text into a structured slash command, or return `null`
 * if the input is ordinary text / path / URL / comment / channel post.
 */
export declare function parseWecomSlashCommand(rawText: string, options?: WecomSlashParseOptions): ParsedWecomSlashCommand | null;
/** Validate a session ID argument to reject path traversal or control-character injection. */
export declare function validateWecomSessionId(sessionId: string): boolean;
/**
 * Sanitize command stdout/errors for WeCom Markdown delivery:
 * 1. Strip ANSI color/control escape sequences.
 * 2. Unwrap internal `<system-reminder>` XML tags (e.g. from /effort ultracode).
 * 3. Redact secrets/tokens (and any explicitly supplied runtime secret values).
 * 4. Cap extreme byte length so WeCom isn't flooded.
 */
export declare function sanitizeWecomCommandOutput(text: string, options?: {
    maxBytes?: number;
    extraSecrets?: readonly string[];
}): string;
/** Suggest closest known commands for an unknown `/xxx` typo (edit distance <= 2 or prefix). */
export declare function suggestSimilarCommands(unknownName: string, candidates: readonly string[], limit?: number): string[];
