import { createRequire as __cr } from 'node:module';const require = __cr(import.meta.url);

// lib/runtime/posix-process-group-anchor-child.js
import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";

// lib/internal/errors.js
function normalizeError(error) {
  return error instanceof Error ? error : new Error(String(error));
}

// lib/internal/guards.js
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// lib/runtime/posix-process-group-anchor-protocol.js
var PROCESS_GROUP_ANCHOR_PROTOCOL_VERSION = 1;
function isPositiveInteger(value) {
  return Number.isSafeInteger(value) && value > 0;
}
function isNonNegativeInteger(value) {
  return Number.isSafeInteger(value) && value >= 0;
}
function isStringArray(value) {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}
function isProcessEnvironment(value) {
  return isRecord(value) && Object.values(value).every((item) => item === void 0 || typeof item === "string");
}
function isProcessGroupAnchorLaunch(value) {
  if (!isRecord(value) || !isRecord(value.spec)) {
    return false;
  }
  const spec = value.spec;
  return Object.keys(value).length === 4 && value.type === "launch" && isPositiveInteger(value.ownerFallbackKillMs) && isNonNegativeInteger(value.targetStartedAckDelayMs) && Object.keys(spec).every((key) => key === "args" || key === "command" || key === "cwd" || key === "env") && typeof spec.command === "string" && spec.command.length > 0 && isStringArray(spec.args) && (spec.cwd === void 0 || typeof spec.cwd === "string") && isProcessEnvironment(spec.env);
}

// lib/runtime/posix-process-group-anchor-child.js
var EXIT_INVALID_CONFIGURATION = 64;
var EXIT_LAUNCH_FAILED = 69;
var EXIT_INTERNAL_FAILURE = 72;
function sendMessage(message) {
  if (!process.connected || !process.send) {
    return Promise.reject(new Error("Harness anchor lease is already closed"));
  }
  return new Promise((resolve, reject) => {
    process.send(message, (error) => {
      if (error) {
        reject(error);
      } else {
        resolve();
      }
    });
  });
}
async function runProcessGroupAnchor() {
  if (process.platform === "win32" || process.env.AGENT_HARNESS_PRIVATE_PARENT_DEATH_OWNER !== "1" || !process.send) {
    process.exit(EXIT_INVALID_CONFIGURATION);
    return;
  }
  delete process.env.AGENT_HARNESS_PRIVATE_PARENT_DEATH_OWNER;
  let launched = false;
  process.once("uncaughtException", () => process.exit(EXIT_INTERNAL_FAILURE));
  process.once("unhandledRejection", () => process.exit(EXIT_INTERNAL_FAILURE));
  process.once("disconnect", () => {
    if (!launched) {
      process.exit(0);
      return;
    }
    setTimeout(() => {
      try {
        process.kill(-process.pid, "SIGKILL");
      } catch {
        process.kill(process.pid, "SIGKILL");
      }
    }, candidateAnchorFallbackKillMs).unref();
  });
  let candidateAnchorFallbackKillMs = 15e3;
  process.on("message", (candidate) => {
    if (launched || !isProcessGroupAnchorLaunch(candidate)) {
      process.exit(EXIT_INVALID_CONFIGURATION);
      return;
    }
    launched = true;
    candidateAnchorFallbackKillMs = candidate.ownerFallbackKillMs;
    setInterval(() => void 0, 1e3);
    let target;
    try {
      target = spawn(candidate.spec.command, [...candidate.spec.args], {
        cwd: candidate.spec.cwd,
        detached: false,
        env: candidate.spec.env,
        stdio: ["inherit", "inherit", "inherit"],
        windowsHide: true
      });
    } catch (error) {
      sendMessage({
        message: normalizeError(error).message,
        ownerPid: process.pid,
        type: "failed"
      }).catch(() => void 0).finally(() => {
        process.exit(EXIT_LAUNCH_FAILED);
      });
      return;
    }
    if (!target.pid) {
      sendMessage({
        message: "CodeBuddy contained target did not expose a PID",
        ownerPid: process.pid,
        type: "failed"
      }).catch(() => void 0).finally(() => {
        process.exit(EXIT_LAUNCH_FAILED);
      });
      return;
    }
    const targetPid = target.pid;
    target.once("error", (error) => {
      sendMessage({
        message: normalizeError(error).message,
        ownerPid: process.pid,
        type: "failed"
      }).catch(() => void 0);
    });
    target.once("exit", (code, signal) => {
      sendMessage({
        code,
        ownerPid: process.pid,
        signal,
        targetPid,
        type: "target_exit"
      }).catch(() => void 0);
    });
    (async () => {
      if (candidate.targetStartedAckDelayMs > 0) {
        await delay(candidate.targetStartedAckDelayMs);
      }
      await sendMessage({
        ownerPid: process.pid,
        targetPid,
        type: "target_started"
      });
    })().catch(() => {
    });
  });
  await sendMessage({
    ownerPid: process.pid,
    protocolVersion: PROCESS_GROUP_ANCHOR_PROTOCOL_VERSION,
    type: "owner_ready"
  }).catch(() => void 0);
}
runProcessGroupAnchor().catch(() => process.exit(EXIT_INTERNAL_FAILURE));
