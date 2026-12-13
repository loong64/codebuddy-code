import { type Session } from '../../vendor/cbc-core/node/index.js';
import type { UserMessageItem } from '../../vendor/cbc-shared/node/index.js';
import { type PluginInvokeTelemetry } from '../../workspace/telemetry/lib/common/index.js';
import { startPluginInvocation } from './plugin-invoke-lifecycle';
interface PluginInvocation extends Pick<PluginInvokeTelemetry, 'type' | 'action' | 'skillName' | 'connectorId' | 'connectorName' | 'toolCallId'> {
    pluginName: string;
    marketplaceName: string;
    session?: Session;
    messageId?: string;
    submittedMessage?: UserMessageItem;
    triggerSource?: 'active' | 'hook';
}
/** Never initialize a marketplace, read a manifest or wait for telemetry on the execution path. */
export declare function beginPluginInvoke(input: PluginInvocation, invokeAt?: number): ReturnType<typeof startPluginInvocation>;
export {};
