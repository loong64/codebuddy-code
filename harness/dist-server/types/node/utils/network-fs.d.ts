export interface MountEntry {
    device: string;
    mountpoint: string;
    fstype: string;
}
/** 判断单个 fstype 是否属于慢速网络文件系统。 */
export declare function isSlowNetworkFsFstype(fstype: string): boolean;
/** 解析 /proc/mounts（或 /proc/self/mounts）内容。 */
export declare function parseMountTable(content: string): MountEntry[];
/** 找到包含 absPath 的最深挂载点。 */
export declare function findMountEntry(absPath: string, mounts: readonly MountEntry[]): MountEntry | undefined;
/**
 * 纯判定：给定 statfs magic、已解析的真实路径与挂载表，判断是否慢速网络盘。
 *
 * - NFS/SMB/Ceph 的 magic 可以直接定性，不必查挂载表；
 * - 已知本地盘的 magic 直接否定（statfs 针对该路径，比分表更权威）；
 * - 其余未知 magic（FUSE / 9p / lustre 等）一律以挂载表为准：FUSE 要用子类型
 *   才能区分 WFS（`fuse.ultra_fuse*`），不能因为「不是已知慢盘 magic」就提前否定。
 */
export declare function classifySlowNetworkFs(realPath: string, mounts: readonly MountEntry[], statfsType?: number): boolean;
/**
 * 判断目标路径是否位于慢速网络文件系统上。
 * 检测失败一律返回 false（不改变本地盘的行为）。
 */
export declare function isSlowNetworkFs(targetPath: string): Promise<boolean>;
/** 清除缓存（用于测试）。 */
export declare function clearNetworkFsCache(): void;
