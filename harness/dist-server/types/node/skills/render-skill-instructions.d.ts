import type { Session } from '../../vendor/cbc-core/node/index.js';
import type { Skill } from '../../workspace/product/lib/common/index.js';
import type { CustomCommandRenderer } from '../command';
/** Render an already registered skill using the current execution session. */
export declare function renderSkillInstructions(skill: Skill, args: string, session: Session | undefined, renderer: Pick<CustomCommandRenderer, 'processContent'>): Promise<string>;
