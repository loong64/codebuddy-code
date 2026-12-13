import { ProductManager, type RemoteRuntimeSecurity } from '../../workspace/product/lib/common/index.js';
import { RuntimeSecurityPolicyProvider } from './runtime-security-protocol';
export declare class RuntimeSecurityPolicyProviderImpl implements RuntimeSecurityPolicyProvider {
    protected readonly productManager: ProductManager;
    getPolicy(): Promise<RemoteRuntimeSecurity | undefined>;
}
