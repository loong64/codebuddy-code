/**
 * 系统服务注册 — 将 daemon 注册为操作系统级服务（登录自启）
 *
 * 跨平台策略（参照 wake-detector.ts）：单文件内 process.platform switch。
 * - macOS: ~/Library/LaunchAgents/ plist + launchctl
 * - Linux: ~/.config/systemd/user/ unit + systemctl --user
 * - Windows: Task Scheduler (schtasks)
 */
import { type ISystemService, type SystemServiceStatus } from './daemon-protocol.js';
export declare class SystemServiceImpl implements ISystemService {
    install(options?: {
        port?: number;
        permissionMode?: string;
    }): Promise<void>;
    uninstall(): Promise<void>;
    status(): Promise<SystemServiceStatus>;
    private statusForPlatform;
    /**
     * 入口 guard：argv[1] 不是本产品 CLI 入口时拒绝注册系统服务。
     *
     * 动机（实测事故）：单测/嵌入式宿主走到 install() 时，resolvePaths() 取到的是宿主自己的
     * 入口（vitest 的 forks.js、node_modules/.bin/mocha），照样被写进 LaunchAgent。launchd 的
     * RunAtLoad + KeepAlive(SuccessfulExit=false) 于是把它变成永久崩溃重启循环——开发机上
     * 累计 26.6 万次 MODULE_NOT_FOUND、200MB 的 daemon-launchd.err.log，且不会自愈。
     * 注册系统服务是"难以自我恢复"的系统边界，入口对不上就必须拒绝而不是先写再说。
     */
    private assertInstallableEntry;
    /** capability guard：systemDaemon=false 时拒绝注册/卸载系统服务。 */
    private assertSystemDaemonCapability;
    private getPlistPath;
    private installLaunchd;
    private uninstallLaunchd;
    private statusLaunchd;
    private isCurrentLaunchdRuntime;
    private matchesCurrentProgramArguments;
    generatePlist(options?: {
        port?: number;
        permissionMode?: string;
    }): string;
    private getSystemdUnitPath;
    private installSystemd;
    private uninstallSystemd;
    private statusSystemd;
    generateSystemdUnit(options?: {
        port?: number;
        permissionMode?: string;
    }): string;
    /**
     * systemd 按 shell 风格切分 ExecStart/Environment（引号包裹含空格的参数，`\\`/`\"` 转义），
     * 两者都展开 `%` specifier，ExecStart 还展开 `$` 变量。安装目录含空格（如
     * `/home/u/My Apps/codebuddy`）时不加引号会执行 `/home/u/My`；status 也必须按同一规则切回来，
     * 否则自己写的 unit 会被判为未安装，`daemon install` 反复 stop/重写已注册服务。
     */
    private formatSystemdCommand;
    private quoteSystemdArg;
    private parseSystemdCommand;
    private installTaskScheduler;
    private uninstallTaskScheduler;
    private statusTaskScheduler;
    /** 解析 node 和 cbc 的绝对路径 */
    resolvePaths(): {
        nodePath: string;
        cbcPath: string;
    };
    /**
     * 系统服务里"拉起 CLI"的命令前缀（不含子命令），统一走 `PathUtils.buildSelfLauncher`：
     * Bun SFE 下不带 `/$bunfs/root/<bin>` 虚拟路径（写进 ExecStart 会被当成位置参数 `[prompt]`，
     * issue #16131 / #82398），且取稳定入口而非带版本号的真实文件，避免服务被钉死在当前版本。
     */
    private resolveLauncher;
    /** 构建 daemon start 的参数列表 */
    private buildProgramArgs;
    private getLogDir;
    private escapeXml;
    /**
     * `schtasks /query /xml` 输出 UTF-16LE（通常带 BOM）。必须按原始字节解码：按 UTF-8 读入再
     * 剥 NUL 只对 ASCII 成立，`C:\\Users\\张三\\...` 这类路径会变乱码、永远比对不上。
     */
    private decodeSchtasksXml;
    private unescapeXml;
}
