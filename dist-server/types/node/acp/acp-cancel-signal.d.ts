import { type AcpCancelReason } from '../../vendor/cbc-shared/node/index.js';
/** Bind ACP attribution to the aborted run while retaining the standard AbortError shape. */
export declare function createAcpAbortReason(cancelReason: AcpCancelReason | undefined): DOMException | undefined;
