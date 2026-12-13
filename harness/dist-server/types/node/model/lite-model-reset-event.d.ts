import type { LiteModelResetNotificationParams } from '../../workspace/agent-client-protocol/lib/common/index.js';
export type LiteModelResetEvent = LiteModelResetNotificationParams;
export declare const onLiteModelReset: (listener: (event: LiteModelResetEvent) => void) => import("@celljs/core").Disposable;
export declare const emitLiteModelReset: (event: LiteModelResetEvent) => void;
