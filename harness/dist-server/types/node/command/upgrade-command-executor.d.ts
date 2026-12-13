import { Logger } from '@celljs/core';
import { ProductManager } from '../../workspace/product/lib/common/index.js';
import { ExternalUriOpener } from '../../workspace/runtime/lib/common/index.js';
import { CommandExecuteContext, CommandExecutor } from './command-protocol';
export declare class UpgradeCommandExecutor implements CommandExecutor {
    name: string;
    message: string;
    autoGenerateHistory: boolean;
    protected readonly productManager: ProductManager;
    protected readonly externalUriOpener: ExternalUriOpener;
    protected readonly logger: Logger;
    execute(ctx: CommandExecuteContext): Promise<void>;
}
