import { createRequire as __cr } from 'node:module';const require = __cr(import.meta.url);

// lib/components/sandbox-center.mjs
import e from "#agent-harness-runtime";
var n = e["component-sandbox-center"]();
var { buildEpochCenterAddress, createSandboxCenterClient, isSandboxCenterConnectTimeoutError, SANDBOX_CENTER_IPC_ADDRESS_ENV, SANDBOX_CENTER_LIFECYCLE_COMMANDS, SANDBOX_CENTER_START_MODE_ENV, SANDBOX_RULES_COMMANDS, spawnSandboxCenter, getSandboxCenterPath, resolveShellRuntimePaths, makeApprovalServerFactory } = n;
export {
  SANDBOX_CENTER_IPC_ADDRESS_ENV,
  SANDBOX_CENTER_LIFECYCLE_COMMANDS,
  SANDBOX_CENTER_START_MODE_ENV,
  SANDBOX_RULES_COMMANDS,
  buildEpochCenterAddress,
  createSandboxCenterClient,
  getSandboxCenterPath,
  isSandboxCenterConnectTimeoutError,
  makeApprovalServerFactory,
  resolveShellRuntimePaths,
  spawnSandboxCenter
};
