import { type Session } from '../../vendor/cbc-core/node/index.js';
import type { BundledSkillAction } from './functional-hooks-protocol';
export type SkillInvocation = Pick<BundledSkillAction, 'name' | 'location' | 'args'> & {
    callId: string;
};
/** The Host can ask for one decision on the resolved operation, never a persistent permission. */
export declare function bundledSkillAction(session: Session, { name, location, args, callId }: SkillInvocation, signal: AbortSignal): BundledSkillAction;
