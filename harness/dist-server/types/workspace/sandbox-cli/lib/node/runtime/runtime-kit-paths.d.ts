export interface SandboxRuntimeKitPaths {
    shimDir: string;
    nodeShimPath: string;
    safeBinDir: string;
    bashEnvPath?: string;
    brokeredShellEnvPath?: string;
    brokeredBinDir?: string;
    toyboxBinPath?: string;
    toyboxSandboxProfilePath?: string;
    zshBinPath?: string;
}
export declare function canAccess(pathValue: string, mode?: number): boolean;
export declare function canExecute(pathValue: string): boolean;
export declare function expandAsarUnpackedCandidates(value: string): string[];
/**
 * 完整性由打包期 manifest 校验保证；运行时只按能力检查实际使用的文件，
 * 缺 Broker 资源只丢 Broker 运行时，不连带 safe-delete。safe-delete 必需文件
 * 不齐时返回 undefined，由调用方记录降级并跳过 shim 注入。
 */
export declare function resolveSandboxRuntimeKitPaths(): SandboxRuntimeKitPaths | undefined;
/** Lightweight capability check; build-time manifest validation additionally checks hashes. */
export declare function verifyRuntimeResources(root: string, options?: {
    broker?: boolean;
    platform?: NodeJS.Platform;
}): {
    valid: boolean;
    missing: string[];
};
export declare function resolveSandboxBrokerRuntimeReadOnlyRoots(runtimePaths: SandboxRuntimeKitPaths | undefined): string[];
