import { ContextVariable } from '../context-variable-protocol.js';
export interface VCSContextVariable extends ContextVariable {
    value: {
        type: string;
        branchName: string;
        upstreamBranchName: string;
        remoteUrl: string;
        remotes: string[];
    };
}
