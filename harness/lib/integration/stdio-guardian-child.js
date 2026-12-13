import { createRequire as __cr } from 'node:module';const require = __cr(import.meta.url);

// lib/integration/stdio-guardian-child.js
import { writeSync as O } from "node:fs";
import { setTimeout as S2 } from "node:timers/promises";

// lib/runtime/posix-process-snapshot.js
import { readdir as b, readFile as S } from "node:fs/promises";
import { createRequire as N } from "node:module";
import f from "node:path";

// lib/runtime/private-runtime-role.js
var E = Object.defineProperty;
var n = (e2, d2) => E(e2, "name", { value: d2, configurable: true });
var AGENT_HARNESS_PRIVATE_RUNTIME_ROLE = Object.freeze({ codebuddy: "--agent-harness-private-codebuddy", processGroupAnchor: "--agent-harness-private-process-group-anchor", resource: "--agent-harness-private-resource", stdioGuardian: "--agent-harness-private-stdio-guardian" });
var AGENT_HARNESS_EMBEDDED_CODEBUDDY_LOADER = Symbol.for("codebuddy.ai/agent-harness/embedded-codebuddy-loader");
var AGENT_HARNESS_EMBEDDED_CODEBUDDY_RUNTIME = Symbol.for("codebuddy.ai/agent-harness/embedded-codebuddy-runtime");
var AGENT_HARNESS_EMBEDDED_NODE_PTY_LOADER = Symbol.for("codebuddy.ai/agent-harness/embedded-node-pty-loader");
var o = Symbol.for("codebuddy.ai/agent-harness/embedded-agent-server");
function installEmbeddedAgentServerLoader(e2) {
  const d2 = globalThis;
  if (d2[o] !== void 0) throw new Error("Embedded Agent server already installed");
  d2[o] = e2;
}
n(installEmbeddedAgentServerLoader, "installEmbeddedAgentServerLoader");
async function loadAgentServerModule() {
  const e2 = globalThis[o];
  return typeof e2 == "function" ? e2() : import("#agent-harness-codebuddy/server");
}
n(loadAgentServerModule, "loadAgentServerModule");
function isAgentHarnessStandaloneBinary() {
  return typeof AGENT_HARNESS_PACKAGE_TYPE == "string" && AGENT_HARNESS_PACKAGE_TYPE === "binary";
}
n(isAgentHarnessStandaloneBinary, "isAgentHarnessStandaloneBinary");
function installEmbeddedCodeBuddyLoader(e2) {
  const d2 = globalThis;
  if (d2[AGENT_HARNESS_EMBEDDED_CODEBUDDY_LOADER] !== void 0) throw new Error("Embedded CodeBuddy loader is already installed");
  d2[AGENT_HARNESS_EMBEDDED_CODEBUDDY_LOADER] = e2;
}
n(installEmbeddedCodeBuddyLoader, "installEmbeddedCodeBuddyLoader");
function installEmbeddedNodePtyLoader(e2) {
  const d2 = globalThis;
  if (d2[AGENT_HARNESS_EMBEDDED_NODE_PTY_LOADER] !== void 0) throw new Error("Embedded node-pty loader is already installed");
  d2[AGENT_HARNESS_EMBEDDED_NODE_PTY_LOADER] = e2;
}
n(installEmbeddedNodePtyLoader, "installEmbeddedNodePtyLoader");
function installEmbeddedCodeBuddyRuntime(e2) {
  const d2 = globalThis;
  if (d2[AGENT_HARNESS_EMBEDDED_CODEBUDDY_RUNTIME] !== void 0) throw new Error("Embedded CodeBuddy runtime is already installed");
  d2[AGENT_HARNESS_EMBEDDED_CODEBUDDY_RUNTIME] = Object.freeze({ ...e2 });
}
n(installEmbeddedCodeBuddyRuntime, "installEmbeddedCodeBuddyRuntime");
function resolveEmbeddedCodeBuddyLoader() {
  const e2 = globalThis[AGENT_HARNESS_EMBEDDED_CODEBUDDY_LOADER];
  return typeof e2 == "function" ? e2 : void 0;
}
n(resolveEmbeddedCodeBuddyLoader, "resolveEmbeddedCodeBuddyLoader");
function resolveEmbeddedCodeBuddyRuntime() {
  const e2 = globalThis[AGENT_HARNESS_EMBEDDED_CODEBUDDY_RUNTIME];
  if (!(typeof e2 != "object" || e2 === null || !("binPath" in e2) || typeof e2.binPath != "string" || !("packageJsonPath" in e2) || typeof e2.packageJsonPath != "string" || !("version" in e2) || typeof e2.version != "string")) return e2;
}
n(resolveEmbeddedCodeBuddyRuntime, "resolveEmbeddedCodeBuddyRuntime");
function createPrivateRuntimeLaunchSpec({ args: e2 = [], currentExecutable: d2 = process.execPath, entryPath: t2, nodeRuntime: a, role: i, standaloneBinary: s4 = isAgentHarnessStandaloneBinary() }) {
  const r = s4;
  return Object.freeze({ args: Object.freeze(r ? [i, ...e2] : [t2, ...e2]), command: r ? d2 : a.executable });
}
n(createPrivateRuntimeLaunchSpec, "createPrivateRuntimeLaunchSpec");

// lib/runtime/process-tree.js
var d = Object.defineProperty;
var n2 = (e2, t2) => d(e2, "name", { value: t2, configurable: true });
function isMissingProcess(e2) {
  return e2 instanceof Error && "code" in e2 && e2.code === "ESRCH";
}
n2(isMissingProcess, "isMissingProcess");
function processExists(e2) {
  try {
    return process.kill(e2, 0), true;
  } catch (t2) {
    return !isMissingProcess(t2);
  }
}
n2(processExists, "processExists");
function processGroupExists(e2) {
  try {
    return process.kill(-e2, 0), true;
  } catch (t2) {
    return !isMissingProcess(t2);
  }
}
n2(processGroupExists, "processGroupExists");
function collectPosixOwnedProcessIds(e2, t2, c, i = t2) {
  const s4 = /* @__PURE__ */ new Set([t2]);
  let o5 = true;
  for (; o5; ) {
    o5 = false;
    for (const r of e2) r.pid !== c && r.pid > 0 && r.parentPid >= 0 && r.ownershipId >= 0 && !s4.has(r.pid) && (r.ownershipId === i || s4.has(r.parentPid)) && (s4.add(r.pid), o5 = true);
  }
  return s4.delete(t2), [...s4].sort((r, p2) => r - p2);
}
n2(collectPosixOwnedProcessIds, "collectPosixOwnedProcessIds");

// lib/runtime/posix-process-snapshot.js
var E2 = Object.defineProperty;
var o2 = (e2, r) => E2(e2, "name", { value: r, configurable: true });
var l = 65536;
var D = 32;
var v = N(import.meta.filename);
function h(e2, r) {
  if (!Number.isSafeInteger(e2) || e2 <= 0 || e2 > 2147483647) throw new TypeError(`${r} must be a positive 32-bit PID`);
}
o2(h, "assertPositivePid");
function R(e2) {
  return e2 instanceof Error && "code" in e2 ? String(e2.code) : void 0;
}
o2(R, "errorCode");
function _(e2) {
  const r = R(e2);
  return r === "ENOENT" || r === "ESRCH";
}
o2(_, "isVanishedProcEntry");
function P(e2) {
  if (Date.now() >= e2) throw new Error("POSIX process snapshot deadline expired");
}
o2(P, "assertWithinDeadline");
async function A(e2, r) {
  if (!Number.isFinite(r) || r <= 0) throw e2.catch(() => {
  }), new Error("POSIX process snapshot deadline expired");
  let s4;
  try {
    return await Promise.race([e2, new Promise((t2, n4) => {
      s4 = setTimeout(() => {
        n4(new Error("POSIX process snapshot deadline expired"));
      }, r);
    })]);
  } finally {
    s4 && clearTimeout(s4);
  }
}
o2(A, "settleWithin");
function parseLinuxProcStat(e2, r) {
  const s4 = r.lastIndexOf(")"), t2 = r.indexOf("(");
  if (t2 <= 0 || s4 <= t2) throw new Error(`Malformed /proc/${e2}/stat`);
  const n4 = Number(r.slice(0, t2).trim()), i = r.slice(s4 + 1).trim().split(/\s+/), c = Number(i[1]), d2 = Number(i[3]);
  if (n4 !== e2 || !Number.isSafeInteger(c) || c < 0 || !Number.isSafeInteger(d2) || d2 < 0) throw new Error(`Malformed /proc/${e2}/stat`);
  return { ownershipId: d2, parentPid: c, pid: e2 };
}
o2(parseLinuxProcStat, "parseLinuxProcStat");
async function C(e2, r, s4, t2) {
  const n4 = t2.procRoot ?? "/proc", i = t2.readDirectory ?? ((a) => b(a)), c = t2.readTextFile ?? ((a) => S(a, "utf8")), d2 = t2.timeoutMs ?? 750;
  if (!Number.isFinite(d2) || d2 <= 0) throw new Error("POSIX process snapshot deadline expired");
  const w = Date.now() + d2, g = await i(n4);
  P(w);
  const u = g.filter((a) => /^[1-9]\d*$/.test(a)).map(Number).filter((a) => Number.isSafeInteger(a) && a <= 2147483647);
  if (u.length > l) throw new Error(`Linux process snapshot exceeds ${l} processes`);
  const I = [];
  let m2 = 0;
  const x3 = o2(async () => {
    for (; m2 < u.length; ) {
      P(w);
      const a = u[m2];
      m2 += 1;
      try {
        const p2 = await c(f.join(n4, String(a), "stat"));
        I.push(parseLinuxProcStat(a, p2));
      } catch (p2) {
        if (!_(p2)) throw p2;
      }
    }
  }, "worker");
  return await Promise.all(Array.from({ length: Math.min(D, u.length) }, x3)), P(w), collectPosixOwnedProcessIds(I, e2, s4, r);
}
o2(C, "captureLinuxProcessIds");
function resolveDarwinProcessSnapshotAddonPath(e2 = process.arch, r = isAgentHarnessStandaloneBinary() ? f.dirname(f.dirname(process.execPath)) : f.resolve(import.meta.dirname, "../..")) {
  if (e2 !== "arm64" && e2 !== "x64") throw new Error(`Darwin process snapshots do not support architecture ${e2}`);
  return f.join(r, "bin", "native", `darwin-${e2}`, "process-snapshot.node");
}
o2(resolveDarwinProcessSnapshotAddonPath, "resolveDarwinProcessSnapshotAddonPath");
function M(e2) {
  if (e2.darwinBinding) return e2.darwinBinding;
  const r = v(resolveDarwinProcessSnapshotAddonPath(process.arch, e2.packageRoot));
  if (typeof r != "object" || r === null || !("captureOwnedProcessIds" in r) || typeof r.captureOwnedProcessIds != "function") throw new Error("Darwin process snapshot binding has an invalid API");
  return r;
}
o2(M, "loadDarwinProcessSnapshotBinding");
function $(e2, r, s4) {
  if (!Array.isArray(e2) || e2.length > l) throw new Error("Darwin process snapshot binding returned invalid data");
  const t2 = /* @__PURE__ */ new Set();
  for (const n4 of e2) {
    if (!Number.isSafeInteger(n4) || n4 <= 0 || n4 > 2147483647) throw new Error("Darwin process snapshot binding returned an invalid PID");
    n4 !== r && n4 !== s4 && t2.add(n4);
  }
  return [...t2].sort((n4, i) => n4 - i);
}
o2($, "validateNativeProcessIds");
async function capturePosixOwnedProcessIds(e2, r, s4 = {}) {
  h(e2, "rootPid");
  const t2 = s4.excludedPid ?? process.pid, n4 = s4.ownershipId ?? e2, i = s4.timeoutMs ?? 750;
  if (h(t2, "excludedPid"), h(n4, "ownershipId"), !Number.isSafeInteger(i) || i <= 0 || i > 2147483647) throw new RangeError("timeoutMs must be a positive 32-bit integer");
  if (r === "linux") return A(C(e2, n4, t2, s4), i);
  if (r === "darwin") {
    const c = M(s4);
    return $(c.captureOwnedProcessIds(e2, n4, t2, i), e2, t2);
  }
  throw new Error(`POSIX process snapshots are unsupported on ${r}`);
}
o2(capturePosixOwnedProcessIds, "capturePosixOwnedProcessIds");

// lib/integration/stdio-guardian-capture.js
var s = Object.defineProperty;
var n3 = (r, e2) => s(r, "name", { value: e2, configurable: true });
var StdioGuardianCaptureScheduler = class {
  static {
    n3(this, "StdioGuardianCaptureScheduler");
  }
  constructor() {
    this.captureTail = Promise.resolve(), this.closing = false;
  }
  get isClosing() {
    return this.closing;
  }
  capturePeriodic(e2) {
    if (this.closing) return Promise.resolve(false);
    if (this.periodicCapture) return this.periodicCapture;
    const t2 = this.enqueue(e2).finally(() => {
      this.periodicCapture === t2 && (this.periodicCapture = void 0);
    });
    return this.periodicCapture = t2, t2;
  }
  captureRequired(e2) {
    return this.closing ? Promise.resolve("closing") : this.enqueue(e2).then((i) => this.closing ? "closing" : i ? "captured" : "failed", (i) => {
      if (this.closing) return "closing";
      throw i;
    });
  }
  beginCleanup() {
    return this.closing = true, this.captureTail;
  }
  enqueue(e2) {
    const i = this.captureTail.then(e2);
    return this.captureTail = i.then(() => {
    }, () => {
    }), i;
  }
};

// lib/integration/stdio-guardian-cleanup.js
var M2 = Object.defineProperty;
var s2 = (e2, r) => M2(e2, "name", { value: r, configurable: true });
var StdioGuardianProcessGroupSignalError = class extends Error {
  static {
    s2(this, "StdioGuardianProcessGroupSignalError");
  }
  constructor(r, n4) {
    super(`Failed to signal the owned process group during ${r}`), this.stage = r, this.cause = n4, this._tag = "StdioGuardianProcessGroupSignalError", this.name = this._tag;
  }
};
function x(e2) {
  return typeof e2 == "object" && e2 !== null && "code" in e2 && typeof e2.code == "string" ? e2.code : void 0;
}
s2(x, "errorCode");
function h2(e2, r, n4) {
  try {
    return e2.signal(-r, n4), "signaled";
  } catch (t2) {
    if (isMissingProcess(t2)) return "missing";
    if (x(t2) === "EPERM") return "permission_denied";
    throw new StdioGuardianProcessGroupSignalError(n4 === "SIGTERM" ? "term_group" : "kill_group", t2);
  }
}
s2(h2, "signalProcessGroup");
function p(e2, r, n4) {
  let t2 = true;
  for (const c of r) {
    if (!e2.processExists(c)) {
      r.delete(c);
      continue;
    }
    try {
      e2.signal(c, n4);
    } catch (u) {
      isMissingProcess(u) ? r.delete(c) : t2 = false;
    }
  }
  return t2;
}
s2(p, "signalKnownProcesses");
function G(e2, r) {
  let n4 = false;
  for (const t2 of r) e2.processExists(t2) ? n4 = true : r.delete(t2);
  return n4;
}
s2(G, "knownProcessesExist");
async function E3(e2, r, n4, t2, c) {
  try {
    for (const u of await e2.captureOwnedProcessIds(r, n4, c)) t2.add(u);
    return true;
  } catch {
    return false;
  }
}
s2(E3, "captureInto");
function y(e2, r) {
  return e2 ? r ? "clean" : "known_process_signal_failed" : "ancestry_capture_failed";
}
s2(y, "cleanupOutcome");
async function cleanStdioGuardianProcessGroup(e2, r, n4, t2) {
  if (r === void 0) return "clean";
  const u = t2.now() + e2.termTimeoutMs, d2 = u + e2.killTimeoutMs;
  let o5 = false;
  const a = s2(() => o5 ? false : t2.processGroupExists(e2.targetProcessGroupId) ? true : (o5 = true, false), "ownedGroupExists"), _3 = s2((g) => {
    if (o5) return "missing";
    const f2 = h2(t2, e2.targetProcessGroupId, g);
    return f2 === "missing" && (o5 = true), f2;
  }, "signalOwnedGroup");
  let l2 = true;
  e2.containmentMode === "process-tree" && (t2.processExists(r) || a()) && (l2 = await E3(t2, r, e2.targetProcessGroupId, n4, u));
  let i = true;
  const S3 = _3("SIGTERM");
  for (i = p(t2, n4, "SIGTERM") && i; t2.now() < u; ) {
    if (!a() && !G(t2, n4)) return y(l2, i);
    await t2.delay(Math.min(e2.pollIntervalMs, Math.max(0, u - t2.now())));
  }
  e2.containmentMode === "process-tree" && (t2.processExists(r) || a()) && (l2 = await E3(t2, r, e2.targetProcessGroupId, n4, d2) && l2), S3 !== "permission_denied" && _3("SIGKILL");
  const m2 = new Set(n4);
  if (i = p(t2, n4, "SIGKILL") && i, !l2) return "ancestry_capture_failed";
  if (!i) return "known_process_signal_failed";
  for (; t2.now() < d2; ) {
    const g = a(), f2 = G(t2, m2);
    if (!g && !f2) return "clean";
    await t2.delay(Math.min(e2.pollIntervalMs, Math.max(0, d2 - t2.now())));
  }
  return a() || G(t2, m2) ? "post_kill_proof_failed" : "clean";
}
s2(cleanStdioGuardianProcessGroup, "cleanStdioGuardianProcessGroup");
function failClosedStdioGuardianProcessGroup(e2, r, n4, t2) {
  if (r) {
    try {
      t2.signal(-e2, "SIGKILL");
    } catch {
    }
    p(t2, n4, "SIGKILL");
  }
}
s2(failClosedStdioGuardianProcessGroup, "failClosedStdioGuardianProcessGroup");
function stdioGuardianCleanupFailureDiagnostic(e2) {
  const r = e2 instanceof StdioGuardianProcessGroupSignalError ? e2.stage : "unknown", n4 = e2 instanceof StdioGuardianProcessGroupSignalError ? e2.cause : e2, t2 = x(n4);
  return `cleanup_exception stage=${r} error_code=${t2 && /^[A-Z0-9_]+$/.test(t2) ? t2 : "unknown"}`;
}
s2(stdioGuardianCleanupFailureDiagnostic, "stdioGuardianCleanupFailureDiagnostic");

// lib/integration/stdio-guardian-exit.js
var T = Object.defineProperty;
var _2 = (I, A2) => T(I, "name", { value: A2, configurable: true });
var STDIO_GUARDIAN_EXIT_INVALID_CONFIGURATION = 64;
var STDIO_GUARDIAN_EXIT_TARGET_MISSING = 65;
var STDIO_GUARDIAN_EXIT_ANCHOR_UNAVAILABLE_CLEAN = 66;
var STDIO_GUARDIAN_EXIT_ANCESTRY_CAPTURE_FAILED = 70;
var STDIO_GUARDIAN_EXIT_KNOWN_PROCESS_SIGNAL_FAILED = 71;
var STDIO_GUARDIAN_EXIT_INTERNAL_FAILURE = 72;
var STDIO_GUARDIAN_EXIT_POST_KILL_PROOF_FAILED = 73;
function isStdioGuardianContainmentSafeExit(I) {
  return I.signal === null && (I.code === 0 || I.code === 66);
}
_2(isStdioGuardianContainmentSafeExit, "isStdioGuardianContainmentSafeExit");
function isStdioGuardianRecoverableStartupExit(I) {
  return I.signal === null && I.code === 65;
}
_2(isStdioGuardianRecoverableStartupExit, "isStdioGuardianRecoverableStartupExit");
function stdioGuardianExitStage(I) {
  return I.code === 70 ? "ancestry capture failed" : I.code === 71 ? "known-process signal failed" : I.code === 72 ? "internal guardian failure" : I.code === 73 ? "post-KILL exact-PID proof failed" : "unknown guardian failure";
}
_2(stdioGuardianExitStage, "stdioGuardianExitStage");

// lib/integration/stdio-guardian-protocol.js
var s3 = Object.defineProperty;
var o3 = (r, n4) => s3(r, "name", { value: n4, configurable: true });
var STDIO_MCP_GUARDIAN_PROTOCOL_VERSION = 2;
var STDIO_MCP_GUARDIAN_MAX_HANDSHAKE_BYTES = 4096;
function t(r) {
  return typeof r == "number" && Number.isSafeInteger(r) && r > 0;
}
o3(t, "isPositiveProcessId");
function e(r) {
  return r === "identity_only" || r === "required";
}
o3(e, "isSnapshotMode");
function isStdioMcpGuardianReady(r) {
  if (typeof r != "object" || r === null || Array.isArray(r)) return false;
  const n4 = r;
  return Object.keys(n4).length === 4 && n4.type === "ready" && n4.protocolVersion === 2 && t(n4.guardianPid) && t(n4.targetProcessGroupId);
}
o3(isStdioMcpGuardianReady, "isStdioMcpGuardianReady");
function isStdioMcpGuardianAnchorBind(r) {
  if (typeof r != "object" || r === null || Array.isArray(r)) return false;
  const n4 = r;
  return Object.keys(n4).length === 3 && n4.type === "anchor_bind" && t(n4.anchorPid) && e(n4.snapshotMode);
}
o3(isStdioMcpGuardianAnchorBind, "isStdioMcpGuardianAnchorBind");
function isStdioMcpGuardianAnchorBindTransition(r, n4, i) {
  return (r.snapshotMode !== "identity_only" || r.anchorPid === i) && (n4 === void 0 || r.anchorPid === n4 && r.snapshotMode === "required");
}
o3(isStdioMcpGuardianAnchorBindTransition, "isStdioMcpGuardianAnchorBindTransition");
function isStdioMcpGuardianAnchorBound(r) {
  if (typeof r != "object" || r === null || Array.isArray(r)) return false;
  const n4 = r;
  return Object.keys(n4).length === 4 && n4.type === "anchor_bound" && t(n4.anchorPid) && e(n4.snapshotMode) && t(n4.targetProcessGroupId);
}
o3(isStdioMcpGuardianAnchorBound, "isStdioMcpGuardianAnchorBound");

// lib/integration/stdio-guardian-child.js
var X = Object.defineProperty;
var o4 = (e2, s4) => X(e2, "name", { value: s4, configurable: true });
var Q = 1e3;
var h3 = 3;
var y2 = 25;
var U = 750;
var Z = h3 * U + (h3 - 1) * y2;
var ee = 1e3;
function T2(e2) {
  if (e2 === void 0 || !/^[1-9]\d*$/.test(e2)) return;
  const s4 = Number(e2);
  return Number.isSafeInteger(s4) ? s4 : void 0;
}
o4(T2, "parsePositiveInteger");
function ne(e2) {
  const [s4, a, u, r, d2] = e2, p2 = T2(s4), i = T2(a), I = T2(u), E4 = T2(r);
  if (!(p2 === void 0 || i === void 0 || I === void 0 || E4 === void 0 || d2 !== "process-group" && d2 !== "process-tree")) return { containmentMode: d2, killTimeoutMs: I, pollIntervalMs: E4, targetProcessGroupId: p2, termTimeoutMs: i };
}
o4(ne, "parseOptions");
function re(e2, s4, a) {
  return capturePosixOwnedProcessIds(e2, process.platform, { excludedPid: process.pid, ownershipId: s4, timeoutMs: a });
}
o4(re, "captureOwnedProcessIds");
async function x2(e2, s4, a = Date.now() + Z) {
  let u;
  for (let r = 1; r <= h3; r += 1) {
    const d2 = Math.ceil(a - Date.now());
    if (d2 <= 0) break;
    try {
      return await re(e2, s4, Math.min(U, d2));
    } catch (p2) {
      if (u = p2, r < h3) {
        const i = Math.min(y2, Math.max(0, a - Date.now()));
        if (i <= 0) break;
        await S2(i);
      }
    }
  }
  throw u ?? new Error("POSIX process snapshot deadline expired");
}
o4(x2, "captureOwnedProcessIdsReliably");
function m(e2, s4, a) {
  failClosedStdioGuardianProcessGroup(e2, s4 !== void 0, a, { processExists, signal: o4((u, r) => process.kill(u, r), "signal") });
}
o4(m, "failClosedSynchronously");
async function te() {
  const e2 = ne(process.argv.slice(2));
  if (process.platform === "win32" || e2 === void 0 || process.env.AGENT_HARNESS_PRIVATE_STDIO_GUARDIAN !== "1") {
    process.exit(STDIO_GUARDIAN_EXIT_INVALID_CONFIGURATION);
    return;
  }
  delete process.env.AGENT_HARNESS_PRIVATE_STDIO_GUARDIAN;
  const s4 = Date.now() + ee;
  for (; !processGroupExists(e2.targetProcessGroupId); ) {
    if (Date.now() >= s4) {
      process.exit(STDIO_GUARDIAN_EXIT_TARGET_MISSING);
      return;
    }
    await S2(Math.min(e2.pollIntervalMs, s4 - Date.now()));
  }
  let a, u, r, d2 = "";
  const p2 = /* @__PURE__ */ new Set(), i = new StdioGuardianCaptureScheduler();
  let I = 0;
  const E4 = o4(async (t2) => {
    if (e2.containmentMode === "process-group") return true;
    try {
      const c = await x2(t2, e2.targetProcessGroupId);
      p2.clear();
      for (const n4 of c) p2.add(n4);
      return true;
    } catch {
      return false;
    } finally {
      I = Date.now() + Q;
    }
  }, "captureKnownProcessIds"), w = o4(() => {
    u && (clearInterval(u), u = void 0);
  }, "stopMonitor"), A2 = o4((t2) => {
    try {
      O(2, `guardian_reason=${t2}
`);
    } catch {
    }
  }, "writeDiagnostic"), _3 = o4((t2) => {
    A2(t2), m(e2.targetProcessGroupId, r, p2), process.exit(STDIO_GUARDIAN_EXIT_INTERNAL_FAILURE);
  }, "failInternal"), l2 = o4((t2 = 0, c) => {
    if (a) return a;
    c !== void 0 && A2(c), w();
    const n4 = i.beginCleanup();
    return a = (async () => {
      await n4;
      const f2 = await cleanStdioGuardianProcessGroup(e2, r, p2, { captureOwnedProcessIds: x2, delay: S2, now: Date.now, processExists, processGroupExists, signal: o4((b2, k) => process.kill(b2, k), "signal") });
      process.exit(f2 === "clean" ? t2 : f2 === "ancestry_capture_failed" ? STDIO_GUARDIAN_EXIT_ANCESTRY_CAPTURE_FAILED : f2 === "known_process_signal_failed" ? STDIO_GUARDIAN_EXIT_KNOWN_PROCESS_SIGNAL_FAILED : STDIO_GUARDIAN_EXIT_POST_KILL_PROOF_FAILED);
    })().catch((f2) => {
      _3(stdioGuardianCleanupFailureDiagnostic(f2));
    }), a;
  }, "cleanup"), G2 = o4((t2, c) => {
    i.isClosing || process.stdout.write(`${JSON.stringify({ anchorPid: t2, snapshotMode: c, targetProcessGroupId: e2.targetProcessGroupId, type: "anchor_bound" })}
`, (n4) => {
      !n4 || i.isClosing || _3("anchor_ack_write_failed");
    });
  }, "acknowledgeAnchor");
  process.once("uncaughtException", () => {
    _3("uncaught_exception");
  }), process.once("unhandledRejection", () => {
    _3("unhandled_rejection");
  }), process.once("SIGINT", () => {
    l2().catch(() => {
    });
  }), process.once("SIGHUP", () => {
    l2().catch(() => {
    });
  }), process.once("SIGTERM", () => {
    l2().catch(() => {
    });
  }), process.stdin.setEncoding("utf8");
  let D2 = Promise.resolve();
  const v2 = o4(async (t2) => {
    if (i.isClosing) return;
    let c;
    try {
      c = JSON.parse(t2);
    } catch {
      _3("malformed_anchor_json");
    }
    isStdioMcpGuardianAnchorBind(c) || _3("invalid_anchor_message");
    const n4 = c;
    if (isStdioMcpGuardianAnchorBindTransition(n4, r, e2.targetProcessGroupId) || _3("invalid_anchor_transition"), !processExists(n4.anchorPid)) {
      await l2(STDIO_GUARDIAN_EXIT_ANCHOR_UNAVAILABLE_CLEAN, "anchor_unavailable_before_ack");
      return;
    }
    if (r = n4.anchorPid, n4.snapshotMode === "identity_only") {
      G2(n4.anchorPid, n4.snapshotMode);
      return;
    }
    const f2 = await i.captureRequired(() => E4(n4.anchorPid));
    if (!(f2 === "closing" || i.isClosing)) {
      if (f2 === "failed") {
        A2("required_capture_failed"), m(e2.targetProcessGroupId, r, p2), process.exit(STDIO_GUARDIAN_EXIT_ANCESTRY_CAPTURE_FAILED);
        return;
      }
      if (!processExists(n4.anchorPid)) {
        await l2(STDIO_GUARDIAN_EXIT_ANCHOR_UNAVAILABLE_CLEAN, "anchor_unavailable_after_capture");
        return;
      }
      G2(n4.anchorPid, n4.snapshotMode);
    }
  }, "processAnchorLine");
  process.stdin.on("data", (t2) => {
    if (!i.isClosing) {
      for (d2 += t2; ; ) {
        const c = d2.indexOf(`
`);
        if (c < 0) break;
        const n4 = d2.slice(0, c);
        d2 = d2.slice(c + 1), Buffer.byteLength(n4, "utf8") > STDIO_MCP_GUARDIAN_MAX_HANDSHAKE_BYTES && _3("oversized_anchor_frame"), D2 = D2.then(() => v2(n4)).catch(() => {
          i.isClosing || _3("anchor_processing_exception");
        });
      }
      Buffer.byteLength(d2, "utf8") > STDIO_MCP_GUARDIAN_MAX_HANDSHAKE_BYTES && _3("oversized_anchor_frame");
    }
  }), process.stdin.once("end", () => {
    l2().catch(() => {
    });
  }), process.stdin.once("close", () => {
    l2().catch(() => {
    });
  }), process.stdin.once("error", () => {
    l2().catch(() => {
    });
  }), process.stdin.resume(), u = setInterval(() => {
    if (r === void 0 && !processGroupExists(e2.targetProcessGroupId)) w(), process.exit(0);
    else if (r !== void 0 && !processExists(r)) l2(STDIO_GUARDIAN_EXIT_ANCHOR_UNAVAILABLE_CLEAN, "anchor_unavailable_during_monitor").catch(() => {
    });
    else if (r !== void 0 && Date.now() >= I) {
      const t2 = r;
      i.capturePeriodic(() => E4(t2)).catch(() => {
      });
    }
  }, e2.pollIntervalMs);
  const L = { guardianPid: process.pid, protocolVersion: STDIO_MCP_GUARDIAN_PROTOCOL_VERSION, targetProcessGroupId: e2.targetProcessGroupId, type: "ready" };
  process.stdout.write(`${JSON.stringify(L)}
`, (t2) => {
    t2 && _3("ready_write_failed");
  });
}
o4(te, "runGuardianChild"), te().catch(() => {
  try {
    O(2, `guardian_reason=top_level_exception
`);
  } catch {
  }
  const e2 = T2(process.argv[2]);
  e2 !== void 0 && m(e2, void 0, /* @__PURE__ */ new Set()), process.exit(STDIO_GUARDIAN_EXIT_INTERNAL_FAILURE);
});
