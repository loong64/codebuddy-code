import { createRequire as __cr } from 'node:module';const require = __cr(import.meta.url);

// lib/components/http.mjs
import t from "#agent-harness-runtime";
var o = t["component-http"]();
var { Agent, EnvHttpProxyAgent, fetch } = o;
export {
  Agent,
  EnvHttpProxyAgent,
  fetch
};
