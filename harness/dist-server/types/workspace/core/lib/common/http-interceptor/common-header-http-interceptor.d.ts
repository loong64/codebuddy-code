import { Application, ApplicationLifecycle } from '@celljs/core';
import { RestOperations } from '@celljs/http';
export declare class CommonHeaderHttpInterceptor implements ApplicationLifecycle<Application> {
    protected readonly restOperations: RestOperations;
    initialize(): void;
}
