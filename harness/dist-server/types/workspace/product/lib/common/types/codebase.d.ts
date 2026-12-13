export interface CodebaseConfiguration {
    /**
     * 服务端 endpoint
     * 用于握手、构建索引等操作
     * */
    endpoint?: string;
    /**
     * 上传文件最大并发数
     *
     * @default 10
     */
    maxUploadConcurrency?: number;
    /**
     * 自动构建索引时支持的最大文件数量
     */
    maxAutoIndexableFiles?: number;
    /**
     * 手动构建索引时支持的最大文件数量
     */
    maxManualIndexableFiles?: number;
    /**
     *
     * 更新间隔，默认十分钟
     * @default 10 * 60
     * @单位 秒
     */
    syncInterval?: number;
    /**
     *
     * 索引超时时间
     * @default 20 * 60
     * @单位 秒
     */
    timeout?: number;
    /**
     * COS bucket id， 上传到 COS 需要
     */
    COSBucket?: string;
}
