import { Session } from '../../vendor/cbc-core/node/index.js';
import { Logger } from '../../workspace/telemetry/lib/common/index.js';
import { SettingsManager } from '../settings';
import { ImageService, type UploadImage } from './tool-protocol';
export declare function isUnsetModel(value: string | undefined): value is undefined;
/** miora-media 图片上传限制（服务端 storage.max_image_bytes 默认 30 MiB；probeImage 拒绝超过 8192×8192 的图） */
export declare const MIORA_IMAGE_UPLOAD_LIMITS: {
    readonly maxBytes: number;
    readonly maxPixels: number;
    readonly allowedMimes: Set<string>;
};
/**
 * 参考图读取与生图模型偏好读取。生图本身走 miora-media（ImageGenerationService）；
 * 这里保留给 ImageGen / VideoGen（参考图上传）与 ImageGenerationService（偏好）复用的部分。
 */
export declare class ImageServiceImpl implements ImageService {
    protected readonly logger: Logger;
    protected readonly settingsManager: SettingsManager;
    /**
     * 读取参考图并收进 miora-media 上传限制。支持本地路径、data URL、纯 base64、HTTP(S) URL。
     * 全程只处理字节：不拼 data URL、不对载荷跑正则；MIME 以文件头魔数为准（扩展名与声明都可能是错的）。
     * 超过体积 / 像素上限或格式不在白名单（GIF / BMP / TIFF）时端上自动缩小或转码，不把转换推给 agent。
     */
    readUploadImage(imageInput: string, signal?: AbortSignal, session?: Session): Promise<UploadImage>;
    private readImageBytes;
    private decodeBase64;
    /**
     * 纯 base64 图片：至少 100 字符、只含 base64 字符集，且开头解码出图片魔数。
     * 不能用「不含 /」判断：`/` 是 base64 字符，绝大多数真实图片的 base64 都含有它；
     * 带扩展名的路径含 `.`，不在字符集内，靠魔数再排除无扩展名的长路径。
     */
    private isLikelyBase64;
    /**
     * 从错误中提取错误信息
     */
    extractErrorMessage(error: unknown): string;
    /**
     * 用户偏好的生图模型（/model:image-gen 写入 textToImageModel）：session options > 环境变量 > 合并设置；
     * `auto` 视为未设置。只有一个偏好，生成与改图共用；旧的 imageToImageModel 仅在未设置时作兼容。
     */
    readPreference(session?: Session): Promise<string | undefined>;
}
