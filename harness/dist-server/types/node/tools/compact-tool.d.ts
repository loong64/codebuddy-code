import { AgentManager, Session } from '../../vendor/cbc-core/node/index.js';
import { Agent, ToolNames } from '../../vendor/cbc-shared/node/index.js';
import { ProductManager } from '../../workspace/product/lib/common/index.js';
import type { RunContext } from '@openai/agents';
import { z } from 'zod';
import { SettingsManager } from '../settings/settings-protocol';
import { BaseTool } from './base-tool';
import { Tool, ToolResult } from './tool-protocol';
declare const CompactParameters: z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>;
/** Registers a request; RunnerFactory adjudicates it after the whole tool batch is durable. */
export declare class CompactTool extends BaseTool implements Tool {
    protected readonly productManager: ProductManager;
    protected readonly agentManager: AgentManager;
    protected readonly settingsManager: SettingsManager;
    name: ToolNames;
    parameters: z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>;
    constructor();
    needsApproval: boolean;
    isEnabled: ({ runContext, agent }: {
        runContext: RunContext<Session>;
        agent?: Agent;
    }) => Promise<boolean>;
    execute(_input: z.infer<typeof CompactParameters>, context?: RunContext<Session>, details?: {
        toolCall: any;
    }): ToolResult;
}
export {};
