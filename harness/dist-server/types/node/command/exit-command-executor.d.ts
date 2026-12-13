import { CheckpointService } from '../../workspace/cbc-checkpoint/lib/node/index.js';
import { SessionHookManager } from '../../vendor/cbc-core/node/index.js';
import { type IWorktreeChangeDetector, type IWorktreeSessionManager } from '../../workspace/cbc-worktree/lib/node/index.js';
import { type CommandExecuteContext, CommandExecutor } from './command-protocol';
export declare class ExitCommandExecutor implements CommandExecutor {
    name: string;
    message: string;
    autoGenerateHistory: boolean;
    protected readonly checkpointService: CheckpointService;
    protected readonly sessionHookManager: SessionHookManager;
    protected readonly worktreeSessionManager?: IWorktreeSessionManager;
    protected readonly worktreeChangeDetector?: IWorktreeChangeDetector;
    execute(ctx: CommandExecuteContext): Promise<void>;
}
