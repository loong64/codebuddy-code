import { type HookInput } from '../../../../../node/hooks/hook-protocol.js';
import { HookEvent } from '../../../../../vendor/cbc-shared/node/index.js';
import { GoalService } from './goal-protocol.js';
export declare class GoalHookInputProcessor {
    readonly priority = 1;
    protected readonly goalService: GoalService;
    process(input: HookInput, event: HookEvent): Promise<void>;
}
