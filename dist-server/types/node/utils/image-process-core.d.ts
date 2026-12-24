import type { TiledImage } from './image-tile-text';
export declare const JIMP_MIME_JPEG = "image/jpeg";
export interface ImageCompressionProfile {
    /** 缩放基准边最大像素数（由 edge 选择长边或短边） */
    maxDimension: number;
    /** base64 编码后最大字节数 */
    maxBase64Size: number;
    /** 原始字节估算上限（≈ base64Size × 0.75） */
    maxRawBytes: number;
    /** JPEG 质量降级阶梯，逐级尝试直到满足大小限制 */
    jpegQualities: readonly number[];
}
export interface CompressedImageResult {
    buffer: Buffer;
    mime: string;
}
export type ImageCompressionWarningLogger = (message: string, error?: unknown) => void;
/** 直接按字节判定，不为了比大小而造 base64 副本。 */
export declare function isBufferWithinProfileSizeLimit(byteLength: number, profile: ImageCompressionProfile): boolean;
export declare function isJimpResolutionLimitError(error: unknown): boolean;
export declare function isRuntimeResourceError(error: unknown): boolean;
/**
 * 计算重编码的目标基准边长度。
 *
 * 先满足 `profile.maxDimension`；若原图体积本身已超大小上限，说明它**必然**要被重编码，
 * 此时按面积比再收一档（留 15% 安全边际），让编码在缩小后的图上做。
 */
export declare function resolveTargetDimension(byteLength: number, longest: number, profile: ImageCompressionProfile): number;
/**
 * 文件头快路径：仅凭文件头尺寸 + 原始字节数即可确定无需缩放与重编码时，跳过纯 JS 全量解码。
 *
 * `Math.min(w, h)` 与 `Math.max(w, h)` 对 EXIF 90°/270° 旋转保持不变，因此不会受方向元数据影响。
 */
export declare function canBypassImageDecode(buffer: Buffer, profile: ImageCompressionProfile | undefined, fallbackMime: string, edge: 'long' | 'short'): boolean;
export declare function canBypassImageResize(buffer: Buffer, maxLength: number, magicMime: string | undefined, edge: 'long' | 'short'): boolean;
export type ResizedImageResult = {
    unchanged: true;
    mime: string;
} | {
    unchanged: false;
    buffer: Buffer;
    mime: string;
};
export declare function resizeImageBufferCore(buffer: Buffer, maxLength: number, edge: 'long' | 'short'): Promise<ResizedImageResult>;
export declare function compressImageBufferCore(buffer: Buffer, profile: ImageCompressionProfile | undefined, fallbackMime: string, edge?: 'long' | 'short', logWarning?: ImageCompressionWarningLogger): Promise<CompressedImageResult | undefined>;
export declare function tileImageBufferCore(buffer: Buffer, mimeType: string, profile: ImageCompressionProfile, logWarning?: ImageCompressionWarningLogger): Promise<TiledImage | undefined>;
