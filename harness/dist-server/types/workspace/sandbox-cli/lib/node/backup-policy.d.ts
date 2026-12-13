import type { ModifyBackupExcludedPathOptions } from '../common/backup-policy.js';
export type { ModifyBackupExcludedPathOptions } from '../common/backup-policy.js';
export declare function isModifyBackupExcludedFile(rulePath: string, options: ModifyBackupExcludedPathOptions): boolean;
export declare function isModifyBackupExcludedPath(rulePath: string, options: ModifyBackupExcludedPathOptions): boolean;
/**
 * P6 排除名单统一注入:导出给 ts 侧随 enable 下发到 center 的并集名单。
 *
 * 名单构成 = genie 本地名单 ∪ tsbx 强制名单(5.5 血统):
 * - genie 名单的目录和文件展开为绝对路径(`~/` → homeDir,目录按平台过滤)——center
 *   侧不做 `~` 展开,注入时应传已展开形态
 * - tsbx 增量:%windir%\Temp(genie 名单没有);$Recycle.Bin 由 center 敏感区/
 *   tsbx 本地永留项覆盖,不重复注入
 * - 运行时兜底:os.tmpdir() 实际值(P1 修复引入)
 *
 * ts 是排除名单的唯一运行时控制方(业务口径随产品策略演进);center 单一
 * 权威执行点,罩住工具层+钩子层两条链路;tsbx 只留 $Recycle.Bin 执行层
 * 固有条(见修复方案 P6,docs/modify-backup-boundary-fix-plan.md §2.6)。
 */
export declare function getExcludedBackupRootsForInjection(options: ModifyBackupExcludedPathOptions): string[];
export interface GradleBuildOutputScanOptions {
    /** 相对工作区根的最大目录深度（根为 0）。 */
    maxDepth?: number;
    /** 最多读取的目录数，防止大仓库或误把 home 当工作区时扫描过久。 */
    maxDirectories?: number;
    /**
     * 墙钟上限（毫秒）。目录数上限只管"读多少"，不管"每个目录读多久"——
     * 慢盘 / 网络盘 / 安全软件实时扫描下 500 个目录可以读几分钟（#204524
     * 实测 87s），必须再有一道时间闸。到点返回已找到的结果，不阻塞调用方。
     */
    deadlineMs?: number;
    /** 扫描时跳过的目录段（依赖目录、虚拟环境等），由调用方按自身排除名单注入。 */
    skipDirSegments?: readonly string[];
    /** 注入时钟便于测试；缺省用 Date.now。 */
    now?: () => number;
}
/**
 * 从排除名单里提取 `**\/<段>/**` 形态的字面目录段，供扫描时跳过。
 */
export declare function extractModifyBackupDirSegments(patterns: readonly string[]): string[];
/**
 * 找出工作区里 Gradle 模块的 `build/` 输出目录（issue #140414）。
 *
 * 名单不能整体排除 `**\/build/**`：用户可能把源码放在 tools/build、docs/build 下，
 * 排除后就回滚不了。这里只取「同级有 build.gradle(.kts) / settings.gradle(.kts)」
 * 的目录下的 build/（Gradle 默认 buildDir），作为绝对路径下发给 center。Gradle 的 clean 任务会整个删掉这个
 * 目录，里面都是可重新生成的产物；一次 assembleDebug 会往里写上千个 .class/.dex，
 * 不排除的话每个文件都会触发一次 modify_backup。
 *
 * 扫描有深度和目录数上限；跳过隐藏目录、符号链接和名单里已排除的目录段
 * （node_modules 等）。读目录失败按跳过处理，不影响备份开启。
 */
export declare function findGradleBuildOutputRoots(workspaceRoot: string, options?: GradleBuildOutputScanOptions): Promise<string[]>;
