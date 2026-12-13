import { Logger } from '@celljs/core';
import { ContextVariable, ContextVariableDefinition, ContextVariableManager, ContextVariableResolveContext, ContextVariableResolver } from './context-variable-protocol.js';
export declare class ContextVariableManagerImpl implements ContextVariableManager {
    protected readonly contextVariableResolvers: ContextVariableResolver[];
    protected readonly logger: Logger;
    private collectionContextVariableResolvers;
    init(): void;
    registerContextVariableResolver(contextVariableResolver: ContextVariableResolver): void;
    getContextVariable(contextVariableDefinition: ContextVariableDefinition, context?: ContextVariableResolveContext): Promise<ContextVariable | undefined>;
    getContextVariables(contextVariableDefinitions: ContextVariableDefinition[], context: ContextVariableResolveContext): Promise<ContextVariable[]>;
    getContextVariablesMap(contextVariableDefinitions: ContextVariableDefinition[], context: ContextVariableResolveContext): Promise<Record<string, any>>;
    private resolveContextVariables;
    protected getResolver(definition: ContextVariableDefinition, context?: ContextVariableResolveContext): Promise<ContextVariableResolver | undefined>;
    protected getResolvers(name: string): ContextVariableResolver[];
    protected prioritizeResolvers(contextVariableDefinition: ContextVariableDefinition, context?: ContextVariableResolveContext): Promise<ContextVariableResolver[]>;
}
