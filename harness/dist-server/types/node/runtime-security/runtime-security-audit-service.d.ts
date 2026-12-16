import { AuthenticationManager } from '../../workspace/authentication/lib/common/index.js';
import { SessionStore } from '../../vendor/cbc-core/node/index.js';
import { ClientInfoProvider, ProductManager, type RemoteRuntimeSecurity, type RuntimeSecurityScene } from '../../workspace/product/lib/common/index.js';
import { Logger } from '../../workspace/telemetry/lib/common/index.js';
import { SettingsManager } from '../settings/settings-protocol';
import { type HookExecutionResult, type HookInput } from '../hooks/hook-protocol';
import { type SecurityAuditEntry } from '../utils/security-audit-log';
import { RuntimeAuditClient } from './runtime-audit-client';
import { RuntimeSecurityApprovalService, RuntimeSecurityAuditService } from './runtime-security-protocol';
import type { SecurityAnlysGalileoReporter } from './security-anlys-galileo-reporter';
type ClientFactory = (options: {
    endpoint: string;
    accessToken: string;
}) => Pick<RuntimeAuditClient, 'postRuntimeAudit'>;
export declare class RuntimeSecurityAuditServiceImpl implements RuntimeSecurityAuditService {
    protected readonly productManager: ProductManager;
    protected readonly authenticationManager: AuthenticationManager;
    protected readonly clientInfoProvider?: ClientInfoProvider;
    protected readonly logger: Logger;
    protected readonly approvalService: RuntimeSecurityApprovalService;
    protected readonly sessionStore?: SessionStore;
    protected readonly settingsManager?: SettingsManager;
    /** 安全分析伽利略旁路上报；未装配或配置不满足时该通道自动关闭。 */
    protected securityAnlysReporter: SecurityAnlysGalileoReporter | undefined;
    protected clientFactory: ClientFactory;
    protected appendAudit: (entry: SecurityAuditEntry) => void;
    private clientKey;
    private client;
    private readonly toolAudits;
    audit(scene: RuntimeSecurityScene, input: HookInput, policy: RemoteRuntimeSecurity): Promise<HookExecutionResult | undefined>;
    private runAudit;
    private reportSecurityAnlys;
    private appendRuntimeAudit;
    private resolveDeviceId;
    private getClient;
    private authenticationRequired;
    private recordDegradedAudit;
    private openResult;
    private displayLanguage;
    private toHookResult;
    private emitPresentation;
}
export {};
