import type { AgentInputItem } from '../../../vendor/cbc-shared/node/index.js';
export interface ManualCompactCommand {
    customInstructions?: string;
}
/** A routing hint only; command/Skill precedence is resolved by the host handler. */
export declare const isManualCompactCommandCandidate: (input: string | AgentInputItem[]) => boolean;
/** Read one command block; attachment/context blocks remain in the admitted message. */
export declare const extractManualCompactCommand: (input: string | AgentInputItem[]) => ManualCompactCommand | undefined;
