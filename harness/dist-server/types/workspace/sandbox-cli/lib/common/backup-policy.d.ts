export declare const FILE_BACKUP_DEFAULT_MAX_SIZE_MB = 3000;
export declare const FILE_BACKUP_MIN_SIZE_MB = 1000;
/**
 * 备份总大小上限的最大允许值（MB）。
 *
 * Rust 侧（sandbox-center）使用 u32 反序列化 `fileBackupMaxSizeMB`，
 * 超过 u32 上限（4294967295）会导致 serde 报错、整条 EnableModifyBackup
 * 失败，进而使当轮文件备份静默关闭。1_000_000 MB ≈ 1 TB，远超实际需求
 * 且安全落在 u32 范围内。
 */
export declare const FILE_BACKUP_MAX_SIZE_MB = 1000000;
/** 单文件备份阈值默认值（MB），与 Rust 侧 sandbox-center 缺省值一致。 */
export declare const FILE_BACKUP_DEFAULT_THRESHOLD_MB = 100;
/** 单文件备份阈值最小值（MB）。 */
export declare const FILE_BACKUP_MIN_THRESHOLD_MB = 1;
/**
 * 单文件备份阈值最大允许值（MB）。
 *
 * 与 FILE_BACKUP_MAX_SIZE_MB 一致，Rust 侧使用 u32 反序列化，
 * 超过 u32 上限会导致整条 EnableModifyBackup 失败。
 */
export declare const FILE_BACKUP_MAX_THRESHOLD_MB = 1000000;
export interface FileBackupConfig {
    /** 是否启用文件备份 */
    enabled?: boolean;
    /** 备份总大小上限（MB），有效范围 [1000, 1000000] */
    maxSizeMB?: number;
    /** 单文件备份阈值（MB），有效范围 [1, 1000000]，缺省 100 */
    modifyBackupThresholdMB?: number;
}
/** 解析并限制文件备份大小；非法值返回 undefined。 */
export declare function parseFileBackupMaxSizeMB(value: unknown): number | undefined;
/** 解析并限制文件备份大小；非法值回退到产品默认值。 */
export declare function normalizeFileBackupMaxSizeMB(value: unknown): number;
/** 解析单文件备份阈值；取整后低于最小值或非法值返回 undefined。 */
export declare function parseModifyBackupThresholdMB(value: unknown): number | undefined;
/** 解析单文件备份阈值；非法值回退到产品默认值。 */
export declare function normalizeModifyBackupThresholdMB(value: unknown): number;
/**
 * 逐字段解析文件备份配置，只返回合法字段。
 *
 * 供企业下发的备份配置叠加到本地配置上：某字段非法即视为未下发、保留本地值，
 * 取值范围与本地设置同一口径（总上限钳制到 [1000, 1000000]，阈值低于 1 视为非法）。
 */
export declare function parseFileBackupConfig(raw: unknown): FileBackupConfig;
export interface ModifyBackupExcludedPathOptions {
    excludedDirectories: readonly string[];
    excludedFiles: readonly string[];
    homeDir?: string;
    expandProductPath?: (pattern: string, purpose: 'compare' | 'inject') => string | undefined;
    platform?: NodeJS.Platform;
}
