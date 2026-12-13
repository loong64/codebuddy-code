/**
 * agent 进程私有开关的唯一来源（零 import：server/flag.ts 直接消费，import 提升
 * 会让依赖模块先于它的 env 体执行，破坏「flag 先于一切内核求值」的入口契约）。
 *
 * 这些开关只对「本 agent 进程自己」有效，不得进入用户命令：
 * - 用户命令里的嵌套 `codebuddy`（自装版、npm 全局版）读到它们会换掉登录态判定、
 *   跳过企业策略、关掉 API key / 远程配置 / 插件 / 记忆 / 团队模式，还会被改成
 *   IDE 的轮次上限（#186222）。
 * - 擦除点见 ../execution-context/agent-private-env 的 scrubAgentPrivateEnvFromEnv。
 *
 * 三个来源：
 * ① SERVED_ENV_DEFAULTS：served（library runtime）形态加载时自己写的缺省值。
 * ② AGENT_LAUNCH_PRIVATE_ENV_KEYS：Host（harness / IDE / WorkBuddy）启动 agent
 *    这一跳注入的私有启动开关，以及 harness 投影的 CLIENT_INFO_* 身份。
 * ③ AGENT_PRODUCT_SWITCH_ENV_KEYS：agent 自己读、但只应由启动它的 Host 决定的产品开关。
 *
 * 名单里的键都是「给 agent 的」，不是「给用户命令的」；新增同类开关时加到对应分组，
 * 不要在调用点另开一份名单。
 *
 * 为什么是有限名单而不是「凡是 CODEBUDDY_ 前缀全擦」（2026-11-17 评估）：
 * - 同一个前缀下还住着用户命令必须拿到的契约键：沙箱 shim（CODEBUDDY_SANDBOX_BROKER_* /
 *   CODEBUDDY_NODE_BIN / CODEBUDDY_NODE_RUN_AS_NODE / CODEBUDDY_SAFE_DELETE_* /
 *   CODEBUDDY_ARTIFACTS）、追踪与钩子上下文（CODEBUDDY_SESSION_ID / CODEBUDDY_TOOL_CALL_ID /
 *   CODEBUDDY_CONVERSATION_* / CODEBUDDY_PROJECT_DIR）、进程回收（CODEBUDDY_IDE_SESSION）。
 *   按前缀全擦会把这些一并带走，沙箱命令直接坏掉（参见 #122172 的 SIGTRAP 一类）。
 * - 用户自己会用 env 配 CLI：CODEBUDDY_API_KEY / CODEBUDDY_AUTH_TOKEN / CODEBUDDY_MODEL /
 *   CODEBUDDY_BASE_URL / CODEBUDDY_ENV_FILE。前缀全擦等于让用户命令里的 codebuddy
 *   丢掉用户在终端里显式给的配置——把「跟用户终端一致」修成了另一种不一致。
 * - agent-cli 全仓读写约 500 个 CODEBUDDY_* 名字，其中大部分是产品开关；靠前缀猜语义
 *   无法区分「Host 注入给 agent」和「用户/宿主显式给子进程」。名单需要评审，前缀不需要。
 */
/** ① served 形态在装载期写入的缺省值（键 + 缺省值，空值也算已设置，宿主可覆写）。 */
export declare const SERVED_ENV_DEFAULTS: ReadonlyArray<readonly [string, string]>;
/**
 * ② Host 启动 agent 这一跳注入的私有开关。
 *
 * harness 的 buildAgentStartEnvironment / buildAgentHarnessClientIdentityEnv 与 IDE 的
 * buildHarnessProcessEnv 都靠「env 继承」把开关送到真正执行的那个 agent-cli；IDE 那一跳
 * 不能删，只有 agent-cli 启动用户命令这一跳该删。
 */
export declare const AGENT_LAUNCH_PRIVATE_ENV_KEYS: readonly string[];
/** CLIENT_INFO_* 整族都是宿主身份投影（平台/IDE 类型/插件名/UA 扩展），按前缀擦除。 */
export declare const CLIENT_INFO_ENV_PREFIX = "CLIENT_INFO_";
/** ③ agent 自己读、但只应由启动它的 Host 决定的产品开关（目前由 IDE 注入）。 */
export declare const AGENT_PRODUCT_SWITCH_ENV_KEYS: readonly string[];
