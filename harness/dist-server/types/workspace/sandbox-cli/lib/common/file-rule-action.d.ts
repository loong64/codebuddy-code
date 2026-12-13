export type FileRuleOperation = 'read' | 'write' | 'delete';
export type FileRuleAction = 'allow' | 'ask' | 'deny';
export type FileRuleActions = Readonly<Record<FileRuleOperation, FileRuleAction>>;
export declare const FILE_ACTION_FULL_ALLOW: string;
export declare const FILE_ACTION_READ_ONLY: string;
export declare const FILE_ACTION_FULL_DENY: string;
export declare function encodeFileRuleAction(actions: FileRuleActions): string;
export declare function parseFileRuleAction(action: string | undefined): Partial<Record<FileRuleOperation, FileRuleAction>>;
export declare function getFileRuleAction(action: string | undefined, operation: FileRuleOperation): FileRuleAction | undefined;
