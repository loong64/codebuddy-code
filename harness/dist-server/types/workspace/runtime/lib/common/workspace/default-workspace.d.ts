import { Workspace, WorkspaceFolder } from './workspace-protocol.js';
export declare class DefaultWorkspaceImpl implements Workspace {
    workspaceFolders: readonly WorkspaceFolder[];
}
