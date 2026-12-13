/** Environment keys that may cross the host → sandbox-cli daemon boundary. */
export declare const SANDBOX_CLI_ENV_KEYS: readonly ['PATH', 'PATHEXT', 'HOME', 'USERPROFILE', 'HOMEDRIVE', 'HOMEPATH', 'LOCALAPPDATA', 'SYSTEMROOT', 'TEMP', 'TMP', 'TMPDIR', 'SANDBOX_CENTER_UID', 'SANDBOX_CENTER_IPC_ADDRESS', 'SANDBOX_IPC_TRACE', 'LSBOX_LOG_FILE', 'LSBOX_LOG_LEVEL', 'WB_LOG', 'WB_LOG_DIR', 'WB_LOG_MAX_FILE_MB', 'WB_LOG_MAX_TOTAL_MB', 'WB_LOG_RETENTION_DAYS', 'WB_STREAM_BACKPRESSURE_TIMEOUT_MS', 'WB_SANDBOX_BACKEND', 'WB_BACKUP_WORKERS', 'WB_SANDBOX_DIAG'];
/**
 * Project a host environment into the minimal environment accepted by the
 * sandbox-cli daemon. Windows environment names are case-insensitive, so the
 * returned object uses the canonical spelling for allowed keys.
 */
export declare function projectSandboxCliEnvironment(source: Readonly<Record<string, string | undefined>>, platform: NodeJS.Platform): NodeJS.ProcessEnv;
/** Build the sandbox-cli daemon environment from the current host boundary. */
export declare function buildSandboxCliSpawnEnvironment(source?: Readonly<Record<string, string | undefined>>, platform?: NodeJS.Platform): NodeJS.ProcessEnv;
/**
 * 宿主管理的 session daemon 环境：同样按 {@link SANDBOX_CLI_ENV_KEYS} 白名单投影，
 * 清空 Node hooks 并绑定当前 Center UID（#145728）。
 *
 * sandbox-cli 启动时会将进程环境变量表写入 `sandbox_<pid>_000.log`；
 * 若原样展开宿主 `process.env`，`WORKBUDDY_PAC_RPC_TOKEN` 及用户自定义密钥会
 * 明文落盘并在反馈打包时增加泄露风险。
 */
export declare function buildSandboxCliDaemonEnvironment(source: Readonly<Record<string, string | undefined>>, uid: string, platform?: NodeJS.Platform): NodeJS.ProcessEnv;
