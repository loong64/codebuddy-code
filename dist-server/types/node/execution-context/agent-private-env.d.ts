/**
 * agent 进程私有开关只对本进程有效，不得进入用户命令（#186222）。
 *
 * 三个来源（见 ./agent-private-env-keys）：served 形态的缺省值、Host 启动 agent 这一跳
 * 注入的私有启动开关与 CLIENT_INFO_* 身份、Host 注入给 agent 的产品开关。它们落在
 * 本进程 env 上以后会被 Bash / PowerShell / 沙箱 shell 原样继承给子进程，用户命令里的
 * 嵌套 `codebuddy` 于是认不出登录态（CODEBUDDY_CREDENTIALS_IN_MEMORY）、跳过企业策略
 * （CODEBUDDY_DISABLE_ENTERPRISE_POLICY），轮次上限、记忆、cron 也跟宿主对齐而不是跟
 * 用户终端对齐。
 *
 * 与 scrubHostIdentityFromEnv 的分工：那边擦「宿主是谁」（数据目录、daemon 身份），
 * 这边擦「本进程是受管 agent」。名单由 agent-cli 维护单一来源；以下这些必须保留：
 * 沙箱 shim 契约（CODEBUDDY_SANDBOX_BROKER_* / CODEBUDDY_NODE_BIN /
 * CODEBUDDY_NODE_RUN_AS_NODE / CODEBUDDY_SAFE_DELETE_*）、追踪上下文
 * （CODEBUDDY_SESSION_ID / CODEBUDDY_TOOL_CALL_ID / CODEBUDDY_CONVERSATION_* /
 * CODEBUDDY_PROJECT_DIR）、进程回收（CODEBUDDY_IDE_SESSION），以及用户自己给 CLI 的
 * 配置（CODEBUDDY_API_KEY / CODEBUDDY_MODEL 等）。
 */
export declare const AGENT_PRIVATE_ENV_KEYS: readonly string[];
export declare function scrubAgentPrivateEnvFromEnv(env: NodeJS.ProcessEnv | Record<string, string | undefined>, platform?: NodeJS.Platform): void;
