import { type LookupFunction } from '../utils/network-address-utils';
export declare const SEARCHED_IMAGES_DIR = "searched-images";
export declare const IMAGE_DOWNLOAD_CONCURRENCY = 4;
export declare const IMAGE_DOWNLOAD_TIMEOUT_MS = 10000;
/**
 * 整批下载的墙钟上限。单跳 10s 只约束一次请求，重定向链和多轮并发会叠加：
 * 12 张图 / 并发 4 / 每张最多 4 跳，最坏能把一次 WebSearch 拖到 ~120s。
 */
export declare const IMAGE_DOWNLOAD_TOTAL_TIMEOUT_MS = 30000;
export declare const IMAGE_DOWNLOAD_MAX_BYTES: number;
export declare const IMAGE_DOWNLOAD_MAX_TOTAL_BYTES: number;
type ImageFetch = (url: string, init: RequestInit & {
    dispatcher?: unknown;
}) => Promise<Response>;
export interface DownloadableSearchImage {
    url: string;
    localPath?: string;
}
export interface DownloadSearchImagesOptions {
    query: string;
    images: DownloadableSearchImage[];
    signal?: AbortSignal;
    outputDir?: string;
    fetchImpl?: ImageFetch;
    /** 测试注入的 DNS。生产路径走系统解析，并由 dispatcher 绑到同一次连接。 */
    resolve?: LookupFunction;
    maxBytesPerImage?: number;
    maxTotalBytes?: number;
    totalTimeoutMs?: number;
}
/** 从文件头魔数判断图片扩展名。无法识别时返回 undefined。 */
export declare function extensionFromMagic(buffer: Buffer): string | undefined;
/**
 * 把文搜图结果下载到工作区 searched-images/。单张失败不抛出，调用方保留远程直链。
 * 文件名只由 query、时间和序号派生，不使用远程 URL。
 */
export declare function downloadSearchImages(options: DownloadSearchImagesOptions): Promise<void>;
export {};
