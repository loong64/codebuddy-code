import { createRequire as __cr } from 'node:module';const require = __cr(import.meta.url);

// lib/runtime/posix-process-group-anchor-child.js
import { spawn as _ } from "node:child_process";
import { setTimeout as E } from "node:timers/promises";

// lib/internal/errors.js
var t = Object.defineProperty;
var r = (n3, o) => t(n3, "name", { value: o, configurable: true });
function normalizeError(n3) {
  return n3 instanceof Error ? n3 : new Error(String(n3));
}
r(normalizeError, "normalizeError");

// lib/internal/guards.js
var s = Object.defineProperty;
var r2 = (e, t4) => s(e, "name", { value: t4, configurable: true });
function isRecord(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
r2(isRecord, "isRecord");
function deepFreeze(e) {
  if (e !== null && typeof e == "object" && !Object.isFrozen(e)) {
    for (const t4 of Object.values(e)) deepFreeze(t4);
    Object.freeze(e);
  }
  return e;
}
r2(deepFreeze, "deepFreeze");
function hasExactKeys(e, t4, o = []) {
  const c2 = /* @__PURE__ */ new Set([...t4, ...o]);
  return t4.every((n3) => Object.hasOwn(e, n3)) && Object.keys(e).every((n3) => c2.has(n3));
}
r2(hasExactKeys, "hasExactKeys");

// lib/runtime/posix-process-group-anchor-protocol.js
var i = Object.defineProperty;
var t2 = (e, r3) => i(e, "name", { value: r3, configurable: true });
var PROCESS_GROUP_ANCHOR_PROTOCOL_VERSION = 1;
function n(e) {
  return Number.isSafeInteger(e) && e > 0;
}
t2(n, "isPositiveInteger");
function c(e) {
  return Number.isSafeInteger(e) && e >= 0;
}
t2(c, "isNonNegativeInteger");
function g(e) {
  return Array.isArray(e) && e.every((r3) => typeof r3 == "string");
}
t2(g, "isStringArray");
function d(e) {
  return isRecord(e) && Object.values(e).every((r3) => r3 === void 0 || typeof r3 == "string");
}
t2(d, "isProcessEnvironment");
function isProcessGroupAnchorLaunch(e) {
  if (!isRecord(e) || !isRecord(e.spec)) return false;
  const r3 = e.spec;
  return Object.keys(e).length === 4 && e.type === "launch" && n(e.ownerFallbackKillMs) && c(e.targetStartedAckDelayMs) && Object.keys(r3).every((s2) => s2 === "args" || s2 === "command" || s2 === "cwd" || s2 === "env") && typeof r3.command == "string" && r3.command.length > 0 && g(r3.args) && (r3.cwd === void 0 || typeof r3.cwd == "string") && d(r3.env);
}
t2(isProcessGroupAnchorLaunch, "isProcessGroupAnchorLaunch");
function isProcessGroupAnchorMessage(e) {
  if (!isRecord(e)) return false;
  switch (e.type) {
    case "owner_ready":
      return Object.keys(e).length === 3 && e.protocolVersion === PROCESS_GROUP_ANCHOR_PROTOCOL_VERSION && n(e.ownerPid);
    case "target_started":
      return Object.keys(e).length === 3 && n(e.ownerPid) && n(e.targetPid);
    case "target_exit":
      return Object.keys(e).length === 5 && n(e.ownerPid) && n(e.targetPid) && (e.code === null || Number.isSafeInteger(e.code) && e.code >= 0) && (e.signal === null || typeof e.signal == "string");
    case "failed":
      return Object.keys(e).length === 3 && typeof e.message == "string" && e.message.length > 0 && n(e.ownerPid);
    default:
      return false;
  }
}
t2(isProcessGroupAnchorMessage, "isProcessGroupAnchorMessage");

// lib/runtime/posix-process-group-anchor-child.js
var f = Object.defineProperty;
var n2 = (r3, o) => f(r3, "name", { value: o, configurable: true });
var d2 = 64;
var l = 69;
var i2 = 72;
function t3(r3) {
  return !process.connected || !process.send ? Promise.reject(new Error("Harness anchor lease is already closed")) : new Promise((o, e) => {
    process.send(r3, (s2) => {
      s2 ? e(s2) : o();
    });
  });
}
n2(t3, "sendMessage");
async function h() {
  if (process.platform === "win32" || process.env.AGENT_HARNESS_PRIVATE_PARENT_DEATH_OWNER !== "1" || !process.send) {
    process.exit(d2);
    return;
  }
  delete process.env.AGENT_HARNESS_PRIVATE_PARENT_DEATH_OWNER;
  let r3 = false;
  process.once("uncaughtException", () => process.exit(i2)), process.once("unhandledRejection", () => process.exit(i2)), process.once("disconnect", () => {
    if (!r3) {
      process.exit(0);
      return;
    }
    setTimeout(() => {
      try {
        process.kill(-process.pid, "SIGKILL");
      } catch {
        process.kill(process.pid, "SIGKILL");
      }
    }, o).unref();
  });
  let o = 15e3;
  process.on("message", (e) => {
    if (r3 || !isProcessGroupAnchorLaunch(e)) {
      process.exit(d2);
      return;
    }
    r3 = true, o = e.ownerFallbackKillMs, setInterval(() => {
    }, 1e3);
    let s2;
    try {
      s2 = _(e.spec.command, [...e.spec.args], { cwd: e.spec.cwd, detached: false, env: e.spec.env, stdio: ["inherit", "inherit", "inherit"], windowsHide: true });
    } catch (c2) {
      t3({ message: normalizeError(c2).message, ownerPid: process.pid, type: "failed" }).catch(() => {
      }).finally(() => {
        process.exit(l);
      });
      return;
    }
    if (!s2.pid) {
      t3({ message: "CodeBuddy contained target did not expose a PID", ownerPid: process.pid, type: "failed" }).catch(() => {
      }).finally(() => {
        process.exit(l);
      });
      return;
    }
    const p = s2.pid;
    s2.once("error", (c2) => {
      t3({ message: normalizeError(c2).message, ownerPid: process.pid, type: "failed" }).catch(() => {
      });
    }), s2.once("exit", (c2, u) => {
      t3({ code: c2, ownerPid: process.pid, signal: u, targetPid: p, type: "target_exit" }).catch(() => {
      });
    }), (async () => {
      e.targetStartedAckDelayMs > 0 && await E(e.targetStartedAckDelayMs), await t3({ ownerPid: process.pid, targetPid: p, type: "target_started" });
    })().catch(() => {
    });
  }), await t3({ ownerPid: process.pid, protocolVersion: PROCESS_GROUP_ANCHOR_PROTOCOL_VERSION, type: "owner_ready" }).catch(() => {
  });
}
n2(h, "runProcessGroupAnchor"), h().catch(() => process.exit(i2));
