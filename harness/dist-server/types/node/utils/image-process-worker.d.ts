import { type ImageCompressionProfile } from './image-process-core';
import type { TiledImage } from './image-tile-text';
export type ImageProcessWorkerRequest = {
    id: number;
    kind: 'compress';
    bytes: Uint8Array;
    profile?: ImageCompressionProfile;
    fallbackMime: string;
    edge: 'long' | 'short';
} | {
    id: number;
    kind: 'resize';
    bytes: Uint8Array;
    maxLength: number;
    edge: 'long' | 'short';
} | {
    id: number;
    kind: 'tile';
    bytes: Uint8Array;
    mimeType: string;
    profile: ImageCompressionProfile;
};
export type ImageWorkerErrorKind = 'codec_error' | 'worker_error';
export type ImageProcessWorkerResponse = {
    id: number;
    kind: 'compress';
    ok: true;
    threadId: number;
    result?: {
        unchanged: true;
        mime: string;
    } | {
        unchanged: false;
        bytes: Uint8Array;
        mime: string;
    };
    warnings: string[];
} | {
    id: number;
    kind: 'resize';
    ok: true;
    threadId: number;
    result: {
        unchanged: true;
        mime: string;
    } | {
        unchanged: false;
        bytes: Uint8Array;
        mime: string;
    };
    warnings: string[];
} | {
    id: number;
    kind: 'tile';
    ok: true;
    threadId: number;
    result?: TiledImage;
    warnings: string[];
} | {
    id: number;
    kind: 'compress' | 'resize' | 'tile';
    ok: false;
    errorKind: ImageWorkerErrorKind;
    threadId: number;
    error: string;
};
/**
 * Strict positive allowlist for deterministic image-codec rejections (unsupported MIME / non-image buffer /
 * Jimp resolution limit). Any resource, allocation, runtime, or unrecognized error fails closed to `worker_error`
 * so transient in-worker failures never silently return the original image or poison UserImageContent's cache.
 */
export declare function isDeterministicCodecError(error: unknown): boolean;
