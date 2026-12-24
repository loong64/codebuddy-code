import type { ImageContentBlock } from '../cli/stream-json-protocol';
export declare const MAX_PROMPT_IMAGE_FILE_BYTES: number;
export declare function localImagePathFromUri(uri: unknown): string | undefined;
export declare function resolveExistingLocalImagePath(metaPath: unknown, uri: unknown): string | undefined;
/** Read a prompt image block, reusing the async preload result when present. */
export declare function readPromptImageBlock(block: unknown, localPath: string, originalFilename?: string, cwd?: string, additionalDirectories?: readonly string[]): ImageContentBlock | undefined;
/**
 * Pre-read local `file://` images off the synchronous ACP conversion path.
 * Results are cached per prompt block (and deduplicated per path within one call).
 */
export declare function preloadPromptImages(prompt: unknown, cwd?: string, additionalDirectories?: readonly string[]): Promise<void>;
export declare function readLocalImageFileAsync(filePath: string, originalFilename?: string, cwd?: string, additionalDirectories?: readonly string[]): Promise<ImageContentBlock | undefined>;
export declare function readLocalImageFile(filePath: string, originalFilename?: string, cwd?: string, additionalDirectories?: readonly string[]): ImageContentBlock | undefined;
