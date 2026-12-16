import type { Mods } from '../../../vendor/cbc-plugins/node/index.js';
import type { ComponentBlueprint, ModAppearance } from '../../../vendor/cbc-shared/common/index.js';
import type { JsonObject } from '../../../vendor/cbc-worker/node/protocol/index.js';
export declare const COMPONENT_LIMITS: Readonly<{
    versions: 30;
    files: 32;
    sourceBytes: number;
    libraryBytes: number;
    indexBytes: number;
}>;
/** Controlled vocabulary so the library can group practical components instead of free-form labels. */
export declare const COMPONENT_CATEGORIES: readonly ["tracker", "calculator", "dashboard", "form", "list", "media", "chart", "utility", "other"];
export type ComponentCategory = typeof COMPONENT_CATEGORIES[number];
export type ComponentLibraryRole = 'app' | 'atom' | 'composition';
export interface ComponentDefinition {
    /** Source composition declares pinned dependencies by a local alias. */
    components?: Record<string, {
        id: string;
        version: number;
    }>;
    appearance?: ModAppearance;
    blueprint?: ComponentBlueprint;
    name: string;
    description: string;
    entry: string;
    files: Record<string, string>;
    propsSchema: JsonObject;
    initialProps: JsonObject;
    usage: string;
    category?: ComponentCategory;
    tags?: string[];
    /** Opt-in durable blueprint state; omitting it keeps the older per-view behavior. */
    persist?: boolean;
    stateScope?: 'view' | 'session' | 'global';
    /** Synchronous JSON Schema for blueprint state or source $.store. */
    stateSchema?: JsonObject;
}
export interface ComponentVersion {
    version: number;
    hash: string;
    definition: ComponentDefinition;
    publishedAt: number;
}
export interface UserComponent {
    id: string;
    revision: number;
    enabled: boolean;
    draft: ComponentDefinition;
    versions: ComponentVersion[];
    updatedAt: number;
    /** Library organisation is separate from immutable published source/checksums. */
    libraryRole?: ComponentLibraryRole;
}
export interface ComponentDiagnostic {
    phase: 'schema' | 'compile' | 'runtime';
    message: string;
}
export interface ComponentPreview {
    component: UserComponent;
    frame?: Mods.ModViewFrame;
    diagnostics: ComponentDiagnostic[];
}
export interface ComponentInstance {
    view: Mods.ModViewSnapshot;
    reference: {
        type: 'mod_component';
        componentId: string;
        version: number;
        viewId: string;
    };
    markup: string;
}
export declare const COMPONENT_AUTHORING_INSTRUCTIONS: string;
