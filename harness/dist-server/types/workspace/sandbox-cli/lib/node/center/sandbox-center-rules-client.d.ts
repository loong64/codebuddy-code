import type { SetHttpInterceptRequest } from '../../common/center-protocol.generated.js';
import { type SandboxCenterAddCmdRulesRequest, type SandboxCenterAddFileRulesRequest, type SandboxCenterAddForbiddenProgramRequest, type SandboxCenterAddMachRulesRequest, type SandboxCenterAddNetworkRulesRequest, type SandboxCenterClient, type SandboxCenterGetRulesResponse, type SandboxCenterRemoveCmdRulesRequest, type SandboxCenterRemoveFileRulesRequest, type SandboxCenterRemoveForbiddenProgramRequest, type SandboxCenterRemoveMachRulesRequest, type SandboxCenterRemoveNetworkRulesRequest, type SandboxCenterRequestOptions, type SandboxCenterSetCmdRulesRequest, type SandboxCenterSetFileRulesRequest, type SandboxCenterSetForbiddenProgramsRequest, type SandboxCenterSetMachRulesRequest, type SandboxCenterSetNetworkRulesRequest } from './sandbox-center-client.js';
export type { HttpInterceptRuleItem, SetHttpInterceptRequest, SetRulesConfigRequest, SetRulesConfigResponse, WindowsIsolationBackend, } from '../../common/center-protocol.generated.js';
export type { SandboxCenterAddCmdRulesRequest, SandboxCenterAddFileRulesRequest, SandboxCenterAddForbiddenProgramRequest, SandboxCenterAddMachRulesRequest, SandboxCenterAddNetworkRulesRequest, SandboxCenterCmdRule, SandboxCenterFileRule, SandboxCenterGetRulesResponse, SandboxCenterMachRule, SandboxCenterNetworkRule, SandboxCenterRemoveCmdRulesRequest, SandboxCenterRemoveFileRulesRequest, SandboxCenterRemoveForbiddenProgramRequest, SandboxCenterRemoveMachRulesRequest, SandboxCenterRemoveNetworkRulesRequest, SandboxCenterSetCmdRulesRequest, SandboxCenterSetFileRulesRequest, SandboxCenterSetForbiddenProgramsRequest, SandboxCenterSetMachRulesRequest, SandboxCenterSetNetworkRulesRequest, } from './sandbox-center-client.js';
export type SandboxCenterRulesRequestOptions = Omit<SandboxCenterRequestOptions, 'sessionId'>;
export interface SandboxCenterAutoGrantFileRule {
    category?: 'auto_grant' | 'temp';
    path: string;
    isDirectory: boolean;
}
export declare function addFileRules(client: SandboxCenterClient, sessionId: string, request: SandboxCenterAddFileRulesRequest, options?: SandboxCenterRulesRequestOptions): Promise<void>;
export declare function addAutoGrantFileRule(client: SandboxCenterClient, sessionId: string, rule: SandboxCenterAutoGrantFileRule, options?: SandboxCenterRulesRequestOptions): Promise<void>;
export declare function removeFileRules(client: SandboxCenterClient, sessionId: string, request: SandboxCenterRemoveFileRulesRequest, options?: SandboxCenterRulesRequestOptions): Promise<void>;
export declare function setFileRules(client: SandboxCenterClient, sessionId: string, request: SandboxCenterSetFileRulesRequest, options?: SandboxCenterRulesRequestOptions): Promise<void>;
export declare function addNetworkRules(client: SandboxCenterClient, sessionId: string, request: SandboxCenterAddNetworkRulesRequest, options?: SandboxCenterRulesRequestOptions): Promise<void>;
export declare function removeNetworkRules(client: SandboxCenterClient, sessionId: string, request: SandboxCenterRemoveNetworkRulesRequest, options?: SandboxCenterRulesRequestOptions): Promise<void>;
export declare function setNetworkRules(client: SandboxCenterClient, sessionId: string, request: SandboxCenterSetNetworkRulesRequest, options?: SandboxCenterRulesRequestOptions): Promise<void>;
export declare function addMachRules(client: SandboxCenterClient, sessionId: string, request: SandboxCenterAddMachRulesRequest, options?: SandboxCenterRulesRequestOptions): Promise<void>;
export declare function removeMachRules(client: SandboxCenterClient, sessionId: string, request: SandboxCenterRemoveMachRulesRequest, options?: SandboxCenterRulesRequestOptions): Promise<void>;
export declare function setMachRules(client: SandboxCenterClient, sessionId: string, request: SandboxCenterSetMachRulesRequest, options?: SandboxCenterRulesRequestOptions): Promise<void>;
export declare function addCmdRules(client: SandboxCenterClient, sessionId: string, request: SandboxCenterAddCmdRulesRequest, options?: SandboxCenterRulesRequestOptions): Promise<void>;
export declare function removeCmdRules(client: SandboxCenterClient, sessionId: string, request: SandboxCenterRemoveCmdRulesRequest, options?: SandboxCenterRulesRequestOptions): Promise<void>;
export declare function setCmdRules(client: SandboxCenterClient, sessionId: string, request: SandboxCenterSetCmdRulesRequest, options?: SandboxCenterRulesRequestOptions): Promise<void>;
export declare function addForbiddenProgram(client: SandboxCenterClient, sessionId: string, request: SandboxCenterAddForbiddenProgramRequest, options?: SandboxCenterRulesRequestOptions): Promise<void>;
export declare function removeForbiddenPrograms(client: SandboxCenterClient, sessionId: string, request: SandboxCenterRemoveForbiddenProgramRequest, options?: SandboxCenterRulesRequestOptions): Promise<void>;
export declare function setForbiddenPrograms(client: SandboxCenterClient, sessionId: string, request: SandboxCenterSetForbiddenProgramsRequest, options?: SandboxCenterRulesRequestOptions): Promise<void>;
export declare function getRules(client: SandboxCenterClient, sessionId: string, options?: SandboxCenterRulesRequestOptions): Promise<SandboxCenterGetRulesResponse>;
export declare function setHttpIntercept(client: SandboxCenterClient, sessionId: string, request: SetHttpInterceptRequest, options?: SandboxCenterRulesRequestOptions): Promise<void>;
export declare const SANDBOX_RULES_RECORD_CREATED_FILE_FEATURE = "sandbox.rules.record-created-file";
/** 登记当前会话新建文件/目录（与写前备份开关解耦；老 Center 静默跳过返回 false）。 */
export declare function recordCreatedFile(client: SandboxCenterClient, sessionId: string, targetPath: string, options?: SandboxCenterRulesRequestOptions): Promise<boolean>;
