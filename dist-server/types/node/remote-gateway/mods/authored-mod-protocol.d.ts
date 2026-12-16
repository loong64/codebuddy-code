import type { Mods } from '../../../vendor/cbc-plugins/node/index.js';
import type { ModAppearance, ModRunDiagnostic } from '../../../vendor/cbc-shared/common/index.js';
import type { JsonObject } from '../../../vendor/cbc-worker/node/protocol/index.js';
import type { ComponentCategory } from './component-protocol';
export interface AuthoredModDefinition {
    client?: string;
    components?: Record<string, {
        id: string;
        version: number;
    }>;
    category?: ComponentCategory;
    tags?: string[];
    /** Schemas describe the complete KV object in each scope, not a visual instance. */
    storage?: {
        global?: JsonObject;
        session?: JsonObject;
    };
    appearance?: ModAppearance;
    name: string;
    description: string;
    entry: string;
    files: Record<string, string>;
    options: Mods.PluginOptions;
    usage: string;
}
export interface AuthoredMod {
    id: string;
    revision: number;
    definition: AuthoredModDefinition;
    hash: string;
    updatedAt: number;
    installedHash?: string;
    pluginId?: string;
    /** Uninstalled entries keep their source/data but leave the active library. */
    archived?: boolean;
    /** Last fully successful explicit activation, retained across stop and failed updates. */
    currentPackageId?: string;
    nextPackageId?: string;
    run?: AuthoredModRun;
}
export interface AuthoredModRun {
    id: string;
    packageId: string;
    sessionId: string;
    connectionId?: string;
    pageLease?: string;
    generation?: number;
    runtimeId?: string;
    status: 'starting' | 'awaiting-client' | 'running' | 'failed' | 'stopped';
    at: number;
    error?: string;
    diagnostic?: ModRunDiagnostic;
}
export interface AuthoredModDiagnostic {
    phase: 'compile' | 'runtime';
    message: string;
    file?: string;
    line?: number;
    column?: number;
}
export declare const AUTHORED_MOD_INSTRUCTIONS: string;
