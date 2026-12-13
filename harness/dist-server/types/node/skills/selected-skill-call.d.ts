import type { Session } from '../../vendor/cbc-core/node/index.js';
import type { UserMessageItem } from '../../vendor/cbc-shared/node/index.js';
import type { Skill } from '../../workspace/product/lib/common/index.js';
export declare const SELECTED_CALLS = "selectedSkillCalls";
export interface SelectedSkillCall {
    skill: string;
    /** Older persisted references can omit the registry description. */
    description?: string;
    path?: string;
    args?: string;
}
export declare function selectedCall(skill: Skill, args?: string): SelectedSkillCall;
export declare function recordSlashSkillCall(item: UserMessageItem, skill: Skill, args: string): void;
export declare function selectedCallsThisTurn(session?: Session): SelectedSkillCall[];
/** A caller may echo just the name. Keep it bound to the user's selected copy. */
export declare function requestedSkillPath(calls: SelectedSkillCall[], name: string, path?: string): {
    path?: string;
    error?: string;
};
