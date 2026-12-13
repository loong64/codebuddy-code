import type { ModelThinkingLevel, ThinkingLevel, ThinkingLevelMap } from './types.js';
/** All thinking levels the shared contract knows, in escalation order. */
export declare const EXTENDED_THINKING_LEVELS: readonly ModelThinkingLevel[];
export interface ThinkingCapableModel {
    reasoning?: boolean;
    thinkingLevelMap?: ThinkingLevelMap;
}
/**
 * Port of pi `getSupportedThinkingLevels` (packages/ai/src/models.ts).
 *
 * Reading of a `thinkingLevelMap` entry:
 *   - `null`      → the level is unsupported and must not be offered;
 *   - a string    → supported, sent upstream as that literal;
 *   - absent      → provider default: supported for `off`..`high`, unsupported
 *                   for `xhigh` / `max`, which have to be declared explicitly.
 *
 * A non-reasoning model only supports `off`.
 */
export declare function getSupportedThinkingLevels(model: ThinkingCapableModel): ModelThinkingLevel[];
export interface DerivedReasoningCapabilities {
    /** UI-selectable effort levels, i.e. the supported thinking levels minus `off`. */
    supportedEfforts: ThinkingLevel[];
    /** False iff the catalog marks `off` as unsupported (`thinkingLevelMap.off === null`). */
    canDisableThinking: boolean;
}
/**
 * Derive the `LanguageModel.reasoning` capability fields from catalog data.
 * Returns undefined for non-reasoning models so callers leave the fields alone.
 */
export declare function deriveReasoningCapabilities(model: ThinkingCapableModel): DerivedReasoningCapabilities | undefined;
