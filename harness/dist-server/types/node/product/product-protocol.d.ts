export { ProductEnvService, ProductEnviroment } from '../../workspace/authentication/lib/common/index.js';
export declare const ConfigWatchService: unique symbol;
export declare const McpWatchService: unique symbol;
export interface ConfigWatchService {
    initialize(): void;
}
export interface McpWatchService {
}
