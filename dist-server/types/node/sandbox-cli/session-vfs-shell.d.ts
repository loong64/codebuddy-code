import type { Session } from '../../vendor/cbc-core/node/index.js';
import type { SandboxLocalFallbackReason } from '../shell/shell-protocol';
import type { SandboxExecutionNotStartedError } from './sandbox-cli-protocol';
export type LocalShellFallbackReason = SandboxLocalFallbackReason | SandboxExecutionNotStartedError['reason'];
/** 在询问或复用原生执行授权前排除无法在宿主执行的会话。 */
export declare function canOfferNativeShell(session: Session | undefined): boolean;
/** 只允许确认尚未启动的基础设施故障按宿主策略回退本条命令，保留会话的 VFS 挂载。 */
export declare function assertLocalShellAllowed(session: Session | undefined, reason?: LocalShellFallbackReason): void;
