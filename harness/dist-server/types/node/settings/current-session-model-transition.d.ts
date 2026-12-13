import { AgentManager, SessionManager, SessionRunStateMachine } from '../../vendor/cbc-core/node/index.js';
import { Logger } from '../../workspace/telemetry/lib/common/index.js';
import { AcpBroadcastService } from '../acp/acp-protocol';
import { CliSettingsProvider } from './cli-settings-provider';
import { ContextWindowConfigService } from './context-window-config-service';
import { type CurrentSessionModelTransition as CurrentSessionModelTransitionContract, type CurrentSessionModelTransitionResult } from './current-session-model-transition-protocol';
import { SettingsManager } from './settings-protocol';
/**
 * CLI `/model` 的当前会话切换。空闲时立即生效；运行中只排队。
 * 已经发出的这次模型请求保持原模型，同一轮的下一次模型调用再换。不在这里压缩。
 */
export declare class CurrentSessionModelTransitionImpl implements CurrentSessionModelTransitionContract {
    protected readonly agentManager: AgentManager;
    protected readonly sessionManager: SessionManager;
    protected readonly stateMachine: SessionRunStateMachine;
    protected readonly settingsManager: SettingsManager;
    protected readonly cliSettingsProvider: CliSettingsProvider;
    protected readonly contextWindowConfigService?: ContextWindowConfigService;
    protected readonly acpBroadcastService?: AcpBroadcastService;
    protected readonly logger: Logger;
    transition(input: Parameters<CurrentSessionModelTransitionContract['transition']>[0]): Promise<CurrentSessionModelTransitionResult>;
    private applyContextWindowForTransition;
    private notifyConfigOptionsChanged;
    /**
     * USER 档给重启后的默认值。CLI 内存档压过 USER，也压过启动参数 `--model`，
     * 不写它的话进程里不带会话的默认模型仍是启动参数。会话范围不走这里。
     * 显式 effort 与 contextWindow 同样写入全局运行配置，而不是只留在面板的本地记忆里。
     */
    private persistGlobalChoice;
}
