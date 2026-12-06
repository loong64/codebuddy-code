import { type ToolMode } from '../agent/tool-mode';
export interface ScheduledTaskAgentAssignment {
    agentId: string;
    agentName: string;
    engine: string;
    toolMode?: ToolMode;
    multitask?: boolean;
    model?: string;
    permissionMode?: string;
    description?: string;
    /** 智能体的家目录；任务会话在这里执行，和它自己的对话处在同一个工作目录。 */
    homeCwd?: string;
    isTwin: boolean;
}
export declare class ScheduledTaskAssignmentError extends Error {
    readonly agentId?: string | undefined;
    readonly agentName?: string | undefined;
    constructor(message: string, agentId?: string | undefined, agentName?: string | undefined);
}
export declare function resolveScheduledTaskAgent(agentId?: string): Promise<ScheduledTaskAgentAssignment>;
export declare function runInProjectDirectory<T>(projectDir: string | undefined, run: () => Promise<T>): Promise<T>;
/**
 * 在指派智能体的家目录里执行一轮任务会话。
 *
 * 只切执行期的工作目录（工具、项目配置、相对路径都以它为准）；会话记录的落盘目录在建会话
 * 时已登记，不随之迁移，已有任务会话的历史不受影响。家目录缺失或不是目录时回退到任务所属项目目录或当前进程目录。
 */
export declare function runInAssignedAgentHome<T>(assignment: Pick<ScheduledTaskAgentAssignment, 'agentId' | 'homeCwd'>, run: () => Promise<T>, fallbackCwd?: string): Promise<T>;
/** 定时任务会话没有自己的主 job；分身也必须登记，避免误归宿主同事。 */
export declare function registerScheduledTaskSessionOwner(sessionId: string, agentId: string): Promise<void>;
