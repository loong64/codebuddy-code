import { ContextVariableDefinition, ContextVariableNames, ContextVariableResolveContext, ContextVariableResolver, UserInfoContextVariable } from '../../../context/lib/common/index.js';
import { AuthenticationManager } from './authentication-protocol.js';
export declare class UserInfoContextVariableResolver implements ContextVariableResolver {
    protected readonly authenticationManager: AuthenticationManager;
    name: ContextVariableNames;
    priority(contextVariableDefinition?: ContextVariableDefinition, context?: ContextVariableResolveContext): Promise<number>;
    resolve(contextVariableDefinition?: ContextVariableDefinition, context?: ContextVariableResolveContext): Promise<UserInfoContextVariable | undefined>;
}
