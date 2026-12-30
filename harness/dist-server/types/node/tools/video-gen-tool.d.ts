import { Session } from '../../vendor/cbc-core/node/index.js';
import { Agent, FunctionCallItem, ToolArg, ToolNames } from '../../vendor/cbc-shared/node/index.js';
import { ProductManager } from '../../workspace/product/lib/common/index.js';
import { Logger } from '../../workspace/telemetry/lib/common/index.js';
import type { RunContext } from '@openai/agents';
import { z } from 'zod';
import { BaseTool } from './base-tool';
import { Tool, ToolResult, VideoService } from './tool-protocol';
/**
 * 输入类型（后端 type）不由模型填：有首 / 尾帧为 frames，有参考素材为 reference，都没有为 text；两类素材不能混用。
 * watermark 不暴露，走后端默认。duration / generate_audio 对应后端 seconds / audio。
 * model：不传时由服务按「用户偏好 > 服务端默认 > 首个接受这组素材的模型」直接选一个生成，不再把模型列表返回给 agent。
 * list_models：用户问有哪些模型时才传，本次只返回可用模型不生成；与生成解耦，生成前不需要先查。
 */
declare const VideoGenParameters: z.ZodObject<{
    prompt: z.ZodOptional<z.ZodString>;
    model: z.ZodOptional<z.ZodString>;
    task_id: z.ZodOptional<z.ZodString>;
    list_models: z.ZodOptional<z.ZodBoolean>;
    first_frame: z.ZodOptional<z.ZodString>;
    last_frame: z.ZodOptional<z.ZodString>;
    reference_images: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    reference_videos: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    reference_audios: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    duration: z.ZodOptional<z.ZodNumber>;
    resolution: z.ZodOptional<z.ZodString>;
    aspect_ratio: z.ZodOptional<z.ZodString>;
    generate_audio: z.ZodOptional<z.ZodBoolean>;
    name: z.ZodOptional<z.ZodString>;
    output_dir: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    name?: string | undefined;
    list_models?: boolean | undefined;
    task_id?: string | undefined;
    duration?: number | undefined;
    prompt?: string | undefined;
    model?: string | undefined;
    resolution?: string | undefined;
    aspect_ratio?: string | undefined;
    output_dir?: string | undefined;
    reference_images?: string[] | undefined;
    reference_videos?: string[] | undefined;
    reference_audios?: string[] | undefined;
    first_frame?: string | undefined;
    last_frame?: string | undefined;
    generate_audio?: boolean | undefined;
}, {
    name?: string | undefined;
    list_models?: boolean | undefined;
    task_id?: string | undefined;
    duration?: number | undefined;
    prompt?: string | undefined;
    model?: string | undefined;
    resolution?: string | undefined;
    aspect_ratio?: string | undefined;
    output_dir?: string | undefined;
    reference_images?: string[] | undefined;
    reference_videos?: string[] | undefined;
    reference_audios?: string[] | undefined;
    first_frame?: string | undefined;
    last_frame?: string | undefined;
    generate_audio?: boolean | undefined;
}>;
type VideoGenInput = z.infer<typeof VideoGenParameters>;
export declare class VideoGenTool extends BaseTool implements Tool {
    protected readonly videoService: VideoService;
    protected readonly productManager: ProductManager;
    protected readonly logger: Logger;
    name: ToolNames;
    description: string;
    parameters: z.ZodObject<{
        prompt: z.ZodOptional<z.ZodString>;
        model: z.ZodOptional<z.ZodString>;
        task_id: z.ZodOptional<z.ZodString>;
        list_models: z.ZodOptional<z.ZodBoolean>;
        first_frame: z.ZodOptional<z.ZodString>;
        last_frame: z.ZodOptional<z.ZodString>;
        reference_images: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        reference_videos: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        reference_audios: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        duration: z.ZodOptional<z.ZodNumber>;
        resolution: z.ZodOptional<z.ZodString>;
        aspect_ratio: z.ZodOptional<z.ZodString>;
        generate_audio: z.ZodOptional<z.ZodBoolean>;
        name: z.ZodOptional<z.ZodString>;
        output_dir: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        name?: string | undefined;
        list_models?: boolean | undefined;
        task_id?: string | undefined;
        duration?: number | undefined;
        prompt?: string | undefined;
        model?: string | undefined;
        resolution?: string | undefined;
        aspect_ratio?: string | undefined;
        output_dir?: string | undefined;
        reference_images?: string[] | undefined;
        reference_videos?: string[] | undefined;
        reference_audios?: string[] | undefined;
        first_frame?: string | undefined;
        last_frame?: string | undefined;
        generate_audio?: boolean | undefined;
    }, {
        name?: string | undefined;
        list_models?: boolean | undefined;
        task_id?: string | undefined;
        duration?: number | undefined;
        prompt?: string | undefined;
        model?: string | undefined;
        resolution?: string | undefined;
        aspect_ratio?: string | undefined;
        output_dir?: string | undefined;
        reference_images?: string[] | undefined;
        reference_videos?: string[] | undefined;
        reference_audios?: string[] | undefined;
        first_frame?: string | undefined;
        last_frame?: string | undefined;
        generate_audio?: boolean | undefined;
    }>;
    readonly recoversArrayInputs = true;
    readonly stripsUnknownInputs = true;
    /**
     * DeferExecuteTool 会按 schema 校验 duration 为整数，`"5s"` 在那里就被拒；先在这里换成数字。
     * 解析不出来的原样留给校验报错。改名前的旧字段直接报错，不让它被当成未知字段丢掉。
     */
    preprocessInputs(params: Record<string, unknown>): Record<string, unknown> | string;
    resolveNeedPermissionArgs(_runContext: RunContext<Session>, input: VideoGenInput): ToolArg[];
    isEnabled: (_args: {
        runContext: RunContext<Session>;
        agent: Agent;
    }) => Promise<boolean>;
    /** 数组常被写成 JSON 字符串、`{item:[...]}` 外壳或单个字符串；直调路径不经过 schema 校验，在这里统一还原 */
    private normalizeList;
    /** task_id 取回：不生成，只查询 / 下载该任务的产物；失败只告诉用户，不重试 */
    private retrieveTask;
    private isCancelledError;
    /**
     * 工具层自己的拒绝都发生在生成之前，默认补上 MEDIA_NOT_STARTED_NOTE（界面据此不画失败的生成卡）；
     * 服务层抛出的错误自己决定带不带，原样透传。
     */
    private failure;
    /** list_models：不生成，返回可用模型（type 与生成结果不同，渲染与产物登记不会把它当成出片） */
    private listAvailableModels;
    execute(input: VideoGenInput, context: RunContext<Session>, details?: {
        toolCall: FunctionCallItem;
    }): Promise<ToolResult>;
}
export {};
