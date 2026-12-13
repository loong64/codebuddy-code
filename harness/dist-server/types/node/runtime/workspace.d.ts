import { Workspace, WorkspaceFolder } from '../../workspace/runtime/lib/common/index.js';
export declare class CliWorkspace implements Workspace {
    private readonly cwdService;
    get workspaceFolders(): readonly WorkspaceFolder[];
}
