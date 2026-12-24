/**
 * Image parts of a model request, resolved once for both wires: chat completions
 * (`ModelRequestProcessorImpl.normalizeMessageImages`) and the Responses API
 * (`responses-images.ts`) only map the result onto their own part shapes.
 * - `image_url`: data URLs are validated and normalized, other URLs pass through;
 * - `image` (MCP; `image` once SDK-normalized, raw `data` + `mimeType`): base64 is prepared,
 *   remote URLs pass through;
 * - `image_blob_ref` (session-store dehydration): rehydrated, then prepared like any input.
 */
type Part = Record<string, any>;
/** Recognize an old blob reference; actual reads still require a verified content identity. */
export declare function legacyToolImageBlobRef(value: unknown): Part | undefined;
/** Require evidence of the legacy image format, not merely a business row's type tag. */
export declare function isLegacyToolImagePart(part: Part | null): boolean;
/** Decode legacy images stored as tool text. Other outputs must keep their original bytes. */
export declare function decodeLegacyToolImageParts(content: string, allowSingleImage?: boolean): Part[] | undefined;
/** Project siblings of legacy images onto supported Chat block shapes without losing their text. */
export declare function chatLegacyToolPart(part: Part | null): Part;
/** Unknown JSON parts, including primitives, are data for the model, not wire types. */
export declare function legacyToolPartText(part: unknown): string;
export type PreparedImage = {
    ok: true;
    dataUrl: string;
} | {
    ok: false;
    reason: string;
};
export interface ImagePartDeps {
    /** Data URL of the blob, or undefined when it is gone. */
    rehydrate(ref: Part): Promise<string | undefined>;
    /** Text standing in for a blob that is gone. */
    placeholder(ref: Part): string;
    prepare(raw: string, fallbackMimeType: string): Promise<PreparedImage>;
    warn(message: string): void;
    /** Text standing in for an image that fails to decode or rehydrate. */
    errorPlaceholder: string;
}
/** An image for the wire (with the part's `image_url` options), or the text replacing it. */
export type ResolvedImage = {
    url: string;
    options?: Part;
} | {
    text: string;
};
export declare function resolveImageUrl(url: string, deps: ImagePartDeps, options?: Part): Promise<ResolvedImage> | ResolvedImage;
export declare function resolveBlobRef(ref: Part, deps: ImagePartDeps): Promise<ResolvedImage>;
/** Resolves an image part; undefined for any other part, MCP images without data included. */
export declare function resolveImagePart(part: Part, deps: ImagePartDeps): Promise<ResolvedImage | undefined>;
export {};
