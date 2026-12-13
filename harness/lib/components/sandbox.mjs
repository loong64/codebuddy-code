import { createRequire as __cr } from 'node:module';const require = __cr(import.meta.url);

// lib/components/sandbox.mjs
import o from "#agent-harness-runtime";
var a = o["component-sandbox"]();
var { fileDirectoryApprovalOptionId, parseSandboxPermissionMetadata, ENABLE_LINUX_SANDBOX_CLI, readLinuxSandboxCLIOptIn } = a;
export {
  ENABLE_LINUX_SANDBOX_CLI,
  fileDirectoryApprovalOptionId,
  parseSandboxPermissionMetadata,
  readLinuxSandboxCLIOptIn
};
