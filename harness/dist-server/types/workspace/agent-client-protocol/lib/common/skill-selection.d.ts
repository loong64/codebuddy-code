import type { PromptRequest } from '@agentclientprotocol/sdk' with { 'resolution-mode': 'import' };
/** Structured skill reference on a native user content item, independent of its visible badge. */
export declare const ACP_SKILL_SELECTIONS = "codebuddy.ai/skillSelections";
export interface PromptSkillSelection {
    name: string;
    path?: string;
    id?: string;
}
export declare function readSkillSelections(value: unknown): PromptSkillSelection[];
export declare function skillSelectionFromBlock(block: {
    type?: string;
    uri?: unknown;
    name?: unknown;
    _meta?: unknown;
}): PromptSkillSelection | undefined;
/** Keep selected skills in message metadata while preserving the user's visible content. */
export declare function projectPromptSkillSelections(request: PromptRequest): PromptRequest;
