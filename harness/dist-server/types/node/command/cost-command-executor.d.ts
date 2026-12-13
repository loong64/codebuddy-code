import { SessionManager } from '../../vendor/cbc-core/node/index.js';
import { ProductManager } from '../../workspace/product/lib/common/index.js';
import { CostService } from '../telemetry/cost-protocol';
import { SessionCostService } from '../telemetry/session-cost-service';
import { CommandExecuteContext, CommandExecutor } from './command-protocol';
export declare class CostCommandExecutor implements CommandExecutor {
    name: string;
    message: string;
    autoGenerateHistory: boolean;
    protected readonly sessionManager: SessionManager;
    protected readonly costService: CostService;
    protected readonly sessionCostService?: SessionCostService;
    protected readonly productManager: ProductManager;
    execute(ctx: CommandExecuteContext): Promise<void>;
}
