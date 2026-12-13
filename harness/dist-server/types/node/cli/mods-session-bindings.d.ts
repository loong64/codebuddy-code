import type { ContextCompactSummarizer, InterruptionService, Session } from '../../vendor/cbc-core/node/index.js';
import type { Mods } from '../../vendor/cbc-plugins/node/index.js';
import type { AskService } from '../ask/ask-protoctol';
export interface ModsSessionDependencies {
    getSession(): Session;
    getAskService(): Pick<AskService, 'setAsk' | 'acquireAnswers' | 'rejectAsk'>;
    getInterruptionService(): Pick<InterruptionService, 'enqueueSandboxApproval' | 'reject' | 'pending$'>;
    getContextCompactSummarizer(): ContextCompactSummarizer;
    isSessionIdle(session: Session): boolean;
}
export declare function createModsSessionBindings(deps: ModsSessionDependencies): Pick<Mods.HostBindings, 'ask' | 'compact' | 'compactUsesNativeFold'>;
