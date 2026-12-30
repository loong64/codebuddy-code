import { SettingsScope } from '../settings/settings-protocol';
export interface AgentsSkillRoots {
    project?: string;
    user?: string;
}
/**
 * 可选上下文：供未初始化 CellJS 容器的 Harness 管理面注入作用域与信任判定，
 * 缺省时回落到独立 CLI 的 ContainerUtil 服务。
 */
export interface AgentsSkillRootsContext {
    readonly getSettingScopes?: () => Promise<readonly SettingsScope[]>;
    readonly isTrustedDirectory?: (dirPath: string) => Promise<boolean>;
    readonly onError?: (error: unknown) => void;
}
type DotAgentsSkillsListener = (enabled: boolean) => void;
export declare function isDotAgentsSkillsEnabled(): boolean;
/** Update the process-wide .agents/skills discovery toggle. Returns true when the value changed. */
export declare function setDotAgentsSkillsEnabled(enabled: boolean): boolean;
/** Install the initial Harness policy before startup and restore the default (true) on release. */
export declare function bindDotAgentsSkillsEnabled(enabled: boolean): () => void;
export declare function onDotAgentsSkillsEnabledChange(listener: DotAgentsSkillsListener): () => void;
export declare function agentsSkillRoots(cwd?: string, context?: AgentsSkillRootsContext): Promise<AgentsSkillRoots>;
export {};
