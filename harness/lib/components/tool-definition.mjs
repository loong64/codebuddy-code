import { createRequire as __cr } from 'node:module';const require = __cr(import.meta.url);

// lib/components/tool-definition.mjs
var u = Object.defineProperty;
var n = (o, t) => u(o, "name", { value: t, configurable: true });
function tool(o, t, r, e) {
  return { name: o, description: t, inputSchema: r, handler: e };
}
n(tool, "tool");
export {
  tool
};
