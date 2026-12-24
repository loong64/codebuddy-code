import { configureNativeSharpCodec, DEFAULT_SHARP_LIMIT_INPUT_PIXELS, DEFAULT_SHARP_MAX_DIMENSION, DEFAULT_SHARP_WORKER_CONCURRENCY, ENV_IMAGE_CODEC_WORKER_CONCURRENCY, setImageCodecExecutionGate, setSharpModuleLoaderForTest } from './image-codec-sharp';
import type { ImageCodecBackend, ImageCodecImage, ReadImageOptions } from './image-codec-types';
import { isBmpBuffer } from './image-preparation-guard';
export type { ImageCodecBackend, ImageCodecExecutionGate, ImageCodecImage, NativeSharpCodecConfig, ReadImageOptions, SharpCreateOptionsLike, SharpExtractRegionLike, SharpMetadataLike, SharpModuleLike, SharpPipelineLike, SharpRawInfoLike, SharpStatsLike, } from './image-codec-types';
export { configureNativeSharpCodec, DEFAULT_SHARP_LIMIT_INPUT_PIXELS, DEFAULT_SHARP_MAX_DIMENSION, DEFAULT_SHARP_WORKER_CONCURRENCY, ENV_IMAGE_CODEC_WORKER_CONCURRENCY, isBmpBuffer, setImageCodecExecutionGate, setSharpModuleLoaderForTest, };
/**
 * Whether `readImage` returns a codec that can extract regions. Long-image
 * tiling is skipped on hosts whose codec cannot (the Bun single-file build),
 * so the caller keeps its single-image compression instead.
 */
export declare const IMAGE_CODEC_CAN_EXTRACT = true;
/** Opt-in env switch: `sharp` enables the native libvips backend with Jimp load-failure fallback; default is `jimp`. */
export declare const ENV_IMAGE_CODEC = "CODEBUDDY_IMAGE_CODEC";
export declare function resolveRequestedImageCodecBackend(): ImageCodecBackend;
/**
 * Returns true when `CODEBUDDY_IMAGE_CODEC=sharp` is active and the native module loaded cleanly.
 * Used by the image worker runner to avoid spawning redundant nested Jimp worker threads for sharp.
 */
export declare function isNativeSharpCodecActive(): Promise<boolean>;
/** Test hook: reset cached codec state and concurrency configuration between unit tests. */
export declare function resetImageCodecStateForTest(): void;
/**
 * Decode an image buffer via the configured backend.
 *
 * Default is Jimp (`image-codec-jimp.ts`). When `CODEBUDDY_IMAGE_CODEC=sharp` is set
 * (cloud pods), delegates to `image-codec-sharp.ts`; fallback to Jimp occurs ONLY when
 * the native sharp module cannot be loaded (or for BMP inputs, which prebuilt libvips
 * does not decode). Runtime errors on corrupt or oversized images fail directly.
 */
export declare function readImage(input: Buffer, options?: ReadImageOptions): Promise<ImageCodecImage>;
