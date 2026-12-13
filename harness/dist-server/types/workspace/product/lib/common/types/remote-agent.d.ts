import type { Agent, ContextVariable } from './agent.js';
export type { Agent } from './agent.js';
export interface RemoteAgent extends Omit<Agent, 'commands'> {
    id: string;
    /** 发布者 */
    publisher?: string;
    /** 类型 */
    inferType?: string;
    /** 指令列表 */
    commands?: RemoteAgentCommand[];
}
export interface RemoteAgentCommand {
    id: string;
    name: string;
    description: string;
    variables?: ContextVariable[];
    /** 禁用 */
    disabled?: boolean;
}
