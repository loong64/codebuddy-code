/**
 * 构造当前平台对应的「同级平台核心包」名。
 *
 * 格式：`@tencent-ai/sandbox-cli-<platform>-<arch>`，
 * 如 `@tencent-ai/sandbox-cli-darwin-arm64`、`@tencent-ai/sandbox-cli-win32-x64`。
 *
 * sandbox 二进制不再随 `@genie/sandbox-cli` 本包，而是作为独立的按平台 npm 包，
 * 经 `optionalDependencies` 安装到同级 `node_modules`。故 resolver 解析的是
 * 这个同级平台包，而非本包内的 `platforms/` 子目录。
 *
 * 注意：sandbox-cli **不发** universal binary，统一按 process.arch 分拆平台包。
 * 在 macOS Rosetta 下 Node 的 process.arch 会是 'x64'（即便宿主机是 arm64），
 * 此时会落到 darwin-x64 包，对应的 sandbox-cli 二进制也是 x64 slice。这与
 * 宿主 Electron app 的架构期望一致（如果 Electron 是 arm64 native，Node 会是
 * arm64 → process.arch === 'arm64'），不需要额外的 native arch 探测。
 *
 * 如果未来引入 universal Electron 但 sandbox-cli 仍走单 arch，需要在这里
 * 增加 native arch 兜底（通过 `sysctl.proc_translated` 或 `uname -m`）。
 */
export declare function sandboxPackageName(platform: string, arch: string): string;
/**
 * 当前平台对应的 sandbox-cli 可执行文件名。仅 Windows 带 `.exe` 后缀。
 */
export declare function sandboxExeName(platform: string): string;
export type SandboxCliExecutableResolutionSource = 'environment' | 'bun-versioned' | 'bun-flat' | 'root-versioned' | 'root-scanned' | 'root-flat' | 'fallback';
export interface SandboxCliExecutableResolution {
    path?: string;
    tried: string[];
    source?: SandboxCliExecutableResolutionSource;
    configuredVersion?: string;
}
export interface SandboxCliExecutableResolutionOptions {
    /** Bun SFE 下 getRootPathSync() 不可用于访问真实磁盘路径。 */
    isBunCompiled?: boolean;
    /** Bun SFE 的真实宿主可执行文件路径，默认使用 process.execPath。 */
    execPath?: string;
    /** 非 Bun 形态下宿主包根目录，通常来自 Agent CLI 的 PathUtils。 */
    rootPath?: string;
    /** 安装平台依赖的宿主模块目录，与资源根目录独立。 */
    resolveFrom?: string;
}
/**
 * 获取当前平台对应的平台包 bin 目录绝对路径。
 *
 * @param resolveFrom 安装平台包的宿主模块目录；省略时保持原解析位置。
 * @returns bin 目录路径，若平台包未安装或目录不存在则返回 undefined
 */
export declare function getSandboxCliBinDir(resolveFrom?: string): string | undefined;
/**
 * 获取当前平台对应的 sandbox-cli 可执行文件路径。
 *
 * 查找优先级：
 * 1. 环境变量 SANDBOX_CLI_PATH（开发调试用）
 * 2. Desktop 正式包 cli/vendor/sandbox/<version>/
 * 3. Bun SFE 可执行文件同级 vendor/sandbox/<version>/
 * 4. 从同级平台包 bin/ 目录 resolve
 *
 * @param resolveFrom 只指定平台包 fallback 的宿主模块目录，不改变 env/vendor 优先级。
 * @returns 可执行文件绝对路径，若平台包不存在则返回 undefined
 */
export declare function getSandboxCliPath(resolveFrom?: string): string | undefined;
/**
 * 获取当前平台对应的 sandbox-cli 期望路径，**不验证存在性**。
 *
 * 用于错误信息上报：调用方需要列出"我探测过哪些路径"，
 * 即便 fs.existsSync 失败也得能拿到这个字符串。
 *
 * 优先级与 {@link getSandboxCliPath} 一致：env > 平台包 bin。
 * 解析包根失败时返回 undefined（这种情况平台包本身没装）。
 * @param resolveFrom 与实际 binary 解析使用同一个宿主模块目录。
 */
export declare function getExpectedSandboxCliPath(resolveFrom?: string): string | undefined;
/**
 * 解析 sandbox-cli 可执行文件，覆盖 Agent CLI 的 dev、正式包和 Bun SFE 形态。
 *
 * 这里只负责路径解析和探测记录；启动失败状态、日志和进程生命周期由调用方维护。
 * `rootPath` 与 `execPath` 显式注入，避免通用包依赖 Agent CLI 的 PathUtils。
 */
export declare function resolveSandboxCliExecutable(options?: SandboxCliExecutableResolutionOptions): SandboxCliExecutableResolution;
export interface SandboxCliVersionGcResult {
    currentVersion?: string;
    versionCount: number;
    removedVersions: string[];
    failures: Array<{
        version: string;
        message: string;
    }>;
    skippedReason?: 'sandbox-dir-not-found' | 'current-version-unknown' | 'not-enough-versions';
    error?: string;
}
export interface SandboxCliVersionGcOptions {
    rootPath: string;
    isBunCompiled?: boolean;
    execPath?: string;
    resolvedExePath?: string;
}
/**
 * 清理 vendor/sandbox 下的旧 sandbox-cli 版本目录，保留当前正在使用的版本。
 * 文件锁定或目录删除失败会记录到结果中，由调用方决定如何记录日志。
 */
export declare function gcSandboxCliVersions(options: SandboxCliVersionGcOptions): SandboxCliVersionGcResult;
/**
 * 获取 tsbx_rules.json 默认配置文件路径。
 *
 * 规则文件与已选中的 sandbox-cli 同目录；宿主 vendor、显式覆盖和独立平台包
 * 使用同一资源来源，不再为规则文件单独解析另一份平台包。
 */
export declare function getTsbxRulesPath(resolveFrom?: string): string | undefined;
/**
 * 当前平台对应的 sandbox-center 可执行文件名。仅 Windows 带 `.exe` 后缀。
 */
export declare function sandboxCenterExeName(platform: string): string;
/**
 * 当前平台对应的 betterleaks 可执行文件名（敏感信息检测引擎通路 B，Go 子进程）。仅 Windows 带 `.exe` 后缀。
 */
export declare function betterleaksExeName(platform: string): string;
/**
 * 获取当前平台对应的 sandbox-center 可执行文件路径。
 *
 * 查找优先级（覆盖 dev / packaged / 调试全形态）：
 * 1. 环境变量 `SANDBOX_CENTER_PATH`（开发调试用，命中即返回不校验存在性）；
 * 2. `SANDBOX_CLI_PATH` 同目录的 sandbox-center（宿主只注入 sandbox-cli 路径时，center 随之同目录）；
 * 3. desktop 正式包 `cli/vendor/sandbox/<version>/sandbox-center[.exe]`（copy-cli.js 版本隔离布局，兼容平铺回落）；
 * 4. Bun SFE 可执行文件同级 `vendor/sandbox/<version>/sandbox-center[.exe]`（goreleaser 归档布局，兼容平铺回落）；
 * 5. 同级平台包 `bin/sandbox-center[.exe]`（`@tencent-ai/sandbox-cli-<os>-<arch>`，dev fallback）。
 *
 * 三个拉起方（workbuddy-desktop 主进程 / daemon sensitive-protection-management /
 * agent-cli 检测链）统一走这里，避免各自复制「平台包解析 + 路径拼接」。
 *
 * @returns 可执行文件绝对路径；均未命中返回 undefined（静默降级）。
 */
export declare function getSandboxCenterPath(): string | undefined;
/**
 * 获取当前平台对应的 betterleaks 可执行文件路径（敏感信息检测引擎通路 B，Go 子进程）。
 *
 * 缺失时 center 走 UnavailableBackend 降级（通路 A 仍工作），故缺失返回 undefined，调用方省略注入。
 * 优先级：env `SANDBOX_BETTERLEAKS_PATH` → 与 sandbox-center 同目录（{@link getSandboxCenterPath}
 * 的全优先级链）；center 解析不到即 undefined（三件套同目录契约，不独立混版解析）。
 *
 * @returns 可执行文件绝对路径；缺失返回 undefined。
 */
export declare function getBetterleaksPath(): string | undefined;
