export interface Command {
    name: string;
    description: string;
    /**
     * 提示词/提示词 id
     */
    prompt: string;
    /**
     * 指令展开
     */
    expand?: string;
    /** 虚拟指令（不在 UI 展示） */
    virtual?: boolean;
    /** 流式渲染 */
    stream?: boolean;
    /** 必须携带的变量 */
    requiredVariables: Array<string | {
        oneOf: Array<string>;
    }>;
    /** 允许的工具 */
    allowedTools?: string[];
    /** 参数提示 */
    argumentHint?: string;
    /** 模型 */
    model?: string;
    tags?: string[];
    /** 是否为简单指令，简单指令不会触发弹窗，只会追加 description*/
    simple?: boolean;
    scope?: string;
    /** 禁用自动 @ 且不追加 description*/
    disableAutoAt?: boolean;
    /** 禁用模型调用，设置后 command 不会出现在 Skill 工具中，只能手动通过 /command-name 触发 */
    disableModelInvocation?: boolean;
}
