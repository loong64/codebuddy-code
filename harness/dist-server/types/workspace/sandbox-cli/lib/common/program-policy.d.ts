/**
 * 系统级工具安全策略。
 *
 * - `'disabled'`（默认）：检测到系统工具命令时直接拒绝。
 * - `'always_confirm'`：弹窗确认后在 native 环境执行。
 * - `'auto_execute'`：走正常沙箱流程（沙箱需对系统工具路径做兼容）。
 */
export type SystemToolPolicy = 'disabled' | 'always_confirm' | 'auto_execute';
export declare const DEFAULT_SYSTEM_TOOL_POLICY: SystemToolPolicy;
export declare const SYSTEM_TOOL_POLICIES: ReadonlySet<SystemToolPolicy>;
export declare function isSystemToolPolicy(value: unknown): value is SystemToolPolicy;
/**
 * 安全中心「允许程序常驻」三态策略（命令安全页）。
 *
 * - `'deny'`：不允许常驻，对话结束后结束对话中启动过的程序。
 * - `'allow'`：允许程序常驻。
 * - `'until_sandbox_exit'`（默认）：允许常驻直至沙箱退出。
 *
 * 持久化于 `settings.sandbox.residentProgramPolicy`；缺失/非法一律回退 `'until_sandbox_exit'`。
 */
export type ResidentProgramPolicy = 'deny' | 'allow' | 'until_sandbox_exit';
export declare const DEFAULT_RESIDENT_PROGRAM_POLICY: ResidentProgramPolicy;
export declare const RESIDENT_PROGRAM_POLICIES: ReadonlySet<ResidentProgramPolicy>;
export declare function isResidentProgramPolicy(value: unknown): value is ResidentProgramPolicy;
/** Windows 上从旧「系统级工具」策略迁移到程序黑名单的默认程序。 */
export declare const DEFAULT_WINDOWS_PROGRAM_BLACKLIST: readonly ['wsl.exe', 'wslconfig.exe', 'wmic.exe', 'sc.exe', 'reg.exe', 'schtasks.exe'];
/**
 * 预定义的系统级工具集合。
 *
 * 仅包含 WSL 相关命令——它们可以绕过沙箱限制，直接操作宿主系统资源。
 * 后续按需扩展。
 */
export declare const SYSTEM_LEVEL_TOOLS: ReadonlySet<string>;
export type ProgramBlacklistPlatform = NodeJS.Platform | 'unix';
/** Normalize one program name accepted by the security-center blacklist. */
export declare function normalizeProgramName(program: string, platform: ProgramBlacklistPlatform): string | null;
/** Normalize a persisted or incoming program blacklist and reject invalid entries. */
export declare function normalizeProgramBlacklist(value: unknown, platform: NodeJS.Platform): string[];
/**
 * 规范化企业下发的程序黑名单。
 *
 * 下发名单不按平台拆分（如同一份名单同时含 `wsl.exe` 与 `rm`），故按宿主平台逐项规范化；
 * 非法项逐条剔除而不是整单报错——黑名单只做禁止，剔掉一条只少拦这一个程序，
 * 整单作废则会把企业要拦的程序全部放开。
 *
 * 剔除必须可观测：被剔的原始条目经 `rejected` 返回，由调用方打日志，
 * 否则管理员以为配上了、端上实际没拦，排查无从下手。
 */
export declare function normalizeManagedProgramBlacklist(programs: readonly string[], platform: NodeJS.Platform): {
    programs: string[];
    rejected: string[];
};
export interface ProgramBlacklistDelta {
    added?: string[];
    removed?: string[];
}
/** Normalize program entries inside a live sandbox rule delta. */
export declare function normalizeProgramBlacklistDelta<T extends {
    program?: ProgramBlacklistDelta;
}>(delta: T | undefined, platform: NodeJS.Platform): T | undefined;
/**
 * Windows 未显式保存程序黑名单时使用默认值；显式空数组表示用户主动清空。
 * 旧 systemToolPolicy 参数仅为调用兼容，不再影响名单。
 */
export declare function resolveProgramBlacklistForPlatform(configuredPrograms: readonly string[] | undefined, _legacyPolicy: SystemToolPolicy | undefined, platform?: NodeJS.Platform): string[] | undefined;
export declare function normalizePrograms(programs: string[]): string[];
