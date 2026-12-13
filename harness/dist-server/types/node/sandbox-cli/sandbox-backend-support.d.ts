import { ENABLE_LINUX_SANDBOX_CLI } from '../../workspace/product/lib/common/index.js';
export { ENABLE_LINUX_SANDBOX_CLI };
/**
 * Linux 仅在有效开关为 `1` 且当前架构的 sandbox-cli 可执行文件存在时启用。
 * 新名字未设置时，旧名字同样生效。开关为 `1` 但二进制不在（例如 loong64）时
 * 平台不支持，Bash 不进入 sandbox-cli。
 */
export declare function isLinuxSandboxCLIEnabled(): boolean;
/**
 * 当前进程按启动 sandbox-cli 的同一套路径能找到可执行文件。
 *
 * 与进程管理器启动 sandbox-cli 时使用相同的 `resolveSandboxCliExecutable` 入参，
 * 覆盖 CLI 根目录 `vendor/sandbox`。
 * `SANDBOX_CLI_PATH` 已设置但文件不存在时视为没有二进制，不再去拉起。
 */
export declare function sandboxCliExecutablePresent(): boolean;
/** sandbox-cli 是否在当前 host 受支持。 */
export declare function isSandboxCLIPlatformSupported(): boolean;
