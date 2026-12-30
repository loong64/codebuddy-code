import { AuthenticationManager } from '../../workspace/authentication/lib/common/index.js';
import { Session } from '../../vendor/cbc-core/node/index.js';
import { ToolArg, ToolNames } from '../../vendor/cbc-shared/node/index.js';
import { AbTestService, ClientInfoProvider, ProductManager } from '../../workspace/product/lib/common/index.js';
import { Logger } from '../../workspace/telemetry/lib/common/index.js';
import type { RunContext } from '@openai/agents';
import { z } from 'zod';
import { BaseTool } from './base-tool';
import { type LocalFileFailureCode, type SpaceUploadFailure } from './space-upload';
import { Tool, ToolCallArgumentRenderer, ToolResult } from './tool-protocol';
/**
 * 把本地单个文件上传为资料库节点（首位接口为 SpaceEngine 公开 View API）。
 *
 * - 读的是**用户本机**的文件，因此文件访问受 workspace / 信任目录 / `--add-dir` 约束，
 *   且软链逃逸在发出任何网络请求之前就会被拒绝（见 `space-upload/local-file-source.ts`）。
 * - 上传后节点保持私有：本工具不设置公开权限，也不生成分享链接（那是 Artifact 的语义）。
 * - 开关：`EnableArtifactToLibrary` 优先（产物进资料库规则点名本工具），关闭时回落
 *   `ProductFeature.LibraryUpload` 灰度；endpoint 与登录态在 `isEnabled` 里一并校验。
 */
declare const LibraryUploadParameters: z.ZodObject<{
    path: z.ZodString;
    file_name: z.ZodOptional<z.ZodString>;
    parent_id: z.ZodOptional<z.ZodString>;
    destination: z.ZodOptional<z.ZodEnum<["my_library"]>>;
    file_id: z.ZodOptional<z.ZodString>;
    node_id: z.ZodOptional<z.ZodString>;
    version: z.ZodOptional<z.ZodString>;
    csv_usage: z.ZodOptional<z.ZodEnum<["file", "table"]>>;
    password: z.ZodOptional<z.ZodString>;
    task_id: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    path: string;
    version?: string | undefined;
    task_id?: string | undefined;
    file_id?: string | undefined;
    password?: string | undefined;
    destination?: "my_library" | undefined;
    file_name?: string | undefined;
    parent_id?: string | undefined;
    node_id?: string | undefined;
    csv_usage?: "file" | "table" | undefined;
}, {
    path: string;
    version?: string | undefined;
    task_id?: string | undefined;
    file_id?: string | undefined;
    password?: string | undefined;
    destination?: "my_library" | undefined;
    file_name?: string | undefined;
    parent_id?: string | undefined;
    node_id?: string | undefined;
    csv_usage?: "file" | "table" | undefined;
}>;
/** 工具契约错误码（对外稳定，见资料库上传方案 §3.3）。 */
type LibraryUploadErrorCode = LocalFileFailureCode | 'UNAUTHENTICATED' | 'ENDPOINT_UNAVAILABLE' | 'UNSUPPORTED_FILE_TYPE' | 'FILE_TOO_LARGE' | 'CAPACITY_EXCEEDED' | 'CONTENT_BLOCKED' | 'PERMISSION_DENIED' | 'UPLOAD_FAILED' | 'IMPORT_FAILED' | 'IMPORT_STATUS_UNKNOWN' | 'MISSING_PARENT_ID' | 'PASSWORD_REQUIRED' | 'WRONG_PASSWORD' | 'TIMEOUT';
/** 把 `space-upload` 的失败映射成工具契约错误码与用户文案（导出以便表驱动测试）。 */
export declare function mapUploadFailure(failure: SpaceUploadFailure): {
    code: LibraryUploadErrorCode;
    retryable: boolean;
    message: string;
};
export declare class LibraryUploadTool extends BaseTool implements Tool {
    protected readonly authManager: AuthenticationManager;
    protected readonly productManager: ProductManager;
    protected readonly abTestService?: AbTestService;
    protected readonly clientInfoProvider?: ClientInfoProvider;
    protected readonly logger: Logger;
    name: ToolNames;
    /**
     * 类内字段取**旧文案**（`LEGACY_DESCRIPTION`），不是新文案。
     *
     * 原因有两条，都跟「开关关闭必须与改动前逐字一致」直接相关：
     * 1. 产品配置缺失 / 未渲染时，模型看到的描述必须是旧文案，不能兜底成新文案；
     * 2. `ToolManager` 用 `tool.description !== originalTool.description` 判断是否要写
     *    ToolSearch 的目录摘要。若类内字段是新文案，关态下裁决后的 `tool.description`
     *    是旧文案、两者不等，就会把新文案写进摘要，形成一条绕过开关的泄漏。
     *
     * 开关开启态由 `resolveDescription()` 返回产品配置文案（= 新文案）。
     */
    description: string;
    /**
     * 一句话短摘要，仅用于 ToolSearch 延迟工具目录的清单展示（开关关闭 → `Defer` 时才展示）。
     * 不随 `EnableArtifactToLibrary` 两态变化（对齐 present_files 的固定 summary 语义）。
     * 仅表述「用户显式要求上传」这一条触发路径；不含 `<artifact_delivery_policy>` 字样，
     * 因为该策略块仅在开关开启态注入，而 summary 仅在关态（Defer）展示，引用会导致上下文不符（#215725）。
     */
    summary: string;
    static readonly DESCRIPTION_BY_ARTIFACT_TO_LIBRARY: string;
    /**
     * `EnableArtifactToLibrary` 关闭时的原文：回到 #160913 引入前 + #202804 的 csv_usage。
     *
     * 关闭态语义：回退 #160913「产物进资料库」引入的提示词（多文件、三级兜底链、
     * artifact_save_instruction 触发条件），但保留 #169191（file_id/node_id 覆盖上传）、
     * #202804（csv_usage）、#199820（parent_id 空间语义）。
     * 取自 release/5.13.0 的 #160913 合入前 `tool-library-upload-description.tpl`，
     * 连换行与 `Usage:` 列表结构一起保留：只对齐文字、不对齐分段结构同样算漂移。
     */
    static readonly LEGACY_DESCRIPTION: string;
    /**
     * 产品配置覆盖描述后的裁决：`EnableArtifactToLibrary` 开启用配置文案（= 新文案），
     * 关闭则逐字回到 `LEGACY_DESCRIPTION`。判据与 daemon `isArtifactToLibraryEnabled()` 同一份
     * 产品配置，同步读取（`ToolManager` 组装工具时调用，不能 await）。
     */
    resolveDescription(configuredDescription: string): string;
    /** 与 daemon `isArtifactToLibraryEnabled()` 同一判据：同步读当前产品配置。 */
    protected isArtifactToLibraryOn(): boolean;
    parameters: z.ZodObject<{
        path: z.ZodString;
        file_name: z.ZodOptional<z.ZodString>;
        parent_id: z.ZodOptional<z.ZodString>;
        destination: z.ZodOptional<z.ZodEnum<["my_library"]>>;
        file_id: z.ZodOptional<z.ZodString>;
        node_id: z.ZodOptional<z.ZodString>;
        version: z.ZodOptional<z.ZodString>;
        csv_usage: z.ZodOptional<z.ZodEnum<["file", "table"]>>;
        password: z.ZodOptional<z.ZodString>;
        task_id: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        path: string;
        version?: string | undefined;
        task_id?: string | undefined;
        file_id?: string | undefined;
        password?: string | undefined;
        destination?: "my_library" | undefined;
        file_name?: string | undefined;
        parent_id?: string | undefined;
        node_id?: string | undefined;
        csv_usage?: "file" | "table" | undefined;
    }, {
        path: string;
        version?: string | undefined;
        task_id?: string | undefined;
        file_id?: string | undefined;
        password?: string | undefined;
        destination?: "my_library" | undefined;
        file_name?: string | undefined;
        parent_id?: string | undefined;
        node_id?: string | undefined;
        csv_usage?: "file" | "table" | undefined;
    }>;
    argumentRenderer: ToolCallArgumentRenderer;
    isEnabled: () => Promise<boolean>;
    resolveNeedPermissionArgs(_runContext: RunContext, input: z.infer<typeof LibraryUploadParameters>, _callId?: string): ToolArg[];
    execute(input: z.infer<typeof LibraryUploadParameters>, _context: RunContext<Session>): Promise<ToolResult>;
    /**
     * 读取资料库「默认上传落点」并返回**自定义落点**的父节点 ID。
     *
     * - `source=custom` 且 ID 非空 → 返回该 ID（此时上传必须带 `parent_id`）；
     * - `personal_root` / `fallback` / 读取失败 / 未登录 / 开关关闭 → `undefined`，不干预上传。
     *
     * 任何异常都按「未知」处理并放行：这是对漏参的兜底，不能因为一次探测失败把合法上传
     * （例如明确要落「我的资料」根）一并挡掉。开关只在 `EnableArtifactToLibrary` 开启时生效，
     * 保证关闭态与改动前逐字一致。
     */
    private resolveCustomLandingId;
    /** 本地账号 + 设备作用域，与桌面其他上传入口共用同一种 dedupKey。 */
    private resolveLocalDedupScope;
    private resolveDedupDeviceId;
}
export {};
