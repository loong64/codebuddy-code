import { RestOperations } from '@celljs/http';
import { AuthenticationManager } from '../../workspace/authentication/lib/common/index.js';
import { type EnterpriseSkillSuiteHost, type EnterpriseSkillSuiteHttpResponse, type EnterpriseSkillSuiteSession, type SkillSuiteSyncPart } from '../../vendor/cbc-plugins/node/plugins/skill-suite/contract.js';
import { ProductManager } from '../../workspace/product/lib/common/index.js';
/**
 * Thin standalone-CLI host adapter for `@genie/cbc-plugins`'s enterprise skill-suite sync engine.
 *
 * Disabled in library/embedded runtimes (e.g. WorkBuddy in-process server library) so WorkBuddy's
 * own daemon orchestrator remains the sole owner there.
 */
export declare class CliEnterpriseSkillSuiteHost implements EnterpriseSkillSuiteHost {
    protected readonly authenticationManager: AuthenticationManager;
    protected readonly restOperations: RestOperations;
    protected readonly productManager: ProductManager;
    isHostEnabled(): boolean;
    getCurrentSession(): EnterpriseSkillSuiteSession | undefined;
    onDidSessionChange(listener: (session: EnterpriseSkillSuiteSession | undefined) => void): {
        dispose(): void;
    };
    requestSync(enterpriseId: string, endpoint: string, part?: SkillSuiteSyncPart): Promise<EnterpriseSkillSuiteHttpResponse>;
    private resolveEndpoint;
    private toSuiteSession;
    private sessionFingerprint;
}
