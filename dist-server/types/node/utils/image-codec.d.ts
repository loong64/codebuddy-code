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
/**
 * Whether `readImage` returns a codec that can extract regions. Long-image
 * tiling is skipped on hosts whose codec cannot (the Bun single-file build),
 * so the caller keeps its single-image compression instead.
 */
export declare const IMAGE_CODEC_CAN_EXTRACT = true;
/** Node/Cloud use the existing Jimp decoder; hosts may select a native codec at build time. */
export declare function readImage(input: Buffer, _options?: {
    validate?: boolean;
}): Promise<ImageCodecImage>;
