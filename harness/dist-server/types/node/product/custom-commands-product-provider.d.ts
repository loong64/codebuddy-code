import { Logger } from '@celljs/core';
import { ProductConfiguration, ProductProvider } from '../../workspace/product/lib/common/index.js';
import { FileSystem } from '../../workspace/runtime/lib/common/index.js';
export type LegacyCommandSource = 'project' | 'user';
export interface LegacyCommandMetadata {
    disableModelInvocation?: boolean;
    name: string;
    description: string;
    path: string;
    source: LegacyCommandSource;
}
export interface LegacyCommandScanError {
    path: string;
    message: string;
}
export interface LegacyCommandListDetailedResult {
    commands: LegacyCommandMetadata[];
    errors: LegacyCommandScanError[];
}
/**
 * Custom commands product provider that reads markdown files from .codebuddy/commands directories
 * and converts them to product command format. Scan/parse semantics live in
 * command-file-scanner.ts, shared with the server surface's session-tier scan.
 */
export declare class CustomCommandsProductProvider implements ProductProvider {
    scope: 'runtime';
    /**
     * Plugin and Skill products are rebuilt from the stable Product base.
     * Re-read filesystem commands in that same volatile transaction, after
     * the generic workspace layer, so workspace/user command precedence does
     * not flip between initial sync and a later Plugin refresh.
     */
    volatile: boolean;
    priority: number;
    protected readonly fs?: FileSystem;
    protected readonly logger: Logger;
    provide(): Promise<ProductConfiguration>;
    private loadCustomCommands;
    private pathExists;
    /**
     * Discover legacy markdown commands for an explicit workspace.
     *
     * This management projection intentionally has no persistent cache:
     * `forceReload` is accepted for parity with the other discovery APIs, and
     * every call observes the filesystem without changing the process cwd.
     * Command prompts remain private to the runtime ProductProvider result.
     */
    listCommandsDetailed(cwd: string, _forceReload?: boolean): Promise<LegacyCommandListDetailedResult>;
    private scanCommandsDirectoryDetailed;
}
