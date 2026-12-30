import { Session } from '../../vendor/cbc-core/node/index.js';
import { Agent, FunctionCallItem, ToolArg, ToolNames } from '../../vendor/cbc-shared/node/index.js';
import { ProductManager } from '../../workspace/product/lib/common/index.js';
import { Logger } from '../../workspace/telemetry/lib/common/index.js';
import type { RunContext } from '@openai/agents';
import { z } from 'zod';
import { BaseTool } from './base-tool';
import { ImageGenerationService, Tool, ToolResult } from './tool-protocol';
export { TEXT_TO_IMAGE_MODEL_TAG } from './tool-protocol';
/**
 * 生成与编辑合一：传了 images 即编辑（图生图），不传即文生图。
 * model：不传时由服务按「用户偏好 > 服务端默认 > 首个可用」直接选一个生成，不再把模型列表返回给 agent 让它再调一次。
 * list_models：用户问有哪些模型时才传，本次只返回可用模型不生成；与生成解耦，生成前不需要先查。
 */
declare const ImageGenParameters: z.ZodObject<{
    prompt: z.ZodOptional<z.ZodString>;
    images: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    model: z.ZodOptional<z.ZodString>;
    task_id: z.ZodOptional<z.ZodString>;
    list_models: z.ZodOptional<z.ZodBoolean>;
    name: z.ZodOptional<z.ZodString>;
    background: z.ZodOptional<z.ZodEnum<["transparent"]>>;
    resolution: z.ZodOptional<z.ZodString>;
    aspect_ratio: z.ZodOptional<z.ZodString>;
    size: z.ZodOptional<z.ZodString>;
    output_dir: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    name?: string | undefined;
    list_models?: boolean | undefined;
    task_id?: string | undefined;
    size?: string | undefined;
    prompt?: string | undefined;
    model?: string | undefined;
    background?: "transparent" | undefined;
    images?: string[] | undefined;
    resolution?: string | undefined;
    aspect_ratio?: string | undefined;
    output_dir?: string | undefined;
}, {
    name?: string | undefined;
    list_models?: boolean | undefined;
    task_id?: string | undefined;
    size?: string | undefined;
    prompt?: string | undefined;
    model?: string | undefined;
    background?: "transparent" | undefined;
    images?: string[] | undefined;
    resolution?: string | undefined;
    aspect_ratio?: string | undefined;
    output_dir?: string | undefined;
}>;
type ImageGenInput = z.infer<typeof ImageGenParameters>;
export declare class ImageGenTool extends BaseTool implements Tool {
    protected readonly imageGeneration: ImageGenerationService;
    protected readonly productManager: ProductManager;
    protected readonly logger: Logger;
    name: ToolNames;
    description: string;
    parameters: z.ZodObject<{
        prompt: z.ZodOptional<z.ZodString>;
        images: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        model: z.ZodOptional<z.ZodString>;
        task_id: z.ZodOptional<z.ZodString>;
        list_models: z.ZodOptional<z.ZodBoolean>;
        name: z.ZodOptional<z.ZodString>;
        background: z.ZodOptional<z.ZodEnum<["transparent"]>>;
        resolution: z.ZodOptional<z.ZodString>;
        aspect_ratio: z.ZodOptional<z.ZodString>;
        size: z.ZodOptional<z.ZodString>;
        output_dir: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        name?: string | undefined;
        list_models?: boolean | undefined;
        task_id?: string | undefined;
        size?: string | undefined;
        prompt?: string | undefined;
        model?: string | undefined;
        background?: "transparent" | undefined;
        images?: string[] | undefined;
        resolution?: string | undefined;
        aspect_ratio?: string | undefined;
        output_dir?: string | undefined;
    }, {
        name?: string | undefined;
        list_models?: boolean | undefined;
        task_id?: string | undefined;
        size?: string | undefined;
        prompt?: string | undefined;
        model?: string | undefined;
        background?: "transparent" | undefined;
        images?: string[] | undefined;
        resolution?: string | undefined;
        aspect_ratio?: string | undefined;
        output_dir?: string | undefined;
    }>;
    readonly recoversArrayInputs = true;
    readonly stripsUnknownInputs = true;
    /** 携带参考图的旧字段：静默丢弃会把改图变成文生图，所以报错并指明新字段 */
    preprocessInputs(params: Record<string, unknown>): Record<string, unknown> | string;
    resolveNeedPermissionArgs(_runContext: RunContext<Session>, input: ImageGenInput): ToolArg[];
    isEnabled: (_args: {
        runContext: RunContext<Session>;
        agent: Agent;
    }) => Promise<boolean>;
    /**
     * generate 受 ImageGen 开关控制；edit 继承原 ImageEdit 工具的开关：ImageGen 或 ImageEdit 任一开启即可
     * （合并前 ImageGen 本就能用参考图改图），仅 CODEBUDDY_IMAGE_EDIT_ENABLED 显式关闭时禁用。
     * 可用模型来自 miora-media /capabilities，在执行时校验，这里只看开关。
     */
    private isModeAvailable;
    /**
     * 模型常把数组写成 JSON 字符串、`{item:[...]}` 外壳或单个字符串；直调路径不经过 schema 校验，在这里统一还原。
     * 还原不出字符串数组时返回 undefined。
     */
    private normalizeImages;
    /** list_models：不生成，返回可用模型（type 与生图结果不同，渲染与产物登记不会把它当成出图） */
    private listAvailableModels;
    /** task_id 取回：不生成，只查询 / 下载该任务的产物；失败只告诉用户，不重试 */
    private retrieveTask;
    private isCancelledError;
    /**
     * 工具层自己的拒绝都发生在生成之前，默认补上 MEDIA_NOT_STARTED_NOTE（界面据此不画失败的生成卡）；
     * 服务层抛出的错误自己决定带不带，原样透传。
     */
    private failure;
    execute(input: ImageGenInput, context: RunContext<Session>, details?: {
        toolCall: FunctionCallItem;
    }): Promise<ToolResult>;
}
