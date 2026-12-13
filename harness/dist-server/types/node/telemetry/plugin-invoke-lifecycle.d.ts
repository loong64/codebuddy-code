import { type EventPayloadMapping, Events, type PluginInvokeResultTelemetry, type PluginInvokeTelemetry } from '../../workspace/telemetry/lib/common/index.js';
export type InvocationIdentity = Pick<PluginInvokeTelemetry, 'messageId' | 'requestId'>;
type Finish = (status: PluginInvokeResultTelemetry['status'], error?: unknown, endedAt?: number) => void;
type Send = <K extends Events.PluginInvoke | Events.PluginInvokeResult>(code: K, payload: EventPayloadMapping[K]) => void | Promise<void>;
/** The closure is one execution attempt, independent of frame count or correlation-key collisions. */
export declare function startPluginInvocation(send: Send, dimensions: Omit<PluginInvokeTelemetry, 'invokeAt' | keyof InvocationIdentity>, runtimeId: string, identity: InvocationIdentity | Promise<InvocationIdentity>, invokeAt?: number): Finish;
export {};
