import { Application, ApplicationLifecycle, Provider } from '@celljs/core';
import { TelemetryEndpoint } from '../../../../product/lib/common/index.js';
import { EventProcessor, EventService } from './event-protocol.js';
import { StandardEventService } from './event-service.js';
export declare class ModelEventServiceImpl extends StandardEventService implements EventService, ApplicationLifecycle<Application> {
    protected readonly processors: Provider<EventProcessor>;
    protected path: string;
    protected get shouldNormalizeV2ReportIntegerFields(): boolean;
    protected checkIfEnabled(): Promise<boolean>;
    protected getConfiguration(): Promise<TelemetryEndpoint | undefined>;
    protected doInitialize(): Promise<void>;
}
