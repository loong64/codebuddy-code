import { type PromptSkillSelection } from '../../workspace/agent-client-protocol/lib/common/index.js';
import { type Session, SessionHookManager } from '../../vendor/cbc-core/node/index.js';
import { type Agent, type AgentInputItem } from '../../vendor/cbc-shared/node/index.js';
import { ProductManager, type Skill } from '../../workspace/product/lib/common/index.js';
import { SettingsManager } from '../settings/settings-protocol';
export declare function canCallSkill(session: Session, agent?: Agent): boolean;
export declare function hasSkillSelections(items: AgentInputItem[]): boolean;
export declare function selectedSkill(skills: Skill[], ref: PromptSkillSelection): Skill | undefined;
export declare function legacyComputerUseSkill(skills: Skill[], name: string): Skill | undefined;
/** Resolve explicit selections once per turn. Only the Skill tool loads their instructions. */
export declare class SelectedSkillInput {
    protected readonly product: ProductManager;
    protected readonly settings: SettingsManager;
    protected readonly hooks: SessionHookManager;
    prepare(session: Session, agent: Agent | undefined, item: AgentInputItem, { modelCopy, slashLocation }?: {
        modelCopy?: AgentInputItem;
        slashLocation?: string;
    }): Promise<string | undefined>;
}
export declare function projectSelectedSkills(item: AgentInputItem): AgentInputItem;
