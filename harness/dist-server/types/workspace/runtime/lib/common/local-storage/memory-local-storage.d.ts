import { LocalStorage, LocalStorageChangeEvent } from './local-storage-protocol.js';
export declare class MemoryLocalStorage implements LocalStorage {
    private storage;
    private emitter;
    changeEvent: import("@celljs/core").Event<LocalStorageChangeEvent>;
    set<T>(key: string, value: T): Promise<void>;
    get<T>(key: string, defaultValue?: T): Promise<T | undefined>;
    remove(key: string): Promise<void>;
}
