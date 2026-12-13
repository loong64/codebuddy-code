import { Session } from '../../vendor/cbc-core/node/index.js';
import { Logger } from '../../workspace/telemetry/lib/common/index.js';
import type { RunContext } from '@openai/agents';
import { MediaFileWriter } from './media-file-writer';
import { MioraMediaClient, MioraMediaError, type MioraModelView } from './miora-media-client';
import { type ImageGenerationOutcome, type ImageGenerationRequest, ImageGenerationService, type ImageModelOption, ImageService } from './tool-protocol';
export declare const IMAGE_GENERATE_CAPABILITY = "image.generate";
/** 服务端对参考图数量的硬上限（resolveRefs），与模型无关 */
export declare const MAX_REFERENCE_IMAGES = 16;
/** 与模型无关的数量上限，选模型 / 列模型之前检查 */
export declare function checkReferenceCount(count: number): void;
/** 把服务端错误改写成 agent 能据此行动的说明；是否可重试以 retryable 为准 */
export declare function describeMioraError(error: MioraMediaError, available?: MioraModelView[]): string;
/**
 * ImageGen 的生成链路（miora-media `image.generate`）：
 * 读能力目录 → 规整并校验 model → 端上预检（只做能在上传参考图之前确定的：模式支持、参考图数量、透明背景）
 * → size 与档位同传时静默丢弃档位 → 上传参考图 → 提交任务 → 轮询 → 下载产物落盘。
 * 档位 / 比例 / 尺寸的白名单校验、等价归一（1K≡1080P）与默认值由服务端 NormalizeImage 负责，端上不重复实现。
 */
export declare class ImageGenerationServiceImpl implements ImageGenerationService {
    protected readonly client: MioraMediaClient;
    protected readonly imageService: ImageService;
    protected readonly mediaFileWriter: MediaFileWriter;
    protected readonly logger: Logger;
    generate(request: ImageGenerationRequest, context: RunContext<Session>): Promise<ImageGenerationOutcome>;
    /** 选模型、预检、规整、上传参考图：都在提交任务之前 */
    private prepare;
    listModels(session?: Session, referenceCount?: number): Promise<ImageModelOption[]>;
    currentModel(session?: Session): Promise<string | undefined>;
    private selectModel;
    /** 只做上传参考图之前就能确定的拒绝，避免白传；其余交给服务端 NormalizeImage */
    private precheck;
    /**
     * 规整成模型声明的写法；size 与档位同传时服务端会拒绝，以 size 为准、档位静默丢弃。
     * 只认精确尺寸的模型（声明了 allowedSizes、没声明比例 / 档位）：比例精确对应某个尺寸时换成该尺寸，否则报错，
     * 不然服务端会放行而上游忽略比例，悄悄出一张别的比例的图。
     * 规整后仍不在支持列表里的值原样发出，由服务端拒绝并列出可选值。
     */
    private shape;
    private uploadReference;
    private saveArtifacts;
    private baseName;
    /** name 由 LLM 给出，可能与已有文件同名：追加序号而不是覆盖 */
    private availablePath;
    private rewrite;
}
