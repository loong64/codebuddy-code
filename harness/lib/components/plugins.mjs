import { createRequire as __cr } from 'node:module';const require = __cr(import.meta.url);

// lib/components/plugins.mjs
import n from "#agent-harness-runtime";
var t = n["component-plugins"]();
var { createPluginComponents, bindDotAgentsSkillsEnabled, setDotAgentsSkillsEnabled } = t;
export {
  bindDotAgentsSkillsEnabled,
  createPluginComponents,
  setDotAgentsSkillsEnabled
};
