/** 宿主写入、agent-cli 读取。Linux 上只有值为 `1` 时才启用 sandbox-cli。 */
export declare const ENABLE_LINUX_SANDBOX_CLI = "ENABLE_LINUX_SANDBOX_CLI";
/**
 * 读取 Linux sandbox-cli 开关。新名字有值时只用新名字，包括 `0` 和空字符串；
 * 新名字未设置时才回退到旧名字。调用方仍只把 `'1'` 当作开启。
 */
export declare function readLinuxSandboxCLIOptIn(env: {
    readonly [key: string]: string | undefined;
}): string | undefined;
