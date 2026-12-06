import { type CompactComputeInput, type CompactOutcome, type ContextCompactSummarizer, type Session } from '../../vendor/cbc-core/node/index.js';
import { Mods } from '../../vendor/cbc-plugins/node/index.js';
export declare function dispatchModsSessionCompact(dispatch: (input: Mods.SessionCompactInput, options: Mods.DispatchOptions) => Promise<Mods.SessionCompactResult>, input: CompactComputeInput, next: (input: CompactComputeInput) => Promise<CompactOutcome>, signal?: AbortSignal): Promise<CompactOutcome>;
export declare function compactModsSession(summarizer: ContextCompactSummarizer, session: Session, input: {
    readonly instructions?: string;
}, signal: AbortSignal, context?: Parameters<NonNullable<Mods.HostBindings['compact']>>[2]): Promise<boolean | Mods.SessionCompactResult>;
