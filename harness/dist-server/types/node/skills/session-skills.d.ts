/**
 * 会话档技能 seam（形态 A）：`query({ fs })` 里 `~/.codebuddy/skills` 的技能
 * 随会话生效。激活期扫描（live-session-manager），读取点合并（tool-manager
 * 的清单面 + skill-tool 的执行面），同名以会话档优先（mcpServers 同判据）。
 * bin / ACP 从不绑定，合并是 no-op，行为不变。
 */
import type { Session } from '../../vendor/cbc-core/node/index.js';
import type { Skill } from '../../workspace/product/lib/common/index.js';
/** Separate ownership from SDK/plugin session skills; closing Web UI cannot remove those. */
export declare function setWebUiSessionSkills(session: Session, skills: Skill[] | undefined, owner?: object): void;
/** 激活期绑定 / 钝化清除（live-session-manager 专用）。 */
export declare function setSessionSkills(session: Session, skills: Skill[] | undefined): void;
/** 当前 run 的会话档技能（root scope 解析——子代理沿用主会话）。 */
export declare function resolveSessionSkills(): Skill[] | undefined;
/** 按值读取（session-agent-view 的激活期/派发期解析，不依赖 ALS）。 */
export declare function getSessionSkills(session: Session): Skill[] | undefined;
/**
 * 纯合并：同实体以会话档优先；非插件保留同名覆盖，插件独立实体先共存再限定名。
 * ALS 面（执行）与按值面（session-agent-view 清单）必须共用这一个函数，
 * 避免插件在限定名处理前被用户级同名副本删除（#138437）。
 */
export declare function mergeSkillLists(sessionSkills: Skill[] | undefined, processSkills: Skill[] | undefined): Skill[];
/**
 * 插件 Skill 原名（还原可能已加的 `<pluginName>:` 前缀），保证前缀化幂等 + 冲突消失后自愈（#138437）。
 */
export declare function pluginSkillOriginalName(skill: Skill): string;
/**
 * 冲突时给插件 Skill 加 `<pluginName>:` 限定名（#138437）。
 *
 * 规则：按「原名」统计全局实体（按 id 去重）；某条插件 Skill 的原名若被 >1 个实体共享，
 * 就给它加插件名前缀，否则保持原名以省 token。非插件 Skill 永不改名。
 * 两插件同名 → 各自都加；插件与非插件同名 → 只插件那条加。幂等（反复调用结果稳定），
 * 且冲突消失后自动去前缀还原原名。
 */
export declare function qualifyConflictingPluginSkills(skills: Skill[]): Skill[];
/**
 * 进程档技能之上叠加会话档（同名以会话档优先）。无绑定时原样返回进程档，
 * 消费点无需感知形态差异。
 */
export declare function mergeSessionSkills(processSkills: Skill[] | undefined, session?: Session): Skill[];
