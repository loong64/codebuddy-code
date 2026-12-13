import { SANDBOX_CIPHER_COMMANDS } from './center-protocol.generated.js';
export * from './center-protocol.generated.js';
export type SandboxCommandName = (typeof SANDBOX_CIPHER_COMMANDS)[keyof typeof SANDBOX_CIPHER_COMMANDS];
export type ManagerCommand = never;
export type ReverseCommand = typeof SANDBOX_CIPHER_COMMANDS.REQUEST_SENSITIVE_APPROVAL;
export type SessionCommand = Exclude<SandboxCommandName, ReverseCommand>;
export type SandboxCommand = ManagerCommand | SessionCommand | ReverseCommand;
