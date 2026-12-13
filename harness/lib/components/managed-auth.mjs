import { createRequire as __cr } from 'node:module';const require = __cr(import.meta.url);

// lib/components/managed-auth.mjs
import a from "#agent-harness-runtime";
var e = a["component-managed-auth"]();
var { createManagedAuthStores, readManagedAuth, createManagedAuthRuntime } = e;
export {
  createManagedAuthRuntime,
  createManagedAuthStores,
  readManagedAuth
};
