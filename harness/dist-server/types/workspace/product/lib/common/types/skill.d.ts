/**
 * Skill 定义接口，用于扩展 agent 的专业能力
 */
export interface Skill {
    /** skill 名称 */
    name: string;
    /**
     * 稳定去重标识（可选）。SmartMerge 按 `id || name` 折叠：填了 `id` 后同名但不同
     * 物理路径的 skill 可「共存」而非互相覆盖。派生规则：`${source}::${相对根目录路径}`。
     */
    id?: string;
    /** skill 描述，用于模型理解何时使用该 skill */
    description: string;
    /** skill 指令内容，包含具体的执行指导 */
    instructions: string;
    /** 文件夹路径 */
    baseDirectory: string;
    /**
     * 技能来源根目录（扫描根，绝对路径）。仅平铺来源（project/user/connector/
     * 会话注入）由扫描器写入，用于 `<available_skills>` 的 `skills under folder:`
     * 分组——一个来源一行，而不是按每个 SKILL.md 的父目录拆行（#153672）。
     * 插件来源不填，分组由 `pluginInfo` / `pluginRoot` 推导。
     */
    sourceDirectory?: string;
    /** 允许使用的工具列表，用于权限控制 */
    allowedTools?: string[];
    /** skill 来源 */
    source: 'project' | 'user' | string;
    /** bundled Skill 在产品资源中的稳定目录标识，不受插件缓存版本路径影响 */
    builtinResourceName?: string;
    /** skill 文件路径 */
    location: string;
    /** skill 颜色，用于 UI 显示 */
    color?: string;
    /** 禁用模型调用，设置后 skill 不会出现在 Skill 工具中，只能手动通过 /skill-name 触发 */
    disableModelInvocation?: boolean;
    /**
     * 上下文模式，设置为 'fork' 时在独立 subagent 中执行
     * - fork: skill 在独立的 subagent 上下文中运行，无法访问主对话历史
     */
    context?: 'fork';
    /**
     * 指定 subagent 类型，默认 general-purpose
     * 可选值: general-purpose, Explore, Plan, 或自定义 agent 名称
     */
    agent?: string;
    /**
     * 指定执行此 skill 时使用的模型 id / name / variant（如 'lite' / 'reasoning'）。
     * 匹配不到当前可用模型或命中 disabled 时，自动降级到主 agent 当前选中的模型。
     */
    model?: string;
    /**
     * 是否允许用户直接调用，设置为 false 时从 / 菜单中隐藏
     * 适用于背景知识类的 skill，用户不应该直接调用
     * 默认值: true
     */
    userInvocable?: boolean;
    /**
     * 插件根目录（extensionDir），仅插件来源 skill 有值。
     * 加载时已完成 ${CODEBUDDY_PLUGIN_ROOT}/${CLAUDE_PLUGIN_ROOT} 替换，此字段供运行时参考保留。
     */
    pluginRoot?: string;
    /**
     * 插件元信息。当 skill 来自插件时设置，用于埋点上报。
     * 非插件 skill 不应设置此字段。
     */
    pluginInfo?: {
        pluginName: string;
        marketplaceName: string;
    };
    /**
     * Skill 在远端 marketplace 的稳定标识，优先 meta.skillId，回退 meta.slug。
     * 由 parseSkillFile 从 _skillhub/_knot/_user/_marketplace_meta.json 读取，仅用于 skill_info 上报。
     */
    skillId?: string;
    /**
     * Skill 安装版本（来自 meta.version）。
     * 由 parseSkillFile 从同一份 meta JSON 读取，仅用于 skill_info 上报；本地手写 skill 无 meta 时留空。
     */
    skillVersion?: string;
    /**
     * 技能的显示名称，用作 name 匹配的备选。
     * 来自 SKILL.md frontmatter 的 display_name 字段。
     * 当技能市场「试一试」按钮使用 display_name 引用技能时，SkillTool 可通过此字段兜底匹配。
     */
    displayName?: string;
    /**
     * 标记该 skill 是否由模型通过 skill_manage 工具创建
     * 只有标记为 true 的 skill 才允许通过 skill_manage 进行修改和删除
     */
    agentCreated?: boolean;
    /**
     * Frontmatter hooks 配置（可选）
     * 来自 SKILL.md 的 frontmatter.hooks 字段，结构同 settings.json hooks 段。
     * 仅 `context: 'fork'` 的 skill 会被 cbc 接入 scope-scoped hook 注册器，
     * 注入路径（默认）忽略此字段。
     *
     * 用泛化类型避免 product 包依赖 agent-cli 的 HookSettings。
     */
    hooks?: Record<string, unknown>;
}
