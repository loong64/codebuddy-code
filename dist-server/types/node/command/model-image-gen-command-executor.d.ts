import { SessionManager } from '../../vendor/cbc-core/node/index.js';
import { NavigationManager } from '../navigation';
import { ImageGenerationService } from '../tools/tool-protocol';
import { CommandExecuteContext, CommandExecutor } from './command-protocol';
/**
 * /model:image-gen：查看 / 切换生图模型偏好（生成与改图共用一个，写入 textToImageModel）。
 * 可选模型与 ImageGen 一致，来自 miora-media /capabilities（已按用户 / 企业灰度过滤）。
 */
export declare class ModelImageGenCommandExecutor implements CommandExecutor {
    name: string;
    message: string;
    autoGenerateHistory: boolean;
    protected readonly navigationManager: NavigationManager;
    protected readonly sessionManager: SessionManager;
    protected readonly imageGeneration: ImageGenerationService;
    execute(ctx: CommandExecuteContext): Promise<void>;
}
