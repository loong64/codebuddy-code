import type { SensitiveApprovalRoutePayload, SensitiveApprovalRouteResult } from '../../workspace/sandbox-cli/lib/node/center-host/sensitive-approval-callback-server.js';
/** Native Open waits for this response inside an active tool; never enqueue a turn or activate a session. */
export declare function requestNativeSensitiveApproval(request: SensitiveApprovalRoutePayload, options?: {
    signal?: AbortSignal;
}): Promise<SensitiveApprovalRouteResult>;
