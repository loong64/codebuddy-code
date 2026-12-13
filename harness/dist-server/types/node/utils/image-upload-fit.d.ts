export interface ImageUploadLimits {
    /** 上传后的最大字节数 */
    maxBytes: number;
    /** 最大像素数（宽 × 高） */
    maxPixels: number;
    /** 可原样上传的 MIME */
    allowedMimes: ReadonlySet<string>;
}
export interface FittedImage {
    data: Buffer;
    mimeType: string;
    /** 是否经过缩小 / 转码；false 表示原字节 */
    converted: boolean;
}
/**
 * 把图片收进上传限制。格式可接受、字节数与像素数都不超限时原样返回，不解码；
 * 否则只解码一次，按需等比缩小并重新编码（原图是 JPEG 或确认不透明时编码 JPEG，否则 PNG 以保留透明），
 * 直到不超过 maxBytes。收不进去或无法解码时抛错。
 */
export declare function fitImageForUpload(buffer: Buffer, limits: ImageUploadLimits): Promise<FittedImage>;
