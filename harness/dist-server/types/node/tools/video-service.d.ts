import { Session } from '../../vendor/cbc-core/node/index.js';
import { Logger } from '../../workspace/telemetry/lib/common/index.js';
import type { RunContext } from '@openai/agents';
import { SettingsManager } from '../settings';
import { MediaFileWriter } from './media-file-writer';
import { MioraMediaClient } from './miora-media-client';
import { ImageService, type RetrievedMediaOutcome, type TaskRetrieveOptions, type VideoGenerationOutcome, type VideoGenerationRequest, type VideoGenType, type VideoInputs, type VideoModelOption, VideoService } from './tool-protocol';
export declare const VIDEO_GENERATE_CAPABILITY = "video.generate";
/** 首 / 尾帧与参考素材互斥（服务端同样拒绝）；都没有为纯文本 */
export declare function inferVideoType(request: VideoInputs): VideoGenType;
/**
 * 与模型无关的输入组合校验（服务端 NormalizeVideo 同口径），在选模型、列模型之前做：
 * 组合本身不成立时换哪个模型都没用，先报这个才不会误导 agent 去换模型。
 */
export declare function checkVideoInputs(inputs: VideoInputs): void;
export declare function describeVideoInputs(inputs: VideoInputs): string;
/**
 * VideoGen 的生成链路（miora-media `video.generate`）：
 * 读能力目录 → 规整并校验 model → 端上预检（只做上传素材之前就能确定的：输入类型、素材种类与数量、audio 开关）
 * → 上传素材 → 提交任务 → 轮询 → 下载产物落盘。
 * 档位 / 比例 / 时长的白名单校验、等价归一（1K≡1080P）与默认值由服务端 NormalizeVideo 负责，端上只规整写法。
 */
export declare class VideoServiceImpl implements VideoService {
    protected readonly client: MioraMediaClient;
    protected readonly imageService: ImageService;
    protected readonly settingsManager: SettingsManager;
    protected readonly mediaFileWriter: MediaFileWriter;
    protected readonly logger: Logger;
    generate(request: VideoGenerationRequest, context: RunContext<Session>): Promise<VideoGenerationOutcome>;
    retrieve(taskId: string, options: TaskRetrieveOptions, context: RunContext<Session>): Promise<RetrievedMediaOutcome>;
    /** 选模型、预检、规整、上传素材：都在提交任务之前 */
    private prepare;
    listModels(session?: Session, inputs?: VideoInputs): Promise<VideoModelOption[]>;
    checkInputs(inputs: VideoInputs): void;
    currentModel(session?: Session): Promise<string | undefined>;
    /**
     * 用户偏好的视频模型（/model:video-gen 写入 textToVideoModel）：session options > 环境变量 > 合并设置；
     * `auto` 视为未设置。文生与图生共用一个偏好；旧的 imageToVideoModel 仅在未设置时作兼容。
     */
    readPreference(session?: Session): Promise<string | undefined>;
    private selectModel;
    /** 只做上传素材之前就能确定、与模型相关的拒绝，避免白传（视频素材可达 200 MB）；其余交给服务端 NormalizeVideo */
    private precheck;
    private uploadMedia;
    private readAudioVisual;
    private saveArtifacts;
    private baseName;
    /** 按 task id 取回的产物：优先用请求的名字，否则用任务 id；重复取回时由 availablePath 追加序号 */
    private retrievedBaseName;
    /** name 由 LLM 给出，可能与已有文件同名：追加序号而不是覆盖 */
    private availablePath;
    /** 取任务详情失败：id 不存在或不属于当前账号时直接告诉用户，不重试 */
    private rewriteTaskFetch;
    /**
     * 等待已提交任务失败：任务可能仍在跑、也可能已计费。不能再发起生成，否则会多建一个任务；
     * 需要稍后再取时用同一个 task_id。
     */
    private rewriteTaskWait;
    /**
     * 服务端报错用的是后端字段名，换成工具参数名（seconds → duration，audio → generate_audio）；
     * 时长报错不带可选值（`seconds 7 is not supported`），按模型规格补上，agent 才能据此重试。
     */
    private rewrite;
}
