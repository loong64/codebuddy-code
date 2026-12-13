import { SandboxCenterDetectionPort } from '../../workspace/sandbox-cli/lib/node/approval/sandbox-center-port.js';
import { type SandboxCenterIpcClient as SandboxCenterIpcClientInterface } from './sandbox-center-ipc-client-protocol';
export declare class SandboxCenterPortImpl extends SandboxCenterDetectionPort {
    protected sandboxCenterClient: SandboxCenterIpcClientInterface;
}
