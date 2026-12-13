import { SessionManager } from '../../vendor/cbc-core/node/index.js';
import { Logger } from '../../workspace/telemetry/lib/common/index.js';
import { AcpBroadcastService } from '../acp/acp-protocol';
import { NavigationManager } from '../navigation';
import { ContextWindowConfigService } from '../settings';
import { CommandExecuteContext, CommandExecutor } from './command-protocol';
export declare class ConfigCommandExecutor implements CommandExecutor {
    name: string;
    message: string;
    autoGenerateHistory: boolean;
    protected readonly sessionManager: SessionManager;
    protected readonly navigationManager: NavigationManager;
    protected readonly logger: Logger;
    protected readonly acpBroadcastService?: AcpBroadcastService;
    protected readonly contextWindowConfigService?: ContextWindowConfigService;
    execute(ctx: CommandExecuteContext): Promise<void>;
    private handleList;
    private handleGet;
    private handleSet;
    private outputResult;
}
