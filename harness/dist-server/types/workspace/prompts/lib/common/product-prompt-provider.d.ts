import { Application, ApplicationLifecycle } from '@celljs/core';
import { ProductConfigurationContext, ProductManager } from '../../../product/lib/common/index.js';
import { BehaviorSubject } from 'rxjs';
import { PromptProvider, PromptTemplate } from './prompt-protocol.js';
export declare class ProductPromptProvider implements PromptProvider, ApplicationLifecycle<Application> {
    protected readonly productManager: ProductManager;
    protected readonly executionConfiguration?: ProductConfigurationContext;
    productTemplateSubject: BehaviorSubject<PromptTemplate[]>;
    getScopedTemplates(): PromptTemplate[] | undefined;
    initialize(): void;
}
