import { Logger } from '@celljs/core';
import { AgentInputItem, RunContext, ToolNames } from '../../vendor/cbc-shared/node/index.js';
import { PromptManager } from '../../workspace/prompts/lib/common/index.js';
import { Workspace } from '../../workspace/runtime/lib/common/index.js';
import { EventService } from '../../workspace/telemetry/lib/common/index.js';
import { z } from 'zod';
import { ShellService } from '../shell';
import { BaseTool } from './base-tool';
import { PlanStorageService } from './plan-storage-service';
import { Tool, ToolCallArgumentRenderer, ToolResult } from './tool-protocol';
declare const EnterPlanModeParameters: z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>;
export declare class EnterPlanModeTool extends BaseTool implements Tool {
    protected readonly workspace: Workspace;
    protected readonly shellService: ShellService;
    protected readonly promptManager: PromptManager;
    protected readonly planStorageService: PlanStorageService;
    protected readonly eventService: EventService;
    protected readonly logger: Logger;
    name: ToolNames;
    description: string;
    parameters: z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>;
    argumentRenderer: ToolCallArgumentRenderer;
    needsApproval: boolean;
    execute(input: z.infer<typeof EnterPlanModeParameters>, context?: RunContext): Promise<ToolResult>;
    private reportPlanAction;
    resolveRejectedResult(rawItem: AgentInputItem): Promise<AgentInputItem[]>;
}
export {};
