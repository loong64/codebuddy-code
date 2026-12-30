import { RestOperations } from '@celljs/http';
import { AuthenticationManager } from '../../workspace/authentication/lib/common/index.js';
import { Session } from '../../vendor/cbc-core/node/index.js';
import { AbTestService, ProductManager } from '../../workspace/product/lib/common/index.js';
import { Logger } from '../../workspace/telemetry/lib/common/index.js';
import { SettingsManager } from '../settings/settings-protocol';
/** 显式覆盖 miora-media 服务地址（含 /miora/v1 前缀）；未设置时用 product.endpoint 拼 /miora/v1 */
export declare const ENV_KEY_MIORA_MEDIA_ENDPOINT = "CODEBUDDY_MIORA_MEDIA_ENDPOINT";
/** 模型档位规格（miora ImageModelConfig 子集），随 /capabilities 下发 */
export interface MioraImageCaps {
    displayName?: string;
    allowedResolutions?: string[];
    defaultResolution?: string;
    aspectRatios?: string[];
    defaultAspectRatio?: string;
    allowedSizes?: string[];
    /** 公共模型能力：用于客户端按参考图选择输出比例；上游尺寸转换仍由服务端负责。 */
    aspectRatioSizes?: Record<string, Record<string, string>>;
    requireSizeForAspectRatio?: boolean;
    convertExtraParametersToSize?: boolean;
    supportsAsyncSubmit?: boolean;
    /** 空表示不限；改图需要 edit_image，文生图需要 text_to_image */
    supportedTools?: string[];
    maxReferenceImages?: number;
    promptLengthLimit?: number;
    maxN?: number;
    outputFormats?: string[];
    supportsBackground?: boolean;
    qualities?: string[];
}
/** 闭区间；缺省表示不限 */
export interface MioraRange {
    min: number;
    max: number;
}
/** 视频模型规格（miora VideoModelConfig 子集），随 /capabilities 下发 */
export interface MioraVideoCaps {
    resolutions?: string[];
    defaultResolution?: string;
    secondsRange?: MioraRange;
    allowedSeconds?: number[];
    allowedSecondsByResolution?: Record<string, number[]>;
    defaultSeconds?: number;
    aspectRatios?: string[];
    defaultAspectRatio?: string;
    supportsAudioControl?: boolean;
    supportsImageUrl?: boolean;
    supportsLastImageUrl?: boolean;
    supportsReferenceImages?: boolean;
    supportsReferenceVideos?: boolean;
    supportsReferenceAudios?: boolean;
    referenceImagesRange?: MioraRange;
    referenceVideosRange?: MioraRange;
    referenceAudiosRange?: MioraRange;
    referenceVideoSingleDurationRange?: MioraRange;
    promptLengthLimit?: number;
}
export interface MioraModelView {
    model_id: string;
    label: string;
    description?: string;
    content_type: string;
    capability_keys: string[];
    capabilities?: Record<string, unknown>;
    default: boolean;
    busy?: {
        level?: string;
        in_flight?: number;
        estimated_wait_ms?: number;
    };
}
export interface MioraCapabilityView {
    key: string;
    title: string;
    content_type: string;
    requires_model: boolean;
    default_model?: string;
    models?: MioraModelView[];
    params_schema?: unknown;
}
export interface MioraArtifactView {
    media_id?: string;
    kind: string;
    url?: string;
    expires_at?: number;
    expired: boolean;
    mime_type?: string;
    width?: number;
    height?: number;
    bytes?: number;
}
export type MioraTaskStatus = 'pending' | 'running' | 'succeeded' | 'failed' | 'cancelled';
export interface MioraTaskView {
    task_id: string;
    version: number;
    capability: string;
    model?: string;
    status: MioraTaskStatus;
    stage?: string;
    progress?: number;
    artifacts?: MioraArtifactView[];
    error?: {
        code: string;
        message: string;
        retryable: boolean;
    };
    next_poll_after_ms?: number;
    trace_id?: string;
    billing?: {
        policy?: string;
        estimated_credit?: string;
        frozen_credit?: string;
        actual_credit?: string;
        frozen?: boolean;
    };
}
export interface MioraMediaRef {
    file_key?: string;
    artifact?: {
        task_id: string;
        index: number;
    };
}
/** miora-media 返回的业务错误：errorCode 为稳定错误码（INVALID_ARGUMENT / MODEL_NOT_AVAILABLE …） */
export declare class MioraMediaError extends Error {
    readonly errorCode: string;
    readonly retryable: boolean;
    readonly retryAfterSeconds?: number | undefined;
    readonly requestId?: string | undefined;
    readonly taskId?: string | undefined;
    constructor(message: string, errorCode: string, retryable?: boolean, retryAfterSeconds?: number | undefined, requestId?: string | undefined, taskId?: string | undefined);
}
export declare function isTerminalTaskStatus(status: MioraTaskStatus): boolean;
/**
 * 生图 / 生视频失败但没有创建任务（参数被拒、模型不可用、素材不合格、提交被服务端拒绝）时附在报错末尾。
 * 界面据此不把这次调用画成一张失败的生成卡（同一轮里改参数重试时不会出现两张卡）；agent 也能确认没有扣费。
 */
export declare const MEDIA_NOT_STARTED_NOTE = "Nothing was generated and no credits were used.";
/** 给「提交之前就失败」的错误补上 {@link MEDIA_NOT_STARTED_NOTE}；用户中断保持原样，界面按「已取消」展示 */
export declare function markNotStarted(error: unknown, signal?: AbortSignal): unknown;
/**
 * 服务端按「用户 + Idempotency-Key」永久去重，命中即返回原任务。部分模型供应商的 tool call id 只在一轮内唯一
 * （如 `call_0`），直接用会在后续会话里命中旧任务、拿回旧图，所以混入会话 id 后取摘要；同一次调用重试时 key 不变。
 */
export declare function mediaIdempotencyKey(prefix: string, sessionId: string | undefined, callId: string | undefined): string;
/**
 * 参考素材的并发上传上限：读取 / 转码在 JS 堆上进行，全并发会把多张大图的内存峰值叠在一起。
 */
export declare const MEDIA_UPLOAD_CONCURRENCY = 4;
/**
 * miora-media（WorkBuddy 原生多模态服务）客户端：能力目录、素材直传、任务提交 / 轮询 / 取消。
 * 参数校验与默认值由服务端 NormalizeImage / NormalizeVideo 负责，这里只做传输与错误映射。
 */
export declare class MioraMediaClient {
    protected readonly restOperations: RestOperations;
    protected readonly authenticationManager: AuthenticationManager;
    protected readonly productManager: ProductManager;
    protected readonly logger: Logger;
    protected readonly settingsManager: SettingsManager;
    protected readonly abTestService?: AbTestService;
    private capabilitiesCache?;
    /** GET /capabilities；失败不缓存 */
    capabilities(session?: Session): Promise<MioraCapabilityView[]>;
    capability(key: string, session?: Session): Promise<MioraCapabilityView | undefined>;
    /**
     * 上传素材：POST /uploads 拿直传地址（带 sha256，命中同内容素材时秒传），再 PUT 到 COS。
     * PUT 走裸 fetch：RestOperations 的拦截器会给所有请求补 Authorization，预签名地址带上它会验签失败，
     * 也不应把用户凭证发给存储域名。
     */
    upload(data: Buffer, mimeType: string, session?: Session, signal?: AbortSignal, requestId?: string): Promise<MioraMediaRef>;
    /** POST /tasks；Idempotency-Key 必填，同 key 同参数返回原任务 */
    submit(capability: string, model: string | undefined, params: Record<string, unknown>, idempotencyKey: string, session?: Session, signal?: AbortSignal, requestId?: string, metadata?: Record<string, unknown>): Promise<MioraTaskView>;
    /** POST /tasks/batch-get：查询即推进；单个 GET /tasks/{id} 只读不推进，不能用来轮询 */
    batchGet(taskIds: string[], session?: Session, signal?: AbortSignal, requestId?: string): Promise<MioraTaskView[]>;
    /** GET /tasks/{id}：单个任务详情（产物地址按读重签）；只读，不推进任务，轮询仍用 batchGet */
    getTask(taskId: string, session?: Session, signal?: AbortSignal, requestId?: string): Promise<MioraTaskView>;
    cancel(taskId: string, session?: Session, requestId?: string): Promise<MioraTaskView & {
        upstream_may_charge?: boolean;
    }>;
    /**
     * 按服务端给的 next_poll_after_ms 轮询到终态。中断时默认取消任务（取回已有任务时传 cancelOnAbort=false）；
     * 超过 timeoutMs 抛错并保留 task_id。
     */
    waitForTask(task: MioraTaskView, session?: Session, signal?: AbortSignal, timeoutMs?: number, requestId?: string, cancelOnAbort?: boolean): Promise<MioraTaskView>;
    /**
     * 下载产物。产物地址是 COS 预签名或上游直链，走带 SSRF 防护的 downloadMediaImage；
     * 与已配置的 miora-media 服务同源的地址（如本地起的 miora-media）属于受信配置，直接取。
     */
    downloadArtifact(url: string, maxBytes: number, signal?: AbortSignal): Promise<{
        buffer: Buffer;
        contentType?: string;
    }>;
    private endpoint;
    private authHeaders;
    /**
     * `X-Private-Data` 与模型请求同口径：会话已锁定隐私（聊天记录分享）→ 'true'；否则按「帮助优化模型」
     * 设置取值（开 → 'false'，关 → 'true'）。显式跳过内部头时不下发；miora 是平台服务，不存在自定义模型分支。
     */
    private privateDataHeader;
    private call;
}
