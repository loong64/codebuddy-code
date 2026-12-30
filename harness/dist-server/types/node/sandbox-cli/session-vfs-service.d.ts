import type { Session } from '../../vendor/cbc-core/node/index.js';
import type { AbTestService } from '../../workspace/product/lib/common/index.js';
import type { Logger } from '../../workspace/telemetry/lib/common/index.js';
import type { SandboxCenterIpcClient } from '../sensitive-content/sandbox-center-ipc-client-protocol';
import type { SettingsManager } from '../settings';
import type { ISandboxCLILifecycle } from './sandbox-cli-lifecycle-protocol';
/** Explicit VFS admission refusal (pending diff, box mismatch, protocol error, lock timeout, missing turnId). */
export declare class SessionVfsAdmissionError extends Error {
    constructor(message: string, options?: {
        cause?: unknown;
    });
}
export type SessionVfsMountResult = 'mounted' | 'skipped' | 'degraded';
export interface SessionVfsMountOptions {
    /** True when the turn cleanly resolved with the local sandbox disabled (not a startup or settings-read failure). */
    sandboxDisabled?: boolean;
    /** True when the turn requested the local sandbox and ensureSandboxReady failed due to an infrastructure error. */
    startupFailed?: boolean;
    /** False when background work owns the shared sandbox turn config and must not be flipped mid-flight. */
    allowDegrade?: boolean;
}
export declare class SessionVfsService {
    private readonly settings;
    private readonly center?;
    private readonly lifecycle?;
    private readonly logger?;
    private readonly abTestService?;
    constructor(settings: SettingsManager, center?: SandboxCenterIpcClient | undefined, lifecycle?: ISandboxCLILifecycle | undefined, logger?: Pick<Logger, "warn" | "info"> | undefined, abTestService?: AbTestService | undefined);
    private isConfiguredEnabled;
    /** macOS 未命中注入灰度时，不启用 VFS，直接回落到普通 Seatbelt 沙箱。 */
    private isMacosInjectionEnabled;
    enabled(session?: Session): Promise<boolean>;
    prepareOpenSession(session: Session): Promise<{
        box?: string;
    }>;
    private canFailOpen;
    mount(session: Session, sandboxReady: boolean, options?: SessionVfsMountOptions): Promise<SessionVfsMountResult>;
    /** 非企业强制且非启动失败时，本轮沙箱显式关闭（含用户手动关沙箱、只读模式及 Harness 降级透传）则跳过 VFS 挂载。 */
    private isSandboxDisabled;
    private prepare;
}
