export declare function desktopEmptyTrash(command: string): boolean;
export declare function emptyTrashApprovalKey(command: string, cwd: string, tool: string, shell: string, route: string): {
    canonicalCommand: string;
    cwd: string;
};
export declare function matchEmptyTrash(command: string, platform: NodeJS.Platform, depth?: number): boolean;
