/** The image operations used by model input preparation, compression and tiling. */
export interface ImageCodecImage {
    readonly bitmap: {
        width: number;
        height: number;
    };
    getMIME(): string;
    /** Unknown opacity keeps the original format before trying JPEG compression. */
    hasAlpha?(): boolean;
    quality(value: number): ImageCodecImage;
    resize(width: number, height: number): ImageCodecImage;
    encode(mimeType: string): Promise<{
        data: Buffer;
        mimeType: string;
    }>;
    /** Copies a region into a new image; the source stays untouched. */
    extract?(x: number, y: number, width: number, height: number): Promise<ImageCodecImage>;
}
export interface ReadImageOptions {
    /** Force full pixel decoding so truncated/corrupt payloads fail fast even when metadata succeeds. */
    validate?: boolean;
    /**
     * When true (default), sharp inspects alpha transparency for images whose container has an alpha
     * channel so opaque RGBA screenshots match Jimp.hasAlpha() === false. Pass `false` on callers
     * that never consult `hasAlpha()` (e.g. tiling, resize, convertToJpeg) to skip the extra pass.
     */
    inspectOpacity?: boolean;
}
export type ImageCodecBackend = 'jimp' | 'sharp';
/** Host-provided execution gate (e.g. Pod-global concurrency broker across session_worker threads). */
export interface ImageCodecExecutionGate {
    run<T>(fn: () => Promise<T>): Promise<T>;
}
export interface SharpMetadataLike {
    width?: number;
    height?: number;
    format?: string;
    hasAlpha?: boolean;
    orientation?: number;
}
export interface SharpRawInfoLike {
    width: number;
    height: number;
    channels: number;
}
export interface SharpStatsLike {
    isOpaque: boolean;
}
export interface SharpExtractRegionLike {
    left: number;
    top: number;
    width: number;
    height: number;
}
export interface SharpPipelineLike {
    metadata(): Promise<SharpMetadataLike>;
    stats?(): Promise<SharpStatsLike>;
    ensureAlpha?(): SharpPipelineLike;
    extractChannel?(channel: number | 'red' | 'green' | 'blue' | 'alpha'): SharpPipelineLike;
    extract?(region: SharpExtractRegionLike): SharpPipelineLike;
    rotate(): SharpPipelineLike;
    resize(width: number, height: number, options?: {
        fit?: 'fill' | 'inside' | 'cover' | 'contain' | 'outside';
    }): SharpPipelineLike;
    flatten(options?: {
        background?: {
            r: number;
            g: number;
            b: number;
        };
    }): SharpPipelineLike;
    jpeg(options?: {
        quality?: number;
    }): SharpPipelineLike;
    png(): SharpPipelineLike;
    webp(options?: {
        quality?: number;
    }): SharpPipelineLike;
    raw(): SharpPipelineLike;
    toBuffer(): Promise<Buffer>;
    toBuffer(options: {
        resolveWithObject: true;
    }): Promise<{
        data: Buffer;
        info: SharpRawInfoLike;
    }>;
}
export interface SharpCreateOptionsLike {
    limitInputPixels?: number | boolean;
    raw?: {
        width: number;
        height: number;
        channels: 1 | 2 | 3 | 4;
    };
}
export interface SharpModuleLike {
    (input: Buffer, options?: SharpCreateOptionsLike): SharpPipelineLike;
    concurrency?(concurrency?: number): number;
    cache?(options?: boolean): unknown;
}
export interface NativeSharpCodecConfig {
    sharp?: SharpModuleLike;
    executionGate?: ImageCodecExecutionGate;
    workerConcurrency?: number;
}
