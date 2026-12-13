import type { Options, ValidateFunction } from 'ajv';
/** Keep legacy schemas on Draft-07; newer MCP schemas declare their dialect. */
export declare function createToolInputAjv(schema: object, options: Options): Promise<import("ajv/dist/core").default>;
/** Same non-coercing JSON Schema validation for registration and folded input. */
export declare function compileToolInputValidator(schema: object): Promise<ValidateFunction>;
export declare function validateToolInput(name: string, schema: object, input: unknown): Promise<void>;
/**
 * Why a PreToolUse hook's rewritten input does not fit a JSON Schema, if it does not
 * (#167309). Keys the schema does not declare are not an error here.
 * No schema, or one that cannot be compiled, is not checked: the tool keeps its own
 * handling of its input.
 */
export declare function checkHookRewriteAgainstSchema(schema: unknown, input: unknown): Promise<string | undefined>;
/**
 * Why a PreToolUse hook's rewrite does not fit a tool's own schema, if it does not (#167309):
 * the tool's `parameters` as declared (a zod schema, one awaiting conversion, a dynamic one,
 * or JSON Schema). A tool without a usable schema is not checked. Unknown keys are not an error.
 */
export declare function checkHookRewriteForTool(tool: {
    parameters?: unknown;
    __pendingZodSchema?: unknown;
}, input: unknown): Promise<string | undefined>;
/**
 * Recover an array argument from the shapes models send instead of a plain array:
 * a JSON-encoded array string, a `{ item: [...] }` / `{ items: [...] }` wrapper (the schema's
 * `items` keyword misread as a field), a nested `[[...]]` (unless `flattenNested` is off), or one bare string. Anything else is
 * returned unchanged so schema validation still reports it.
 */
export declare function coerceArrayArgument(value: unknown, flattenNested?: boolean): unknown;
/** Drop top-level params the JSON Schema does not declare; returns the params unchanged when nothing is dropped. */
export declare function stripUndeclaredParams(params: unknown, schema: unknown): unknown;
/** Apply {@link coerceArrayArgument} to every top-level property the JSON Schema declares as an array. */
export declare function coerceArrayParams(params: unknown, schema: unknown): unknown;
/**
 * Fields a tool renamed or dropped that carry user content: stripping them silently would lose that content
 * (a reference image, a frame), so name the replacement instead. Returns the error message, if any.
 */
export declare function describeRetiredParams(params: unknown, retired: Readonly<Record<string, string>>): string | undefined;
/**
 * Undeclared fields that carry media (`reference_images` sent to ImageGen, `images` / `start_frame` sent to VideoGen…).
 * Stripping them like other unknown fields would generate without the user's material, so name them and say where
 * the material belongs instead. Returns the error message, if any.
 */
export declare function describeMisplacedMediaParams(params: unknown, schema: unknown, where: string): string | undefined;
