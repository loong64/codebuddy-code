import { Session } from '../../vendor/cbc-core/node/index.js';
import { Logger } from '../../workspace/telemetry/lib/common/index.js';
import type { RunContext } from '@openai/agents';
import { MediaFileWriter } from './media-file-writer';
import { MioraMediaClient, MioraMediaError, type MioraModelView, type MioraTaskView } from './miora-media-client';
import { type ImageGenerationOutcome, type ImageGenerationRequest, ImageGenerationService, type ImageModelOption, ImageService, type RetrievedMediaOutcome, type TaskRetrieveOptions } from './tool-protocol';
export declare const IMAGE_GENERATE_CAPABILITY = "image.generate";
/** 服务端对参考图数量的硬上限（resolveRefs），与模型无关 */
export declare const MAX_REFERENCE_IMAGES = 16;
/** 与模型无关的数量上限，选模型 / 列模型之前检查 */
export declare function checkReferenceCount(count: number): void;
/** 把服务端错误改写成 agent 能据此行动的说明；是否可重试以 retryable 为准 */
export declare function describeMioraError(error: MioraMediaError, available?: MioraModelView[]): string;
/** 任务失败 / 取消：只上报，不重试（重新生成会新建任务、再扣费） */
export declare function describeTaskFailure(task: MioraTaskView, label: string): string;
/**
 * ImageGen 的生成链路（miora-media `image.generate`）：
 * 读能力目录 → 规整并校验 model → 端上预检（只做能在上传参考图之前确定的：模式支持、参考图数量、透明背景）
 * → size 与档位同传时静默丢弃档位 → 上传参考图 → 提交任务 → 轮询 → 下载产物落盘。
 * 参考图未指定形状时补充模型支持的比例，最终参数校验与尺寸转换由服务端 NormalizeImage 负责。
 */
export declare class ImageGenerationServiceImpl implements ImageGenerationService {
    protected readonly client: MioraMediaClient;
    protected readonly imageService: ImageService;
    protected readonly mediaFileWriter: MediaFileWriter;
    protected readonly logger: Logger;
    generate(request: ImageGenerationRequest, context: RunContext<Session>): Promise<ImageGenerationOutcome>;
    retrieve(taskId: string, options: TaskRetrieveOptions, context: RunContext<Session>): Promise<RetrievedMediaOutcome>;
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
    /** 按 task id 取回的产物：优先用请求的名字，否则用任务 id；重复取回时由 availablePath 追加序号 */
    private retrievedBaseName;
    /** name 由 LLM 给出，可能与已有文件同名：追加序号而不是覆盖 */
    private availablePath;
    private rewrite;
    /** 取任务详情失败：id 不存在或不属于当前账号时直接告诉用户，不重试 */
    private rewriteTaskFetch;
    /**
     * 等待已提交任务失败：任务可能仍在跑、也可能已计费。不能再发起生成，否则会多建一个任务；
     * 需要稍后再取时用同一个 task_id。
     */
    private rewriteTaskWait;
}
