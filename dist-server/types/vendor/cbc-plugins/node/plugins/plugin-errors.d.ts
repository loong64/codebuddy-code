export declare const MARKETPLACE_MANIFEST_MISSING_ERROR_CODE = "MARKETPLACE_MANIFEST_MISSING";
export declare const MARKETPLACE_MANIFEST_INVALID_ERROR_CODE = "MARKETPLACE_MANIFEST_INVALID";
export declare const MARKETPLACE_PLUGIN_DIR_MISSING_ERROR_CODE = "MARKETPLACE_PLUGIN_DIR_MISSING";
export declare const MARKETPLACE_SOURCE_FETCH_FAILED_ERROR_CODE = "MARKETPLACE_SOURCE_FETCH_FAILED";
export declare const MARKETPLACE_NAME_NOT_ALLOWED_ERROR_CODE = "MARKETPLACE_NAME_NOT_ALLOWED";
export declare const MARKETPLACE_NOT_FOUND_ERROR_CODE = "MARKETPLACE_NOT_FOUND";
export declare const PLUGIN_NOT_FOUND_ERROR_CODE = "PLUGIN_NOT_FOUND";
export declare const PLUGIN_NOT_INSTALLED_ERROR_CODE = "PLUGIN_NOT_INSTALLED";
export declare const PLUGIN_DEPENDENCY_ERROR_CODE = "PLUGIN_DEPENDENCY_ERROR";
export declare const PLUGIN_SOURCE_NOT_FOUND_ERROR_CODE = "PLUGIN_SOURCE_NOT_FOUND";
export declare const PLUGIN_SOURCE_FETCH_FAILED_ERROR_CODE = "PLUGIN_SOURCE_FETCH_FAILED";
export declare const PLUGIN_ARCHIVE_INVALID_ERROR_CODE = "PLUGIN_ARCHIVE_INVALID";
export declare const PLUGIN_SELECTION_CHANGED_ERROR_CODE = "PLUGIN_SELECTION_CHANGED";
export declare const PLUGIN_POLICY_FORBIDDEN_ERROR_CODE = "FORBIDDEN";
export declare const PLUGIN_BAD_REQUEST_ERROR_CODE = "BAD_REQUEST";
export interface MarketplaceMissingLocalPlugin {
    readonly name: string;
    readonly relativePath: string;
}
export type MarketplaceSnapshotErrorCode = typeof MARKETPLACE_MANIFEST_MISSING_ERROR_CODE | typeof MARKETPLACE_MANIFEST_INVALID_ERROR_CODE | typeof MARKETPLACE_PLUGIN_DIR_MISSING_ERROR_CODE;
export declare class MarketplaceSnapshotError extends Error {
    readonly code: MarketplaceSnapshotErrorCode;
    readonly pluginName?: string;
    readonly relativePath?: string;
    readonly manifestFile?: string;
    readonly missingPlugins?: readonly MarketplaceMissingLocalPlugin[];
    readonly totalLocalPlugins?: number;
    constructor(code: MarketplaceSnapshotErrorCode, message: string, options?: {
        cause?: unknown;
        pluginName?: string;
        relativePath?: string;
        manifestFile?: string;
        missingPlugins?: readonly MarketplaceMissingLocalPlugin[];
        totalLocalPlugins?: number;
    });
}
export type SourceFetchFailureReason = 'git_auth_failed' | 'git_timeout' | 'git_clone_failed' | 'git_update_failed' | 'http_status' | 'timeout' | 'network_error' | 'archive_extract_failed' | 'npm_install_failed' | 'provider_resolve_failed' | 'source_unavailable';
export declare class MarketplaceSourceFetchError extends Error {
    readonly code = "MARKETPLACE_SOURCE_FETCH_FAILED";
    readonly reason: SourceFetchFailureReason;
    readonly httpStatus?: number;
    readonly exitCode?: number;
    readonly detail?: string;
    constructor(message: string, options: {
        reason: SourceFetchFailureReason;
        cause?: unknown;
        httpStatus?: number;
        exitCode?: number;
        detail?: string;
    });
}
export declare class MarketplaceNameBlockedError extends Error {
    readonly marketplaceName: string;
    readonly code = "MARKETPLACE_NAME_NOT_ALLOWED";
    constructor(marketplaceName: string, message: string);
}
export declare class MarketplaceNotFoundError extends Error {
    readonly marketplaceName: string;
    readonly code = "MARKETPLACE_NOT_FOUND";
    constructor(marketplaceName: string, message?: string);
}
export declare class PluginNotFoundError extends Error {
    readonly pluginName: string;
    readonly marketplaceName: string;
    readonly code = "PLUGIN_NOT_FOUND";
    constructor(pluginName: string, marketplaceName: string, message?: string);
}
export declare class PluginNotInstalledError extends Error {
    readonly pluginName: string;
    readonly marketplaceName: string;
    readonly code = "PLUGIN_NOT_INSTALLED";
    constructor(pluginName: string, marketplaceName: string, message?: string);
}
export declare class PluginSourceNotFoundError extends Error {
    readonly pluginName: string;
    readonly relativePath: string | undefined;
    readonly code = "PLUGIN_SOURCE_NOT_FOUND";
    constructor(pluginName: string, relativePath: string | undefined, message: string);
}
export declare class PluginSourceFetchError extends Error {
    readonly pluginName: string;
    readonly code = "PLUGIN_SOURCE_FETCH_FAILED";
    readonly reason: SourceFetchFailureReason;
    readonly httpStatus?: number;
    readonly exitCode?: number;
    readonly detail?: string;
    constructor(pluginName: string, message: string, options: {
        reason: SourceFetchFailureReason;
        cause?: unknown;
        httpStatus?: number;
        exitCode?: number;
        detail?: string;
    });
}
export type PluginArchiveInvalidReason = 'sha256_mismatch' | 'identity_mismatch' | 'extract_failed' | 'invalid_source' | 'manifest_invalid';
export declare class PluginArchiveInvalidError extends Error {
    readonly pluginName: string;
    readonly reason: PluginArchiveInvalidReason;
    readonly code = "PLUGIN_ARCHIVE_INVALID";
    constructor(pluginName: string, reason: PluginArchiveInvalidReason, message: string, options?: {
        cause?: unknown;
        detail?: string;
    });
    readonly detail?: string;
}
export declare class PluginSelectionChangedError extends Error {
    readonly pluginName: string;
    readonly marketplaceName: string;
    readonly code = "PLUGIN_SELECTION_CHANGED";
    constructor(pluginName: string, marketplaceName: string, message?: string);
}
export declare class PluginPolicyError extends Error {
    readonly options?: {
        pluginId?: string;
        marketplaceName?: string;
        reason?: string;
    } | undefined;
    readonly code = "FORBIDDEN";
    constructor(message: string, options?: {
        pluginId?: string;
        marketplaceName?: string;
        reason?: string;
    } | undefined);
}
export declare class InvalidPluginOperationInputError extends Error {
    readonly code = "BAD_REQUEST";
    constructor(message: string, options?: {
        cause?: unknown;
        reason?: string;
    });
    readonly reason?: string;
}
export declare function maskHomePath(text: string): string;
export declare function sliceUtf16Safe(text: string, maxLen: number): string;
export declare function stripControlAndAnsi(text: string): string;
export declare function redactDiagnosticText(value: string, maxLen?: number): string;
export declare function classifyGitSubprocessFailure(error: unknown, mode?: 'clone' | 'update'): {
    reason: SourceFetchFailureReason;
    exitCode?: number;
    detail: string;
};
export declare function classifyHttpOrArchiveFailure(error: unknown): {
    reason: SourceFetchFailureReason;
    httpStatus?: number;
    detail: string;
};
//# sourceMappingURL=plugin-errors.d.ts.map