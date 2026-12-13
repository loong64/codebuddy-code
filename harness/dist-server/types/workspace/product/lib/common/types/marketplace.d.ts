/**
 * 市场配置项
 */
export interface MarketplaceConfigItem {
    /** 源类型 */
    source: 'directory' | 'github' | 'git' | 'url' | 'zip';
    /** 本地目录市场的绝对路径 */
    path?: string;
    /** GitHub 仓库路径 (格式: owner/repo) */
    repo?: string;
    /** Git 仓库 URL 或 HTTP URL 或 ZIP URL */
    url?: string;
    /**
     * 市场元数据 URL（用于预显示）
     * 配置一个 COS URL，指向 marketplace.json 格式的 JSON 文件
     * 可在市场安装完成前预先显示插件列表
     */
    metaUrl?: string;
    /** 是否启用自动更新（可选，用于单个市场配置） */
    autoUpdate?: boolean;
    /**
     * 市场版本号 URL
     * 配置一个指向纯文本版本号文件的 URL，用于版本号驱动的缓存更新。
     * 配置后，内置市场更新时会先比较远端版本号与本地缓存的版本号，
     * 只有版本号变化时才执行 marketplace.update()，避免不必要的网络请求。
     * 未配置时使用 ZIP URL 版本或 ETag/Last-Modified 作为新鲜度依据。
     */
    versionUrl?: string;
}
/**
 * 市场配置
 * 以市场名称为 key 的对象结构
 */
export interface MarketplaceConfig {
    [marketplaceName: string]: MarketplaceConfigItem;
}
