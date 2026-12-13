/**
 * Dynamic Workflow 总开关判定 helper。
 *
 * 单一职责:把"判断 workflow 是否被全局禁用"集中到一个地方,供 WorkflowTool /
 * UltracodeKeywordInterceptor / EffortCommandExecutor 等多处复用,避免每个调用方
 * 都自己拼 env+settings 的或语义。
 *
 * 禁用语义(任一为真即禁用,与 Claude Code 同名能力对齐):
 *   1. 环境变量 `CODEBUDDY_DISABLE_WORKFLOWS=1`(进程启动时由用户/运维设定)
 *   2. settings.json 字段 `disableWorkflows: true`(用户/项目级,可热改)
 *
 * 设计取舍:
 *   - env 用同步读(进程启动后不会变),settings 用异步读(SettingsManager 是 async)。
 *     调用方都在 async 上下文里(intercept/execute/isEnabled 都是 async),不必拆同步分支。
 *   - SettingsManager 取不到时(headless 等场景未注册)只看 env,不报错。
 */
/**
 * 判断 Dynamic Workflow 是否被禁用。返回 true 表示应当短路相关能力。
 *
 * 调用代价:env 读是 O(1) 字段访问,settings 读会触发一次 fs.read(SettingsManager
 * 内部带 cache,稳态下也是常数级)。每轮 turn 调几次完全可接受。
 */
export declare function isWorkflowDisabled(): Promise<boolean>;
/**
 * 同步版本:仅看环境变量,settings 一律忽略。
 *
 * 用在不能 await 的路径(目前没有,但未来如果 BaseTool.isEnabled 之外有同步钩子需要
 * 短路,可走此函数)。在 async 路径里**不要用**这个,会丢掉 settings 一层判定。
 */
export declare function isWorkflowDisabledByEnv(): boolean;
