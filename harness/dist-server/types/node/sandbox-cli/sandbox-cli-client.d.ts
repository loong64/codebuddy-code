import { isSandboxCLIConnectTimeoutError, SandboxCliClientImpl } from '../../workspace/sandbox-cli/lib/node/runtime/sandbox-cli-client.js';
import { type SandboxCLIClient as ISandboxCLIClient } from './sandbox-cli-protocol';
export { isSandboxCLIConnectTimeoutError };
/** CellJS wrapper around the shared sandbox-cli NDJSON transport. */
export declare class SandboxCLIClientImpl extends SandboxCliClientImpl implements ISandboxCLIClient {
    private readonly injectedLogger;
    init(): void;
}
