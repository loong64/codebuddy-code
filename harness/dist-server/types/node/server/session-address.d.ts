import type { ReadSessionOptions, SessionKey } from './types';
export declare function validateSessionComponent(value: string, name: string): void;
/** projectKey 允许空段：文件系统根目录归一后不剩任何路径段，正文落在 `projects/` 根目录。 */
export declare function validateProjectKey(value: string): void;
export declare function childSessionId(subpath: string): string;
export declare function sessionAddress(session: string | SessionKey, options: ReadSessionOptions): {
    sessionId: string;
    cwd: string;
    key: SessionKey;
};
