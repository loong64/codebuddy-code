import type { ImageCodecExecutionGate, ImageCodecImage, NativeSharpCodecConfig, ReadImageOptions, SharpModuleLike } from './image-codec-types';
/** Per-worker concurrency cap for native sharp operations (positive integer, default 1). */
export declare const ENV_IMAGE_CODEC_WORKER_CONCURRENCY = "CODEBUDDY_IMAGE_CODEC_WORKER_CONCURRENCY";
export declare const DEFAULT_SHARP_WORKER_CONCURRENCY = 1;
export declare const DEFAULT_SHARP_LIMIT_INPUT_PIXELS = 40000000;
export declare const DEFAULT_SHARP_MAX_DIMENSION = 32768;
/** Register or clear a host-level execution gate (e.g. Pod-global concurrency broker). */
export declare function setImageCodecExecutionGate(gate: ImageCodecExecutionGate | undefined): void;
/**
 * Configure host-provided native sharp runtime and concurrency controls.
 * Safe for cloud hosts (e.g. lamp-agent-pool) to invoke before serving traffic.
 */
export declare function configureNativeSharpCodec(config: NativeSharpCodecConfig): void;
/** Test hook: override sharp dynamic loading; pass `undefined` to restore runtime resolution. */
export declare function setSharpModuleLoaderForTest(loader: (() => SharpModuleLike) | undefined): void;
/** Test hook: reset cached sharp state and concurrency configuration between unit tests. */
export declare function resetSharpCodecStateForTest(): void;
/** Lazily resolve sharp once; returns undefined on load failure so the router can fall back to Jimp. */
export declare function tryLoadSharp(): SharpModuleLike | undefined;
/** Native libvips backend: async off-event-loop decoding under worker/Pod concurrency permits. */
export declare function readImageWithSharp(sharpMod: SharpModuleLike, input: Buffer, options?: ReadImageOptions): Promise<ImageCodecImage>;
