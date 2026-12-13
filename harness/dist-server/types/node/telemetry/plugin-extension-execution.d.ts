import type { HookInput, Session } from '../../vendor/cbc-core/node/index.js';
import type { UserMessageItem } from '../../vendor/cbc-shared/node/index.js';
import type { Command, Skill } from '../../workspace/product/lib/common/index.js';
type PluginOwner = NonNullable<Skill['pluginInfo']>;
export interface PluginExecutionContext {
    session?: Session;
    submittedMessage?: UserMessageItem;
    toolCallId?: string;
    triggerSource?: 'active' | 'hook';
}
export interface SubmittedPluginContext {
    session: Session;
    submittedMessage: UserMessageItem;
    triggerSource: 'active';
}
export declare function submittedPluginContext(session: Session, item: UserMessageItem): SubmittedPluginContext;
export declare function pluginOwnerFromId(id?: string): PluginOwner | undefined;
export declare function beginPluginCommand(command: Command, getContext: () => PluginExecutionContext): {
    rejected: (error: unknown) => void;
    resolved(result?: {
        error?: string;
    }): void;
} | undefined;
export declare function beginPluginSkill(skill: Pick<Skill, 'pluginInfo' | 'name'>, getContext: () => PluginExecutionContext): {
    rejected: (error: unknown) => void;
    resolved(result?: {
        error?: string;
    }): void;
} | undefined;
export declare function beginPluginHook(pluginId: string | undefined, input: HookInput, callId?: string): ((status: import("../../workspace/telemetry/lib/common/index.js").PluginInvokeResultTelemetry["status"], error?: unknown, endedAt?: number) => void) | undefined;
export {};
