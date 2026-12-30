import { Logger } from '@celljs/core';
import { SettingsManager } from '../settings';
import { DirectoryTrustService } from './permission-protocol';
export interface DirectoryTrustRules {
    readonly trustAll: boolean;
    readonly trustedDirectories: readonly string[];
}
type TrustSettingsReader = Pick<SettingsManager, 'get'>;
/**
 * 读取受信任目录列表（仅采信 USER 全局档与 CLI `--settings` 显式传入，忽略 PROJECT / PROJECT_LOCAL），
 * 防止未受信任仓库通过项目内 `.codebuddy/settings.json` 自授信任。
 */
export declare function readTrustedDirectories(settingsManager: TrustSettingsReader): Promise<string[]>;
/**
 * 统一的目录信任规则读取口径（供运行时 DirectoryTrustServiceImpl 与 Harness 管理面共享）：
 * 仅采信 USER 全局档与 CLI `--settings` 显式传入，忽略 PROJECT / PROJECT_LOCAL，
 * 防止未受信任仓库通过项目内 `.codebuddy/settings.json` 自授信任。
 */
export declare function readDirectoryTrustRules(settingsManager: TrustSettingsReader): Promise<DirectoryTrustRules>;
/**
 * 无状态目录信任判定（与 DirectoryTrustServiceImpl 共享同一匹配规则），
 * 供未启动 CellJS 容器的嵌入式管理面复用。
 */
export declare function isDirectoryTrustedByRules(dirPath: string, trustAll: boolean, trustedDirectories: readonly string[]): boolean;
export declare class DirectoryTrustServiceImpl implements DirectoryTrustService {
    protected readonly logger: Logger;
    protected readonly settingsManager: SettingsManager;
    private trustedDirectories;
    private trustAll;
    private initializedDeferred;
    private trustDirDeferred;
    private pendingSave;
    isTrustDirectoryPromise: Promise<void>;
    initialized: Promise<void>;
    isTrustDirectory: boolean;
    protected init(): void;
    /**
     * 检查目录是否为危险目录
     */
    isDangerousDirectory(dirPath: string): boolean;
    private normalizePath;
    private matchTrustPattern;
    /**
     * 只读查询目录信任，不改变当前会话的授权状态。
     */
    isTrustedDirectory(dirPath: string): Promise<boolean>;
    /** 检查并推进当前会话的授权状态。 */
    needsAuthorization(dirPath: string): boolean;
    /**
     * 信任目录
     * @param dirPath 要信任的目录路径
     * @param permanent 是否永久保存（危险目录建议为 false）
     * @param recursive 是否递归信任子目录（为 true 时会添加 /** 后缀）
     */
    trustDirectory(dirPath: string, permanent?: boolean, recursive?: boolean): void;
    /**
     * 加载已信任的目录
     */
    private doInit;
    flush(): Promise<boolean>;
    /**
     * 保存已信任的目录
     *
     * 用 update 而不是 set：配置文件损坏时 set 静默跳过写入、不抛错，
     * 只有 update 的 applied 能如实反映"是否落盘"。
     *
     * 只把本进程新信任的条目并进 USER 档磁盘上的当前值：内存里的列表是
     * USER 与 CLI `--settings` 的合并视图，整份回写会把 CLI 临时下发的条目
     * 提升成全局信任；且锁内基于最新磁盘值合并，不会覆盖其它进程刚写入的条目。
     */
    private saveTrustedDirectories;
}
export {};
