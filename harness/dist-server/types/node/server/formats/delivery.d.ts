import type { FormattedSessionEvent, SessionOutputFormat, SessionSourceEvent } from '../types';
/** One FIFO consumer per subscription. Only presentation errors are recoverable. */
export declare function createSessionDelivery<F extends SessionOutputFormat>(format: F, listener: (event: FormattedSessionEvent<F>) => void | Promise<void>, warn: (error: unknown) => void): (source: SessionSourceEvent, channel: {
    exit?: unknown;
    formatMs: number;
    deliverMs: number;
}) => Promise<void>;
