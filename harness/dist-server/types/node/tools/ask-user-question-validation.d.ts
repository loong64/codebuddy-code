import type { ToolResult } from './tool-protocol';
/** Shared by pre-render validation and the tool schema so their hard limits cannot drift. */
export declare const ASK_USER_QUESTION_MAX_QUESTIONS = 4;
export declare const ASK_USER_QUESTION_MAX_HEADER_LENGTH = 12;
export declare const ASK_USER_QUESTION_MIN_OPTIONS = 2;
export declare const ASK_USER_QUESTION_MAX_OPTIONS = 4;
export declare const ASK_USER_QUESTION_SHAPE_HINT = "Expected shape: {\"questions\": [{\"question\": \"...\", \"header\": \"...\", \"options\": [{\"label\": \"...\", \"description\": \"...\"}, {\"label\": \"...\", \"description\": \"...\"}]}]}.";
/**
 * Copy-paste payload for REPL / Code Mode. Catalog schema collapses `questions`
 * to `object`; without this the model returns a placeholder string instead of
 * calling the sandbox global.
 */
export declare const ASK_USER_QUESTION_CALL_EXAMPLE = "AskUserQuestion({ questions: [{ question: \"Which approach?\", header: \"Approach\", options: [{ label: \"Explore first\", description: \"Read the code\" }, { label: \"Try it\", description: \"Run the CLI\" }] }] })";
/**
 * Validate AskUserQuestion params before normalization / UI rendering.
 *
 * Aligns with `AskUserQuestionParameters` / `QuestionSchema` / `OptionSchema`
 * so pre-prompt validation and post-answer schema validation (e.g. REPL / PTC
 * catalog AJV checks) enforce the exact same contract:
 * - 1-4 questions, required fields, types, and no unknown properties
 * - header length <= 12 characters
 * - 2-4 options per question (with at least 2 non-empty option labels)
 * - unique question texts and unique option labels within each question
 * - optional `answers` (`Record<string, string>`) and `metadata` (`{ source?: string }`)
 *
 * Multiple issues are aggregated (Read-tool error format) so the model can fix
 * everything in one round-trip.
 *
 * @returns the error message, or `undefined` when params are valid.
 */
export declare function validateAskUserQuestionParams(input: any): string | undefined;
/** Share the correctable parameter-error result without displaying or executing a question. */
export declare function askUserQuestionValidationResult(validationError: string): ToolResult;
