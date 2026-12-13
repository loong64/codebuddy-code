import { AuthenticationStartupGate } from '../../workspace/authentication/lib/common/index.js';
export declare class AgentAuthenticationStartupGate implements AuthenticationStartupGate {
    wait(): Promise<void>;
}
