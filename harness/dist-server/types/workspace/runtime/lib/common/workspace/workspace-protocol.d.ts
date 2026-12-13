import { URI as URIRaw } from 'vscode-uri';
export declare class URI extends URIRaw {
}
export declare const Workspace: unique symbol;
/**
 * A workspace folder is one of potentially many roots opened by the editor. All workspace folders
 * are equal which means there is no notion of an active or primary workspace folder.
 */
export interface WorkspaceFolder {
    /**
     * The associated uri for this workspace folder.
     *
     * *Note:* The {@link URI}-type was intentionally chosen such that future releases of the editor can support
     * workspace folders that are not stored on the local disk, e.g. `ftp://server/workspaces/foo`.
     */
    readonly uri: URI;
    /**
     * The name of this workspace folder. Defaults to
     * the basename of its {@link URI.path uri-path}
     */
    readonly name: string;
    /**
     * The ordinal number of this workspace folder.
     */
    readonly index: number;
}
export interface Workspace {
    readonly workspaceFolders: readonly WorkspaceFolder[];
}
