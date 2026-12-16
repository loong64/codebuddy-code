import type { AgentInputItem } from '../../../cbc-shared/node/index.js';
import type { Session } from '../session/session-protocol';
import { buildSteerInjectionInput } from './injectable-content';
import type { SteerDrainedGroup } from './steer-input-buffer-protocol';
export type SteerBatch = NonNullable<ReturnType<typeof buildSteerInjectionInput>>;
/** Only admitted inputs may reach the deferred history queue, including on abort. */
export declare function stageSteerContinuation(session: Session, groups: readonly SteerDrainedGroup[], prepare: (batch: SteerBatch) => Promise<void>, write: (batch: SteerBatch) => Promise<void>): Promise<AgentInputItem[]>;
//# sourceMappingURL=steer-continuation.d.ts.map