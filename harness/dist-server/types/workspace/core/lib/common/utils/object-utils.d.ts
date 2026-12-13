export declare namespace ObjectUtils {
    function merge<T>(...objects: any[]): T;
    function isChanged<T>(obj: T, newObj: T): boolean;
    function copy<T>(obj: any): T;
}
