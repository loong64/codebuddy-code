import { Event } from '@celljs/core';
export declare const LocalStorage: unique symbol;
export interface LocalStorage {
    changeEvent: Event<LocalStorageChangeEvent>;
    /**
     * 设置存储项
     * @param key 键名
     * @param value 值
     */
    set<T>(key: string, value: T): Promise<void>;
    /**
     * 获取存储项
     * @param key 键名
     * @param defaultValue 默认值（当键不存在时返回）
     */
    get<T>(key: string, defaultValue?: T): Promise<T | undefined>;
    /**
     * 同步获取存储项（如果底层实现支持）
     * @param key 键名
     * @param defaultValue 默认值
     */
    getSync?<T>(key: string, defaultValue?: T): T | undefined;
    /**
     * 移除存储项
     * @param key 键名
     */
    remove(key: string): Promise<void>;
}
export interface LocalStorageChangeEvent {
    domain: string;
}
