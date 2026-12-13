import { type Session, SessionManager } from '../../vendor/cbc-core/node/index.js';
import { ProductManager } from '../../workspace/product/lib/common/index.js';
import { Logger } from '../../workspace/telemetry/lib/common/index.js';
import { AcpBroadcastService } from '../acp/acp-protocol';
import { ContextWindowConfigService, SettingsManager } from '../settings';
import { CommandExecuteContext, CommandExecutor } from './command-protocol';
type TargetScope = 'model' | 'session' | 'global';
/**
 * `/context-window [300k | 600k | 960k | 1m | max | default | auto | status] [--session | --global]`
 *
 * View or configure the effective context window tier for multi-tier models,
 * strictly bounded by the remote model catalog's `contextWindow.supportedLengths`.
 */
export declare class ContextWindowCommandExecutor implements CommandExecutor {
    name: string;
    autoGenerateHistory: boolean;
    protected readonly logger: Logger;
    protected readonly sessionManager: SessionManager;
    protected readonly settingsManager: SettingsManager;
    protected readonly contextWindowConfigService?: ContextWindowConfigService;
    protected readonly productManager?: ProductManager;
    protected readonly acpBroadcastService?: AcpBroadcastService;
    execute(ctx: CommandExecuteContext): Promise<void>;
    static parseArgs(args: unknown[]): {
        valueArg: string;
        scope: TargetScope;
        unknownFlag?: string;
    };
    run(session: Session, args?: unknown[]): Promise<string>;
    private formatStatus;
    private pickSampleTokens;
    private formatSampleInput;
    private formatTierList;
    private resolveCurrentModel;
    private resolveDetails;
    private persistGlobalPreference;
    private persistModelPreference;
    private clearAllModelPreferences;
    private notifyConfigOptionsChanged;
    private appendHistory;
}
export {};
