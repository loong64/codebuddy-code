import type { GalileoConfig } from '../../workspace/product/lib/common/index.js';
import type { Logger } from '../../workspace/telemetry/lib/common/index.js';
import type { RuntimeAuditRequest } from './runtime-audit-client';
/**
 * 安全分析独立伽利略上报通道。
 *
 * 与主 Galileo 通道（ElectronApp.WorkBuddy.Desktop）隔离：只创建 SDK Logger，
 * 不调用 SetupGalileo、不注册全局 OTel provider、不改写 https.request。
 * target 固定为 SDK.soc.workbuddy，endpoint/namespace 沿用 product 伽利略配置。
 */
export declare const SECURITY_ANLYS_GALILEO_EVENT_CODE = "wb.security.toolcall";
export interface SecurityAnlysReportInput {
    request: RuntimeAuditRequest;
    /** 审核响应返回后的补充维度；请求失败/降级路径传 degradedReason。 */
    auditId?: string;
    decision?: string;
    riskCategories?: readonly string[];
    degradedReason?: string;
}
/** SDK Logger 中本通道用到的部分（与 HostedGalileoLogChannel 相同的最小面）。 */
interface GalileoSdkLogger {
    info(message: string, attributes?: Record<string, string>): void;
}
type GalileoSdkLoggerCtor = new (options: Record<string, unknown>) => GalileoSdkLogger;
type FlushHandle = {
    forceFlush: (timeoutMs?: number) => Promise<void>;
    shutdown?: () => Promise<void>;
};
export interface SecurityAnlysGalileoReporterOptions {
    logger: Logger;
    productGalileo: () => GalileoConfig | undefined;
    env?: Readonly<Record<string, string | undefined>>;
    loadLoggerCtor?: () => Promise<GalileoSdkLoggerCtor>;
    /** 测试注入；生产代码使用默认的 provider 探测逻辑。 */
    resolveFlushHandle?: (logger: GalileoSdkLogger) => FlushHandle | null;
}
export declare class SecurityAnlysGalileoReporter {
    private readonly logger;
    private readonly productGalileo;
    private readonly env;
    private readonly loadLoggerCtor;
    private readonly resolveFlushHandleImpl;
    private initPromise;
    private cachedFingerprint;
    private sdkLogger;
    private flushHandle;
    private readonly warnedKeys;
    constructor(options: SecurityAnlysGalileoReporterOptions);
    /**
     * 上报一次工具调用安全审计信封。非阻塞、失败静默（info 级日志记录一次/限频）。
     */
    report(input: SecurityAnlysReportInput): Promise<void>;
    forceFlush(timeoutMs: number): Promise<void>;
    shutdown(timeoutMs: number): Promise<void>;
    private currentFlushHandle;
    private ensureLogger;
    private resolveEffective;
    private canReport;
    private createLogger;
    private resolveNamespace;
    private buildAttributes;
    private logOnce;
}
export {};
