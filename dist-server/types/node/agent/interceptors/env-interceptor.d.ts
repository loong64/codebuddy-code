import { Logger } from '@celljs/core';
import { AgentRunInterceptor, AgentRunInterceptorPriority, AgentRunRequest } from '../../../vendor/cbc-core/node/index.js';
import { SettingsManager } from '../../settings';
export declare class EnvAgentRunInterceptor implements AgentRunInterceptor {
    priority: AgentRunInterceptorPriority;
    protected readonly settingsManager: SettingsManager;
    protected readonly logger: Logger;
    intercept(_request: AgentRunRequest): Promise<void>;
    private writeToProcessEnv;
    private logAliasConflictsOnce;
}
