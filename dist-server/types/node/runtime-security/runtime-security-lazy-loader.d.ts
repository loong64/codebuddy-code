import type { RemoteRuntimeSecurity } from '@genie/product';
import type { Hook } from '../hooks/hook-protocol';
type RuntimeSecurityModule = Pick<typeof import('./register-runtime-security'), 'getRuntimeSecurityHooks'>;
type RuntimeSecurityModuleLoader = () => Promise<RuntimeSecurityModule>;
type RuntimeSecurityPolicyReader = () => RemoteRuntimeSecurity | undefined;
export declare class RuntimeSecurityHookLoader {
    private readonly readPolicy;
    private readonly loadModule;
    private hooksPromise;
    constructor(readPolicy?: RuntimeSecurityPolicyReader, loadModule?: RuntimeSecurityModuleLoader);
    getHooks(): Promise<Hook[]>;
}
export {};
