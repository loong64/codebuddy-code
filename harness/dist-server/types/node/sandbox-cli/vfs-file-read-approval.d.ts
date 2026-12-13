import type { Session } from '../../vendor/cbc-core/node/index.js';
import { type SandboxCenterClient } from '../../workspace/sandbox-cli/lib/node/center/sandbox-center-client.js';
/** One tool owns its grants, including header/chunk reads and staged writes; parallel tools never share a token. */
export declare function withVfsFileReadScope<T>(run: () => Promise<T>): Promise<T>;
/** Bridge an already approved read to native. Never widen it to write, command or network access. */
export declare function grantVfsFileReadApproval(session: Session, client: SandboxCenterClient | undefined, sessionId: string | undefined, targetPath: string, isDirectory?: boolean): Promise<void>;
/** Bridge a deferred redirect write or an approved passthrough write to VfsFileWorker for this single tool call. */
export declare function grantVfsFileWriteAllowance(session: Session, client: SandboxCenterClient | undefined, sessionId: string | undefined, targetPath: string): Promise<void>;
/** Only the matching native session in the still-running tool may use this token. */
export declare function currentVfsFileReadToken(sessionId: string): string | undefined;
export declare function currentVfsFileWriteToken(sessionId: string): string | undefined;
