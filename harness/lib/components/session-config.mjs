import { createRequire as __cr } from 'node:module';const require = __cr(import.meta.url);

// lib/components/session-config.mjs
import o from "#agent-harness-runtime";
var e = o["component-session-config"]();
var { isLinuxSandboxCLIInstalled, projectSessionContextSize, createSessionConfigProjector, projectSessionConfig } = e;
export {
  createSessionConfigProjector,
  isLinuxSandboxCLIInstalled,
  projectSessionConfig,
  projectSessionContextSize
};
