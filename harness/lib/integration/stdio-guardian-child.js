import { createRequire as __cr } from 'node:module';const require = __cr(import.meta.url);

// lib/integration/stdio-guardian-child.js
import { writeSync } from "node:fs";
import { setTimeout as delay } from "node:timers/promises";

// lib/runtime/posix-process-snapshot.js
import { readdir, readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";

// lib/runtime/private-runtime-role.js
var AGENT_HARNESS_PRIVATE_RUNTIME_ROLE = Object.freeze({
  codebuddy: "--agent-harness-private-codebuddy",
  processGroupAnchor: "--agent-harness-private-process-group-anchor",
  resource: "--agent-harness-private-resource",
  stdioGuardian: "--agent-harness-private-stdio-guardian"
});
var AGENT_HARNESS_EMBEDDED_CODEBUDDY_LOADER = Symbol.for("codebuddy.ai/agent-harness/embedded-codebuddy-loader");
var AGENT_HARNESS_EMBEDDED_CODEBUDDY_RUNTIME = Symbol.for("codebuddy.ai/agent-harness/embedded-codebuddy-runtime");
var AGENT_HARNESS_EMBEDDED_NODE_PTY_LOADER = Symbol.for("codebuddy.ai/agent-harness/embedded-node-pty-loader");
var embeddedAgentServer = Symbol.for("codebuddy.ai/agent-harness/embedded-agent-server");
function isAgentHarnessStandaloneBinary() {
  return typeof AGENT_HARNESS_PACKAGE_TYPE === "string" && AGENT_HARNESS_PACKAGE_TYPE === "binary";
}

// lib/runtime/process-tree.js
function isMissingProcess(error) {
  return error instanceof Error && "code" in error && error.code === "ESRCH";
}
function processExists(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    return !isMissingProcess(error);
  }
}
function processGroupExists(processGroupId) {
  try {
    process.kill(-processGroupId, 0);
    return true;
  } catch (error) {
    return !isMissingProcess(error);
  }
}
function collectPosixOwnedProcessIds(processes, rootPid, harnessPid, ownershipId = rootPid) {
  const owned = /* @__PURE__ */ new Set([rootPid]);
  let changed = true;
  while (changed) {
    changed = false;
    for (const entry of processes) {
      if (entry.pid !== harnessPid && entry.pid > 0 && entry.parentPid >= 0 && entry.ownershipId >= 0 && !owned.has(entry.pid) && (entry.ownershipId === ownershipId || owned.has(entry.parentPid))) {
        owned.add(entry.pid);
        changed = true;
      }
    }
  }
  owned.delete(rootPid);
  return [...owned].sort((left, right) => left - right);
}

// lib/runtime/posix-process-snapshot.js
var MAX_PROCESS_COUNT = 65536;
var PROC_READ_CONCURRENCY = 32;
var loadNativeModule = createRequire(import.meta.filename);
function assertPositivePid(pid, name) {
  if (!Number.isSafeInteger(pid) || pid <= 0 || pid > 2147483647) {
    throw new TypeError(`${name} must be a positive 32-bit PID`);
  }
}
function errorCode(error) {
  return error instanceof Error && "code" in error ? String(error.code) : void 0;
}
function isVanishedProcEntry(error) {
  const code = errorCode(error);
  return code === "ENOENT" || code === "ESRCH";
}
function assertWithinDeadline(deadlineAt) {
  if (Date.now() >= deadlineAt) {
    throw new Error("POSIX process snapshot deadline expired");
  }
}
async function settleWithin(operation, timeoutMs) {
  if (!Number.isFinite(timeoutMs) || timeoutMs <= 0) {
    operation.catch(() => void 0);
    throw new Error("POSIX process snapshot deadline expired");
  }
  let timer;
  try {
    return await Promise.race([
      operation,
      new Promise((_resolve, reject) => {
        timer = setTimeout(() => {
          reject(new Error("POSIX process snapshot deadline expired"));
        }, timeoutMs);
      })
    ]);
  } finally {
    if (timer) {
      clearTimeout(timer);
    }
  }
}
function parseLinuxProcStat(expectedPid, stat) {
  const commandEnd = stat.lastIndexOf(")");
  const commandStart = stat.indexOf("(");
  if (commandStart <= 0 || commandEnd <= commandStart) {
    throw new Error(`Malformed /proc/${expectedPid}/stat`);
  }
  const parsedPid = Number(stat.slice(0, commandStart).trim());
  const fields = stat.slice(commandEnd + 1).trim().split(/\s+/);
  const parentPid = Number(fields[1]);
  const ownershipId = Number(fields[3]);
  if (parsedPid !== expectedPid || !Number.isSafeInteger(parentPid) || parentPid < 0 || !Number.isSafeInteger(ownershipId) || ownershipId < 0) {
    throw new Error(`Malformed /proc/${expectedPid}/stat`);
  }
  return { ownershipId, parentPid, pid: expectedPid };
}
async function captureLinuxProcessIds(rootPid, ownershipId, excludedPid, options) {
  const procRoot = options.procRoot ?? "/proc";
  const readDirectory = options.readDirectory ?? ((directory) => readdir(directory));
  const readTextFile = options.readTextFile ?? ((file) => readFile(file, "utf8"));
  const timeoutMs = options.timeoutMs ?? 750;
  if (!Number.isFinite(timeoutMs) || timeoutMs <= 0) {
    throw new Error("POSIX process snapshot deadline expired");
  }
  const deadlineAt = Date.now() + timeoutMs;
  const entries = await readDirectory(procRoot);
  assertWithinDeadline(deadlineAt);
  const processIds = entries.filter((entry) => /^[1-9]\d*$/.test(entry)).map(Number).filter((pid) => Number.isSafeInteger(pid) && pid <= 2147483647);
  if (processIds.length > MAX_PROCESS_COUNT) {
    throw new Error(`Linux process snapshot exceeds ${MAX_PROCESS_COUNT} processes`);
  }
  const records = [];
  let cursor = 0;
  const worker = async () => {
    while (cursor < processIds.length) {
      assertWithinDeadline(deadlineAt);
      const pid = processIds[cursor];
      cursor += 1;
      try {
        const stat = await readTextFile(path.join(procRoot, String(pid), "stat"));
        records.push(parseLinuxProcStat(pid, stat));
      } catch (error) {
        if (!isVanishedProcEntry(error)) {
          throw error;
        }
      }
    }
  };
  await Promise.all(Array.from({ length: Math.min(PROC_READ_CONCURRENCY, processIds.length) }, worker));
  assertWithinDeadline(deadlineAt);
  return collectPosixOwnedProcessIds(records, rootPid, excludedPid, ownershipId);
}
function resolveDarwinProcessSnapshotAddonPath(arch = process.arch, packageRoot = isAgentHarnessStandaloneBinary() ? path.dirname(path.dirname(process.execPath)) : path.resolve(import.meta.dirname, "../..")) {
  if (arch !== "arm64" && arch !== "x64") {
    throw new Error(`Darwin process snapshots do not support architecture ${arch}`);
  }
  return path.join(packageRoot, "bin", "native", `darwin-${arch}`, "process-snapshot.node");
}
function loadDarwinProcessSnapshotBinding(options) {
  if (options.darwinBinding) {
    return options.darwinBinding;
  }
  const module = loadNativeModule(resolveDarwinProcessSnapshotAddonPath(process.arch, options.packageRoot));
  if (typeof module !== "object" || module === null || !("captureOwnedProcessIds" in module) || typeof module.captureOwnedProcessIds !== "function") {
    throw new Error("Darwin process snapshot binding has an invalid API");
  }
  return module;
}
function validateNativeProcessIds(result, rootPid, excludedPid) {
  if (!Array.isArray(result) || result.length > MAX_PROCESS_COUNT) {
    throw new Error("Darwin process snapshot binding returned invalid data");
  }
  const processIds = /* @__PURE__ */ new Set();
  for (const pid of result) {
    if (!Number.isSafeInteger(pid) || pid <= 0 || pid > 2147483647) {
      throw new Error("Darwin process snapshot binding returned an invalid PID");
    }
    if (pid !== rootPid && pid !== excludedPid) {
      processIds.add(pid);
    }
  }
  return [...processIds].sort((left, right) => left - right);
}
async function capturePosixOwnedProcessIds(rootPid, platform, options = {}) {
  assertPositivePid(rootPid, "rootPid");
  const excludedPid = options.excludedPid ?? process.pid;
  const ownershipId = options.ownershipId ?? rootPid;
  const timeoutMs = options.timeoutMs ?? 750;
  assertPositivePid(excludedPid, "excludedPid");
  assertPositivePid(ownershipId, "ownershipId");
  if (!Number.isSafeInteger(timeoutMs) || timeoutMs <= 0 || timeoutMs > 2147483647) {
    throw new RangeError("timeoutMs must be a positive 32-bit integer");
  }
  if (platform === "linux") {
    return settleWithin(captureLinuxProcessIds(rootPid, ownershipId, excludedPid, options), timeoutMs);
  }
  if (platform === "darwin") {
    const binding = loadDarwinProcessSnapshotBinding(options);
    return validateNativeProcessIds(binding.captureOwnedProcessIds(rootPid, ownershipId, excludedPid, timeoutMs), rootPid, excludedPid);
  }
  throw new Error(`POSIX process snapshots are unsupported on ${platform}`);
}

// lib/integration/stdio-guardian-capture.js
var StdioGuardianCaptureScheduler = class {
  constructor() {
    this.captureTail = Promise.resolve();
    this.closing = false;
  }
  get isClosing() {
    return this.closing;
  }
  capturePeriodic(capture) {
    if (this.closing) {
      return Promise.resolve(false);
    }
    if (this.periodicCapture) {
      return this.periodicCapture;
    }
    const pending = this.enqueue(capture);
    const shared = pending.finally(() => {
      if (this.periodicCapture === shared) {
        this.periodicCapture = void 0;
      }
    });
    this.periodicCapture = shared;
    return shared;
  }
  captureRequired(capture) {
    if (this.closing) {
      return Promise.resolve("closing");
    }
    return this.enqueue(capture).then((captured) => this.closing ? "closing" : captured ? "captured" : "failed", (error) => {
      if (this.closing) {
        return "closing";
      }
      throw error;
    });
  }
  /**
   * Synchronously closes admission and returns a fence for every snapshot
   * accepted before cleanup. Cleanup performs its own terminal capture after
   * this fence; queued capture results are never the terminal verdict.
   */
  beginCleanup() {
    this.closing = true;
    return this.captureTail;
  }
  enqueue(capture) {
    const pending = this.captureTail.then(capture);
    this.captureTail = pending.then(() => void 0, () => void 0);
    return pending;
  }
};

// lib/integration/stdio-guardian-cleanup.js
var StdioGuardianProcessGroupSignalError = class extends Error {
  constructor(stage, cause) {
    super(`Failed to signal the owned process group during ${stage}`);
    this.stage = stage;
    this.cause = cause;
    this._tag = "StdioGuardianProcessGroupSignalError";
    this.name = this._tag;
  }
};
function errorCode2(error) {
  return typeof error === "object" && error !== null && "code" in error && typeof error.code === "string" ? error.code : void 0;
}
function signalProcessGroup(operations, processGroupId, signal) {
  try {
    operations.signal(-processGroupId, signal);
    return "signaled";
  } catch (error) {
    if (isMissingProcess(error)) {
      return "missing";
    }
    if (errorCode2(error) === "EPERM") {
      return "permission_denied";
    }
    throw new StdioGuardianProcessGroupSignalError(signal === "SIGTERM" ? "term_group" : "kill_group", error);
  }
}
function signalKnownProcesses(operations, processIds, signal) {
  let succeeded = true;
  for (const pid of processIds) {
    if (!operations.processExists(pid)) {
      processIds.delete(pid);
      continue;
    }
    try {
      operations.signal(pid, signal);
    } catch (error) {
      if (isMissingProcess(error)) {
        processIds.delete(pid);
      } else {
        succeeded = false;
      }
    }
  }
  return succeeded;
}
function knownProcessesExist(operations, processIds) {
  let exists = false;
  for (const pid of processIds) {
    if (operations.processExists(pid)) {
      exists = true;
    } else {
      processIds.delete(pid);
    }
  }
  return exists;
}
async function captureInto(operations, anchorPid, processGroupId, processIds, deadlineAt) {
  try {
    for (const pid of await operations.captureOwnedProcessIds(anchorPid, processGroupId, deadlineAt)) {
      processIds.add(pid);
    }
    return true;
  } catch {
    return false;
  }
}
function cleanupOutcome(ancestryCaptured, signalSucceeded) {
  return !ancestryCaptured ? "ancestry_capture_failed" : signalSucceeded ? "clean" : "known_process_signal_failed";
}
async function cleanStdioGuardianProcessGroup(options, anchorPid, knownProcessIds, operations) {
  if (anchorPid === void 0) {
    return "clean";
  }
  const cleanupStartedAt = operations.now();
  const termDeadline = cleanupStartedAt + options.termTimeoutMs;
  const killDeadline = termDeadline + options.killTimeoutMs;
  let groupGone = false;
  const ownedGroupExists = () => {
    if (groupGone) {
      return false;
    }
    if (!operations.processGroupExists(options.targetProcessGroupId)) {
      groupGone = true;
      return false;
    }
    return true;
  };
  const signalOwnedGroup = (signal) => {
    if (groupGone) {
      return "missing";
    }
    const result = signalProcessGroup(operations, options.targetProcessGroupId, signal);
    if (result === "missing") {
      groupGone = true;
    }
    return result;
  };
  let ancestryCaptured = true;
  if (options.containmentMode === "process-tree" && (operations.processExists(anchorPid) || ownedGroupExists())) {
    ancestryCaptured = await captureInto(operations, anchorPid, options.targetProcessGroupId, knownProcessIds, termDeadline);
  }
  let signalSucceeded = true;
  const termGroupResult = signalOwnedGroup("SIGTERM");
  signalSucceeded = signalKnownProcesses(operations, knownProcessIds, "SIGTERM") && signalSucceeded;
  while (operations.now() < termDeadline) {
    if (!ownedGroupExists() && !knownProcessesExist(operations, knownProcessIds)) {
      return cleanupOutcome(ancestryCaptured, signalSucceeded);
    }
    await operations.delay(Math.min(options.pollIntervalMs, Math.max(0, termDeadline - operations.now())));
  }
  if (options.containmentMode === "process-tree" && (operations.processExists(anchorPid) || ownedGroupExists())) {
    ancestryCaptured = await captureInto(operations, anchorPid, options.targetProcessGroupId, knownProcessIds, killDeadline) && ancestryCaptured;
  }
  if (termGroupResult !== "permission_denied") {
    signalOwnedGroup("SIGKILL");
  }
  const proofProcessIds = new Set(knownProcessIds);
  signalSucceeded = signalKnownProcesses(operations, knownProcessIds, "SIGKILL") && signalSucceeded;
  if (!ancestryCaptured) {
    return "ancestry_capture_failed";
  }
  if (!signalSucceeded) {
    return "known_process_signal_failed";
  }
  while (operations.now() < killDeadline) {
    const groupExists = ownedGroupExists();
    const exactProcessExists = knownProcessesExist(operations, proofProcessIds);
    if (!groupExists && !exactProcessExists) {
      return "clean";
    }
    await operations.delay(Math.min(options.pollIntervalMs, Math.max(0, killDeadline - operations.now())));
  }
  return ownedGroupExists() || knownProcessesExist(operations, proofProcessIds) ? "post_kill_proof_failed" : "clean";
}
function failClosedStdioGuardianProcessGroup(processGroupId, anchorBound, knownProcessIds, operations) {
  if (!anchorBound) {
    return;
  }
  try {
    operations.signal(-processGroupId, "SIGKILL");
  } catch {
  }
  signalKnownProcesses(operations, knownProcessIds, "SIGKILL");
}
function stdioGuardianCleanupFailureDiagnostic(error) {
  const stage = error instanceof StdioGuardianProcessGroupSignalError ? error.stage : "unknown";
  const cause = error instanceof StdioGuardianProcessGroupSignalError ? error.cause : error;
  const code = errorCode2(cause);
  return `cleanup_exception stage=${stage} error_code=${code && /^[A-Z0-9_]+$/.test(code) ? code : "unknown"}`;
}

// lib/integration/stdio-guardian-exit.js
var STDIO_GUARDIAN_EXIT_INVALID_CONFIGURATION = 64;
var STDIO_GUARDIAN_EXIT_TARGET_MISSING = 65;
var STDIO_GUARDIAN_EXIT_ANCHOR_UNAVAILABLE_CLEAN = 66;
var STDIO_GUARDIAN_EXIT_ANCESTRY_CAPTURE_FAILED = 70;
var STDIO_GUARDIAN_EXIT_KNOWN_PROCESS_SIGNAL_FAILED = 71;
var STDIO_GUARDIAN_EXIT_INTERNAL_FAILURE = 72;
var STDIO_GUARDIAN_EXIT_POST_KILL_PROOF_FAILED = 73;

// lib/integration/stdio-guardian-protocol.js
var STDIO_MCP_GUARDIAN_PROTOCOL_VERSION = 2;
var STDIO_MCP_GUARDIAN_MAX_HANDSHAKE_BYTES = 4 * 1024;
function isPositiveProcessId(value) {
  return typeof value === "number" && Number.isSafeInteger(value) && value > 0;
}
function isSnapshotMode(value) {
  return value === "identity_only" || value === "required";
}
function isStdioMcpGuardianAnchorBind(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }
  const record = value;
  return Object.keys(record).length === 3 && record.type === "anchor_bind" && isPositiveProcessId(record.anchorPid) && isSnapshotMode(record.snapshotMode);
}
function isStdioMcpGuardianAnchorBindTransition(bind, committedAnchorPid, targetProcessGroupId) {
  return (bind.snapshotMode !== "identity_only" || bind.anchorPid === targetProcessGroupId) && (committedAnchorPid === void 0 || bind.anchorPid === committedAnchorPid && bind.snapshotMode === "required");
}

// lib/integration/stdio-guardian-child.js
var PROCESS_TREE_CAPTURE_INTERVAL_MS = 1e3;
var PROCESS_TREE_CAPTURE_ATTEMPTS = 3;
var PROCESS_TREE_CAPTURE_RETRY_DELAY_MS = 25;
var PROCESS_TREE_CAPTURE_TIMEOUT_MS = 750;
var PROCESS_TREE_CAPTURE_BUDGET_MS = PROCESS_TREE_CAPTURE_ATTEMPTS * PROCESS_TREE_CAPTURE_TIMEOUT_MS + (PROCESS_TREE_CAPTURE_ATTEMPTS - 1) * PROCESS_TREE_CAPTURE_RETRY_DELAY_MS;
var TARGET_PROCESS_GROUP_READY_TIMEOUT_MS = 1e3;
function parsePositiveInteger(value) {
  if (value === void 0 || !/^[1-9]\d*$/.test(value)) {
    return void 0;
  }
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) ? parsed : void 0;
}
function parseOptions(argv) {
  const [rawTargetProcessGroupId, rawTermTimeoutMs, rawKillTimeoutMs, rawPollIntervalMs, rawContainmentMode] = argv;
  const targetProcessGroupId = parsePositiveInteger(rawTargetProcessGroupId);
  const termTimeoutMs = parsePositiveInteger(rawTermTimeoutMs);
  const killTimeoutMs = parsePositiveInteger(rawKillTimeoutMs);
  const pollIntervalMs = parsePositiveInteger(rawPollIntervalMs);
  if (targetProcessGroupId === void 0 || termTimeoutMs === void 0 || killTimeoutMs === void 0 || pollIntervalMs === void 0 || rawContainmentMode !== "process-group" && rawContainmentMode !== "process-tree") {
    return void 0;
  }
  return {
    containmentMode: rawContainmentMode,
    killTimeoutMs,
    pollIntervalMs,
    targetProcessGroupId,
    termTimeoutMs
  };
}
function captureOwnedProcessIds(rootPid, ownershipId, timeoutMs) {
  return capturePosixOwnedProcessIds(rootPid, process.platform, {
    excludedPid: process.pid,
    ownershipId,
    timeoutMs
  });
}
async function captureOwnedProcessIdsReliably(rootPid, ownershipId, deadlineAt = Date.now() + PROCESS_TREE_CAPTURE_BUDGET_MS) {
  let lastError;
  for (let attempt = 1; attempt <= PROCESS_TREE_CAPTURE_ATTEMPTS; attempt += 1) {
    const remainingMs = Math.ceil(deadlineAt - Date.now());
    if (remainingMs <= 0) {
      break;
    }
    try {
      return await captureOwnedProcessIds(rootPid, ownershipId, Math.min(PROCESS_TREE_CAPTURE_TIMEOUT_MS, remainingMs));
    } catch (error) {
      lastError = error;
      if (attempt < PROCESS_TREE_CAPTURE_ATTEMPTS) {
        const retryDelayMs = Math.min(PROCESS_TREE_CAPTURE_RETRY_DELAY_MS, Math.max(0, deadlineAt - Date.now()));
        if (retryDelayMs <= 0) {
          break;
        }
        await delay(retryDelayMs);
      }
    }
  }
  throw lastError ?? new Error("POSIX process snapshot deadline expired");
}
function failClosedSynchronously(processGroupId, anchorPid, knownProcessIds) {
  failClosedStdioGuardianProcessGroup(processGroupId, anchorPid !== void 0, knownProcessIds, {
    processExists,
    signal: (pid, signal) => process.kill(pid, signal)
  });
}
async function runGuardianChild() {
  const options = parseOptions(process.argv.slice(2));
  if (process.platform === "win32" || options === void 0 || process.env.AGENT_HARNESS_PRIVATE_STDIO_GUARDIAN !== "1") {
    process.exit(STDIO_GUARDIAN_EXIT_INVALID_CONFIGURATION);
    return;
  }
  delete process.env.AGENT_HARNESS_PRIVATE_STDIO_GUARDIAN;
  const groupReadyDeadline = Date.now() + TARGET_PROCESS_GROUP_READY_TIMEOUT_MS;
  while (!processGroupExists(options.targetProcessGroupId)) {
    if (Date.now() >= groupReadyDeadline) {
      process.exit(STDIO_GUARDIAN_EXIT_TARGET_MISSING);
      return;
    }
    await delay(Math.min(options.pollIntervalMs, groupReadyDeadline - Date.now()));
  }
  let cleanupPromise;
  let monitor;
  let anchorPid;
  let inputBuffer = "";
  const knownProcessIds = /* @__PURE__ */ new Set();
  const captureScheduler = new StdioGuardianCaptureScheduler();
  let nextCaptureAt = 0;
  const captureKnownProcessIds = async (rootPid) => {
    if (options.containmentMode === "process-group") {
      return true;
    }
    try {
      const processIds = await captureOwnedProcessIdsReliably(rootPid, options.targetProcessGroupId);
      knownProcessIds.clear();
      for (const pid of processIds) {
        knownProcessIds.add(pid);
      }
      return true;
    } catch {
      return false;
    } finally {
      nextCaptureAt = Date.now() + PROCESS_TREE_CAPTURE_INTERVAL_MS;
    }
  };
  const stopMonitor = () => {
    if (monitor) {
      clearInterval(monitor);
      monitor = void 0;
    }
  };
  const writeDiagnostic = (reason) => {
    try {
      writeSync(2, `guardian_reason=${reason}
`);
    } catch {
    }
  };
  const failInternal = (reason) => {
    writeDiagnostic(reason);
    failClosedSynchronously(options.targetProcessGroupId, anchorPid, knownProcessIds);
    process.exit(STDIO_GUARDIAN_EXIT_INTERNAL_FAILURE);
  };
  const cleanup = (cleanExitCode = 0, diagnosticReason) => {
    if (cleanupPromise) {
      return cleanupPromise;
    }
    if (diagnosticReason !== void 0) {
      writeDiagnostic(diagnosticReason);
    }
    stopMonitor();
    const captureFence = captureScheduler.beginCleanup();
    cleanupPromise = (async () => {
      await captureFence;
      const cleaned = await cleanStdioGuardianProcessGroup(options, anchorPid, knownProcessIds, {
        captureOwnedProcessIds: captureOwnedProcessIdsReliably,
        delay,
        now: Date.now,
        processExists,
        processGroupExists,
        signal: (pid, signal) => process.kill(pid, signal)
      });
      process.exit(cleaned === "clean" ? cleanExitCode : cleaned === "ancestry_capture_failed" ? STDIO_GUARDIAN_EXIT_ANCESTRY_CAPTURE_FAILED : cleaned === "known_process_signal_failed" ? STDIO_GUARDIAN_EXIT_KNOWN_PROCESS_SIGNAL_FAILED : STDIO_GUARDIAN_EXIT_POST_KILL_PROOF_FAILED);
    })().catch((error) => {
      failInternal(stdioGuardianCleanupFailureDiagnostic(error));
    });
    return cleanupPromise;
  };
  const acknowledgeAnchor = (committedAnchorPid, snapshotMode) => {
    if (captureScheduler.isClosing) {
      return;
    }
    process.stdout.write(`${JSON.stringify({
      anchorPid: committedAnchorPid,
      snapshotMode,
      targetProcessGroupId: options.targetProcessGroupId,
      type: "anchor_bound"
    })}
`, (error) => {
      if (!error || captureScheduler.isClosing) {
        return;
      }
      failInternal("anchor_ack_write_failed");
    });
  };
  process.once("uncaughtException", () => {
    failInternal("uncaught_exception");
  });
  process.once("unhandledRejection", () => {
    failInternal("unhandled_rejection");
  });
  process.once("SIGINT", () => {
    cleanup().catch(() => void 0);
  });
  process.once("SIGHUP", () => {
    cleanup().catch(() => void 0);
  });
  process.once("SIGTERM", () => {
    cleanup().catch(() => void 0);
  });
  process.stdin.setEncoding("utf8");
  let inputProcessing = Promise.resolve();
  const processAnchorLine = async (line) => {
    if (captureScheduler.isClosing) {
      return;
    }
    let candidate;
    try {
      candidate = JSON.parse(line);
    } catch {
      failInternal("malformed_anchor_json");
    }
    if (!isStdioMcpGuardianAnchorBind(candidate)) {
      failInternal("invalid_anchor_message");
    }
    const bind = candidate;
    if (!isStdioMcpGuardianAnchorBindTransition(bind, anchorPid, options.targetProcessGroupId)) {
      failInternal("invalid_anchor_transition");
    }
    if (!processExists(bind.anchorPid)) {
      await cleanup(STDIO_GUARDIAN_EXIT_ANCHOR_UNAVAILABLE_CLEAN, "anchor_unavailable_before_ack");
      return;
    }
    anchorPid = bind.anchorPid;
    if (bind.snapshotMode === "identity_only") {
      acknowledgeAnchor(bind.anchorPid, bind.snapshotMode);
      return;
    }
    const result = await captureScheduler.captureRequired(() => captureKnownProcessIds(bind.anchorPid));
    if (result === "closing" || captureScheduler.isClosing) {
      return;
    }
    if (result === "failed") {
      writeDiagnostic("required_capture_failed");
      failClosedSynchronously(options.targetProcessGroupId, anchorPid, knownProcessIds);
      process.exit(STDIO_GUARDIAN_EXIT_ANCESTRY_CAPTURE_FAILED);
      return;
    }
    if (!processExists(bind.anchorPid)) {
      await cleanup(STDIO_GUARDIAN_EXIT_ANCHOR_UNAVAILABLE_CLEAN, "anchor_unavailable_after_capture");
      return;
    }
    acknowledgeAnchor(bind.anchorPid, bind.snapshotMode);
  };
  process.stdin.on("data", (chunk) => {
    if (captureScheduler.isClosing) {
      return;
    }
    inputBuffer += chunk;
    for (; ; ) {
      const newlineIndex = inputBuffer.indexOf("\n");
      if (newlineIndex < 0) {
        break;
      }
      const line = inputBuffer.slice(0, newlineIndex);
      inputBuffer = inputBuffer.slice(newlineIndex + 1);
      if (Buffer.byteLength(line, "utf8") > STDIO_MCP_GUARDIAN_MAX_HANDSHAKE_BYTES) {
        failInternal("oversized_anchor_frame");
      }
      inputProcessing = inputProcessing.then(() => processAnchorLine(line)).catch(() => {
        if (!captureScheduler.isClosing) {
          failInternal("anchor_processing_exception");
        }
      });
    }
    if (Buffer.byteLength(inputBuffer, "utf8") > STDIO_MCP_GUARDIAN_MAX_HANDSHAKE_BYTES) {
      failInternal("oversized_anchor_frame");
    }
  });
  process.stdin.once("end", () => {
    cleanup().catch(() => void 0);
  });
  process.stdin.once("close", () => {
    cleanup().catch(() => void 0);
  });
  process.stdin.once("error", () => {
    cleanup().catch(() => void 0);
  });
  process.stdin.resume();
  monitor = setInterval(() => {
    if (anchorPid === void 0 && !processGroupExists(options.targetProcessGroupId)) {
      stopMonitor();
      process.exit(0);
    } else if (anchorPid !== void 0 && !processExists(anchorPid)) {
      cleanup(STDIO_GUARDIAN_EXIT_ANCHOR_UNAVAILABLE_CLEAN, "anchor_unavailable_during_monitor").catch(() => void 0);
    } else if (anchorPid !== void 0 && Date.now() >= nextCaptureAt) {
      const currentAnchorPid = anchorPid;
      captureScheduler.capturePeriodic(() => captureKnownProcessIds(currentAnchorPid)).catch(() => void 0);
    }
  }, options.pollIntervalMs);
  const ready = {
    guardianPid: process.pid,
    protocolVersion: STDIO_MCP_GUARDIAN_PROTOCOL_VERSION,
    targetProcessGroupId: options.targetProcessGroupId,
    type: "ready"
  };
  process.stdout.write(`${JSON.stringify(ready)}
`, (error) => {
    if (error) {
      failInternal("ready_write_failed");
    }
  });
}
runGuardianChild().catch(() => {
  try {
    writeSync(2, "guardian_reason=top_level_exception\n");
  } catch {
  }
  const targetProcessGroupId = parsePositiveInteger(process.argv[2]);
  if (targetProcessGroupId !== void 0) {
    failClosedSynchronously(targetProcessGroupId, void 0, /* @__PURE__ */ new Set());
  }
  process.exit(STDIO_GUARDIAN_EXIT_INTERNAL_FAILURE);
});
