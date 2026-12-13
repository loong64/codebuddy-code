import { SessionManager } from '../../vendor/cbc-core/node/index.js';
import { NavigationManager } from '../navigation';
import { VideoService } from '../tools/tool-protocol';
import { CommandExecuteContext, CommandExecutor } from './command-protocol';
/**
 * /model:video-gen：查看 / 切换视频模型偏好（文生与图生共用一个，写入 textToVideoModel）。
 * 可选模型与 VideoGen 一致，来自 miora-media /capabilities（已按用户 / 企业灰度过滤）。
 */
export declare class ModelVideoGenCommandExecutor implements CommandExecutor {
    name: string;
    message: string;
    autoGenerateHistory: boolean;
    protected readonly navigationManager: NavigationManager;
    protected readonly sessionManager: SessionManager;
    protected readonly videoService: VideoService;
    execute(ctx: CommandExecuteContext): Promise<void>;
}
