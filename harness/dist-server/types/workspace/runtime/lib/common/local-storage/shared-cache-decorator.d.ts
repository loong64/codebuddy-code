interface ShareCacheOptions {
    domain: string;
    identifierGenerator?: (...args: any[]) => Promise<string> | string;
    expireIn?: number;
    onCacheUpdate?: () => void;
    forceUpdate?: boolean | ((...args: any[]) => Promise<boolean> | boolean);
}
interface ShareCacheEvictOptions {
    domain: string;
    identifierGenerator?: (...args: any[]) => Promise<string> | string;
}
/**
 * 附加本地缓存的方法装饰器
 * @param options 缓存获取配置
 * @returns 结果/缓存结果
 */
export declare function ShareCacheable<T>(options: ShareCacheOptions): any;
/**
 * 删除本地缓存的方法装饰器
 * @param options 缓存获取配置
 * @returns 结果/缓存结果
 */
export declare function ShareCacheEvict(options: ShareCacheEvictOptions): any;
export {};
