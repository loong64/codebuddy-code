import { ProductConfiguration } from './product-protocol.js';
export interface PaidLineSpec {
    freeId: string;
    paidId: string;
    displayName?: string;
}
export declare function collectPaidLines(...configs: Array<ProductConfiguration | undefined>): PaidLineSpec[];
export declare function mergeModelsById(localModels: any[], remoteModels: any[]): any[];
/**
 * 把限频线路 freeId/paidId 补进远端模型表和 agent 白名单。
 * WorkBuddy Desktop 走 coordinator 直拉 /v3/config，不经过 CloudProductProvider，须单独调用。
 */
export declare function injectPaidLineModels(local: ProductConfiguration, remote: ProductConfiguration): void;
