import { HookEvent, HookExecutionResult } from '../../../vendor/cbc-shared/node/index.js';
import { ProductConfigurationContext, ProductManager } from '../../../workspace/product/lib/common/index.js';
import { Logger, TraceService } from '../../../workspace/telemetry/lib/common/index.js';
import { GalileoService } from '../../galileo/galileo-protocol';
import { Hook, HookInput, HookPriority } from '../../hooks/hook-protocol';
export declare class TraceStartHook implements Hook {
    readonly event = HookEvent.USER_PROMPT_SUBMIT;
    readonly priority = HookPriority.High;
    protected readonly logger: Logger;
    protected readonly traceService: TraceService;
    protected readonly galileoService?: GalileoService;
    protected readonly executionContext?: ProductConfigurationContext;
    protected readonly productManager?: ProductManager;
    private traceProviderWaitExhausted;
    private traceProviderWarningEmitted;
    private _flags?;
    private get localFlags();
    private get flags();
    protected isTracingDisabled(): boolean;
    protected isHostedRuntime(): boolean;
    protected isGalileoSdkReady(): boolean;
    protected waitForTraceProviderReady(timeoutMs?: number): Promise<boolean>;
    execute(input: HookInput): Promise<HookExecutionResult | undefined>;
}
