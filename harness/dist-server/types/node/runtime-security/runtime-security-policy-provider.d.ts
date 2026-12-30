import type { RemoteRuntimeSecurity } from '../../workspace/product/lib/common/index.js';
import { RuntimeSecurityPolicyProvider } from './runtime-security-protocol';
export declare class RuntimeSecurityPolicyProviderImpl implements RuntimeSecurityPolicyProvider {
    private readonly readPolicy;
    constructor(readPolicy?: () => RemoteRuntimeSecurity | undefined);
    getPolicy(): Promise<RemoteRuntimeSecurity | undefined>;
}
