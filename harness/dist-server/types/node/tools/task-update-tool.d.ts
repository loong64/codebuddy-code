import { Session } from '../../vendor/cbc-core/node/index.js';
import { RunContext, ToolNames } from '../../vendor/cbc-shared/node/index.js';
import { Logger } from '../../workspace/telemetry/lib/common/index.js';
import { z } from 'zod';
import { BaseTool } from './base-tool';
import { TaskStorageService } from './task-storage-service';
import { Tool, ToolCallArgumentRenderer, ToolResult } from './tool-protocol';
declare const TaskUpdateParameters: z.ZodObject<{
    taskId: z.ZodString;
    subject: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    activeForm: z.ZodOptional<z.ZodString>;
    status: z.ZodOptional<z.ZodEnum<["pending", "in_progress", "completed", "deleted"]>>;
    addBlocks: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    addBlockedBy: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    owner: z.ZodOptional<z.ZodString>;
    metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
}, "strip", z.ZodTypeAny, {
    taskId: string;
    description?: string | undefined;
    status?: "pending" | "in_progress" | "completed" | "deleted" | undefined;
    owner?: string | undefined;
    subject?: string | undefined;
    metadata?: Record<string, unknown> | undefined;
    activeForm?: string | undefined;
    addBlocks?: string[] | undefined;
    addBlockedBy?: string[] | undefined;
}, {
    taskId: string;
    description?: string | undefined;
    status?: "pending" | "in_progress" | "completed" | "deleted" | undefined;
    owner?: string | undefined;
    subject?: string | undefined;
    metadata?: Record<string, unknown> | undefined;
    activeForm?: string | undefined;
    addBlocks?: string[] | undefined;
    addBlockedBy?: string[] | undefined;
}>;
export declare class TaskUpdateTool extends BaseTool implements Tool {
    protected readonly taskStorageService: TaskStorageService;
    protected readonly logger: Logger;
    name: ToolNames;
    parameters: z.ZodObject<{
        taskId: z.ZodString;
        subject: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        activeForm: z.ZodOptional<z.ZodString>;
        status: z.ZodOptional<z.ZodEnum<["pending", "in_progress", "completed", "deleted"]>>;
        addBlocks: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        addBlockedBy: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        owner: z.ZodOptional<z.ZodString>;
        metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    }, "strip", z.ZodTypeAny, {
        taskId: string;
        description?: string | undefined;
        status?: "pending" | "in_progress" | "completed" | "deleted" | undefined;
        owner?: string | undefined;
        subject?: string | undefined;
        metadata?: Record<string, unknown> | undefined;
        activeForm?: string | undefined;
        addBlocks?: string[] | undefined;
        addBlockedBy?: string[] | undefined;
    }, {
        taskId: string;
        description?: string | undefined;
        status?: "pending" | "in_progress" | "completed" | "deleted" | undefined;
        owner?: string | undefined;
        subject?: string | undefined;
        metadata?: Record<string, unknown> | undefined;
        activeForm?: string | undefined;
        addBlocks?: string[] | undefined;
        addBlockedBy?: string[] | undefined;
    }>;
    argumentRenderer: ToolCallArgumentRenderer;
    needsApproval: boolean;
    execute(input: z.infer<typeof TaskUpdateParameters>, context?: RunContext<Session>): Promise<ToolResult>;
    /**
     * 仅当调用方是非主助手的子代理（团队成员或普通 subagent）时返回其认领身份名；
     * 单人会话与 team-lead 返回 undefined（保持单人/主助手改派行为不变）。
     */
    private resolveSubagentClaimantName;
    private buildCompletionGuidance;
}
export {};
