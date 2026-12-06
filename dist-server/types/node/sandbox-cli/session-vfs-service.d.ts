import type { Session } from '../../vendor/cbc-core/node/index.js';
import type { SandboxCenterIpcClient } from '../sensitive-content/sandbox-center-ipc-client-protocol';
import type { SettingsManager } from '../settings';
import type { ISandboxCLILifecycle } from './sandbox-cli-lifecycle-protocol';
export declare class SessionVfsService {
    private readonly settings;
    private readonly center?;
    private readonly lifecycle?;
    constructor(settings: SettingsManager, center?: SandboxCenterIpcClient | undefined, lifecycle?: ISandboxCLILifecycle | undefined);
    enabled(session?: Session): Promise<boolean>;
    prepareOpenSession(session: Session): Promise<{
        box?: string;
    }>;
    mount(session: Session, sandboxReady: boolean): Promise<void>;
    private prepare;
}
