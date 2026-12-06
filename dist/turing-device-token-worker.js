var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/node/authentication/turing/turing-device-token-worker.ts
var turing_device_token_worker_exports = {};
__export(turing_device_token_worker_exports, {
  loadAddonBinding: () => loadAddonBinding,
  runTuringDeviceTokenWorker: () => runTuringDeviceTokenWorker
});
module.exports = __toCommonJS(turing_device_token_worker_exports);
var import_node_module = require("node:module");

// src/node/authentication/device-risk-error.ts
var DEVICE_RISK_ERROR = {
  /** SDK 回调成功但返回空结果。 */
  EMPTY_RESULT: -100004,
  /** 客户端侧失败：平台不支持、未配置、原生加载失败、异常、不可解释的错误码等。 */
  CLIENT_FAILURE: -100005
};
var DEVICE_RISK_ERROR_PATTERN = /^-?\d{1,10}$/;
var TRUSTED_ERROR_DOMAINS = /* @__PURE__ */ new Set(["WorkBuddyTuringSdk"]);
function normalizeDeviceRiskError(input) {
  if (input.reason) {
    return String(DEVICE_RISK_ERROR.CLIENT_FAILURE);
  }
  const { code, domain } = input;
  if (typeof domain === "string" && TRUSTED_ERROR_DOMAINS.has(domain) && typeof code === "number" && Number.isInteger(code) && code !== 0) {
    return sanitizeDeviceRiskError(String(code));
  }
  return String(DEVICE_RISK_ERROR.CLIENT_FAILURE);
}
function sanitizeDeviceRiskError(raw) {
  const value = (raw ?? "").trim();
  return DEVICE_RISK_ERROR_PATTERN.test(value) ? value : String(DEVICE_RISK_ERROR.CLIENT_FAILURE);
}
function describeDeviceRiskError(input) {
  const domain = input.domain ?? "";
  const code = typeof input.code === "number" ? String(input.code) : "";
  const head = domain || code ? `${domain}/${code}` : "";
  const message = (input.message ?? "").replace(/[^\x20-\x7E]/g, "").slice(0, 64);
  return [head, message].filter(Boolean).join(" ");
}

// src/node/authentication/turing/turing-device-token-service.ts
var DEFAULT_REFRESH_INTERVAL_MS = 5 * 60 * 1e3;
var DEFAULT_BASE_RETRY_DELAY_MS = 30 * 1e3;
var DEFAULT_MAX_RETRY_DELAY_MS = 5 * 60 * 1e3;
var DEFAULT_REQUEST_TIMEOUT_MS = 35 * 1e3;
var MAIN_QUEUE_PUMP_INTERVAL_MS = 10;
var TuringDeviceTokenService = class {
  constructor(options) {
    this.options = options;
    this.configured = false;
    this.started = false;
    this.consecutiveFailures = 0;
    /** 首采起始时刻与首次落定标记，用于观测冷启动耗时（成功/失败各只打一次日志）。 */
    this.startedAt = 0;
    this.firstReadyLogged = false;
    this.firstFailureLogged = false;
    /**
     * 有界等待只给首个请求一次。
     *
     * 采集一直不落定时，如果每个请求都等满上限，「一次有界等待」会随请求数线性放大
     * （一轮工具调用就有两次模型请求）。等待的语义是「给首采一个机会」，不是「每次
     * 请求都再赌一次」：超时之后由后台采集照常收敛，后续请求走缓存命中即可。
     */
    this.firstWaitApplied = false;
  }
  /** 幂等：重复调用不会产生第二个定时器。 */
  start() {
    if (this.started) {
      return;
    }
    this.started = true;
    this.startedAt = Date.now();
    this.firstSettled = new Promise((resolve) => {
      this.markFirstSettled = resolve;
    });
    this.refresh().catch(() => void 0);
  }
  /**
   * 等首次采集落定，最多 `timeoutMs`。
   *
   * 只用于模型请求这类可以承担**一次性**等待的出口；认证轮询仍用同步 {@link read}。
   * 一次性是硬约束：同一进程只给首个请求一次机会（见 {@link firstWaitApplied}）。
   */
  async waitReady(timeoutMs) {
    if (!this.started || !this.firstSettled || this.firstWaitApplied) {
      return;
    }
    this.firstWaitApplied = true;
    let timer;
    try {
      await Promise.race([
        this.firstSettled,
        new Promise((resolve) => {
          timer = setTimeout(resolve, Math.max(0, timeoutMs));
          timer.unref?.();
        })
      ]);
    } finally {
      if (timer) {
        clearTimeout(timer);
      }
    }
  }
  /**
   * 幂等停止：清空快照并取消调度。
   *
   * 进程内形态的在途采集取消不了（原生调用没有取消位），落定后仍会写回一次快照；隔离
   * 形态由 `binding.dispose()` 强杀在途子进程。所以这里的保证
   * 是「stop 之后不再发起新的采集」，不是「stop 之后一定读不到指纹」——调用方必须同时
   * 丢弃 service 引用（NodeTuringDeviceRiskSource.stop 就是这么做的），不要复用同一
   * 实例再次 start()，否则会读到上一次关停时的在途结果。
   */
  stop() {
    this.started = false;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = void 0;
    }
    this.token = void 0;
    this.error = void 0;
    this.configured = false;
    this.firstSettled = void 0;
    this.markFirstSettled = void 0;
    this.startedAt = 0;
    this.firstReadyLogged = false;
    this.firstFailureLogged = false;
    this.firstWaitApplied = false;
    this.options.binding.dispose?.();
  }
  /** 同步读快照（O(1)），未完成首采时返回空对象。 */
  read() {
    if (this.token) {
      return { token: this.token };
    }
    return this.error ? { error: this.error } : {};
  }
  async refresh() {
    if (this.inFlight) {
      return this.inFlight;
    }
    const task = this.fetchOnce().finally(() => {
      if (this.inFlight === task) {
        this.inFlight = void 0;
      }
    });
    this.inFlight = task;
    return task;
  }
  async fetchOnce() {
    let nextDelayMs;
    try {
      if (!this.configured) {
        this.options.binding.configure(
          this.options.channelId,
          this.options.productName,
          this.options.productVersion,
          this.options.keychainStorageEnabled ?? false
        );
        this.configured = true;
      }
      const stopPump = this.startMainQueuePump();
      let token;
      try {
        token = await this.options.binding.fetchDeviceToken({
          usingCachedMessage: true,
          includesOutdatedMessage: true,
          includesDeviceInfo: true,
          timeoutMs: this.options.requestTimeoutMs ?? DEFAULT_REQUEST_TIMEOUT_MS
        });
      } finally {
        stopPump();
      }
      if (!token) {
        this.recordFailure(String(DEVICE_RISK_ERROR.EMPTY_RESULT));
        nextDelayMs = this.nextRetryDelay();
      } else {
        this.token = token;
        this.error = void 0;
        this.consecutiveFailures = 0;
        if (!this.firstReadyLogged) {
          this.firstReadyLogged = true;
          this.options.logger?.info?.(
            `[device-token] first snapshot ready after ${Date.now() - this.startedAt}ms`
          );
        }
        nextDelayMs = this.options.refreshIntervalMs ?? DEFAULT_REFRESH_INTERVAL_MS;
      }
    } catch (error) {
      if (!this.started) {
        return;
      }
      const input = toErrorInput(error);
      if (!this.firstFailureLogged) {
        this.firstFailureLogged = true;
        this.options.logger?.info?.(
          `[device-token] first capture failed after ${Date.now() - this.startedAt}ms (will retry)`
        );
      }
      this.recordFailure(normalizeDeviceRiskError(input), input);
      nextDelayMs = this.nextRetryDelay();
    }
    this.markFirstSettled?.();
    this.markFirstSettled = void 0;
    this.schedule(nextDelayMs);
  }
  /** 只在采集进行中处理主队列，返回停止函数；addon 未导出该能力（Windows / 旧产物）时为空操作。 */
  startMainQueuePump() {
    const binding = this.options.binding;
    if (typeof binding.pumpMainQueue !== "function") {
      return () => void 0;
    }
    const timer = setInterval(() => binding.pumpMainQueue?.(), MAIN_QUEUE_PUMP_INTERVAL_MS);
    timer.unref?.();
    return () => clearInterval(timer);
  }
  /**
   * 记录失败。保留上一次成功值：读快照时 token 优先，error 只作为「没有可用值」时的归因。
   *
   * 归一是为了上行值域稳定；原始 domain/code/message 只进本地日志，否则 -100005
   * 这种聚合桶在排查时分不清是系统域错误、回调为空还是本地异常。
   */
  recordFailure(code, input) {
    this.error = code;
    this.consecutiveFailures += 1;
    const detail = input ? describeDeviceRiskError(input) : "";
    this.options.logger?.warn(
      `[device-token] capture failed (attempt=${this.consecutiveFailures}) code=${code}` + (detail ? ` detail=${detail}` : "")
    );
  }
  nextRetryDelay() {
    const base = this.options.baseRetryDelayMs ?? DEFAULT_BASE_RETRY_DELAY_MS;
    const max = this.options.maxRetryDelayMs ?? DEFAULT_MAX_RETRY_DELAY_MS;
    const exponent = Math.min(this.consecutiveFailures - 1, 16);
    return Math.min(base * 2 ** exponent, max);
  }
  schedule(delayMs) {
    if (!this.started) {
      return;
    }
    this.timer = setTimeout(() => {
      this.timer = void 0;
      if (this.started) {
        this.refresh().catch(() => void 0);
      }
    }, delayMs);
    this.timer.unref?.();
  }
};
function toErrorInput(error) {
  if (error !== null && typeof error === "object") {
    const shape = error;
    const input = {};
    if (typeof shape.code === "number") {
      input.code = shape.code;
    }
    if (typeof shape.domain === "string") {
      input.domain = shape.domain;
    }
    if (typeof shape.message === "string") {
      input.message = shape.message;
    }
    return input;
  }
  return { message: String(error) };
}

// src/node/authentication/turing/turing-device-token-worker-protocol.ts
var TURING_WORKER_ARGV = "--turing-token-worker";
var TURING_WORKER_ENV = "CODEBUDDY_TURING_WORKER";
var TURING_WORKER_CONFIG_ENV = "CODEBUDDY_TURING_WORKER_CONFIG";
var TURING_WORKER_RESULT_PREFIX = "__TURING_RESULT__";
var TURING_TIMEOUT_CODE = "-1001";
var TURING_WORKER_MAX_STDOUT_BYTES = 64 * 1024;
function formatTuringWorkerResult(result) {
  return TURING_WORKER_RESULT_PREFIX + JSON.stringify(result);
}
function readTuringWorkerConfig(env) {
  const raw = env[TURING_WORKER_CONFIG_ENV];
  if (!raw) {
    return void 0;
  }
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") {
      return void 0;
    }
    const shape = parsed;
    if (typeof shape.addonPath !== "string" || !shape.addonPath) {
      return void 0;
    }
    if (typeof shape.channelId !== "number" || !Number.isFinite(shape.channelId)) {
      return void 0;
    }
    return {
      addonPath: shape.addonPath,
      channelId: shape.channelId,
      productName: typeof shape.productName === "string" ? shape.productName : void 0,
      productVersion: typeof shape.productVersion === "string" ? shape.productVersion : void 0,
      keychainStorageEnabled: shape.keychainStorageEnabled === true,
      requestTimeoutMs: typeof shape.requestTimeoutMs === "number" && shape.requestTimeoutMs > 0 ? shape.requestTimeoutMs : 35e3,
      budgetMs: typeof shape.budgetMs === "number" && shape.budgetMs > 0 ? shape.budgetMs : 125e3
    };
  } catch {
    return void 0;
  }
}

// src/node/authentication/turing/turing-device-token-worker.ts
var WATCHDOG_MARGIN_MS = 15e3;
var nativeRequire = (0, import_node_module.createRequire)(
  typeof __filename === "string" ? __filename : process.cwd() + "/index.js"
);
function loadAddonBinding(addonPath) {
  const binding = nativeRequire(addonPath);
  if (typeof binding?.fetchDeviceToken !== "function") {
    throw new Error("turing addon exports no fetchDeviceToken");
  }
  return binding;
}
function createStderrLogger(stderr) {
  return {
    warn: (message) => {
      stderr.write(`${message}
`);
    },
    info: (message) => {
      stderr.write(`${message}
`);
    }
  };
}
function defaultRuntime() {
  return {
    env: process.env,
    stdin: process.stdin,
    stdout: process.stdout,
    stderr: process.stderr,
    loadBinding: loadAddonBinding
  };
}
function writeResult(stdout, result) {
  return new Promise((resolve) => {
    const done = () => {
      resolve();
    };
    try {
      stdout.write("\n" + formatTuringWorkerResult(result) + "\n", done);
    } catch {
      resolve();
      return;
    }
    const guard = setTimeout(done, 1e3);
    guard.unref?.();
  });
}
async function runTuringDeviceTokenWorker(runtime = defaultRuntime()) {
  const config = readTuringWorkerConfig(runtime.env);
  if (!config) {
    await writeResult(runtime.stdout, { ok: false, code: String(DEVICE_RISK_ERROR.CLIENT_FAILURE) });
    return 0;
  }
  const watchdogMs = config.budgetMs + WATCHDOG_MARGIN_MS;
  let finished = false;
  let watchdog;
  const finish = async (result) => {
    if (finished) {
      return;
    }
    finished = true;
    if (watchdog) {
      clearTimeout(watchdog);
      watchdog = void 0;
    }
    await writeResult(runtime.stdout, result);
  };
  const parentGone = new Promise((resolve) => {
    runtime.stdin.once("end", () => resolve(void 0));
    try {
      runtime.stdin.resume();
    } catch {
    }
  });
  watchdog = setTimeout(() => {
    finish({ ok: false, code: TURING_TIMEOUT_CODE });
  }, watchdogMs);
  watchdog.ref?.();
  const capture = runCapture(config, runtime).then((result) => finish(result));
  await Promise.race([capture, parentGone]);
  return 0;
}
async function runCapture(config, runtime) {
  let binding;
  try {
    binding = runtime.loadBinding(config.addonPath);
  } catch (error) {
    runtime.stderr.write(`[device-token] worker addon load failed: ${String(error)}
`);
    return { ok: false, code: String(DEVICE_RISK_ERROR.CLIENT_FAILURE) };
  }
  const service = new TuringDeviceTokenService({
    binding,
    channelId: config.channelId,
    productName: config.productName,
    productVersion: config.productVersion,
    keychainStorageEnabled: config.keychainStorageEnabled,
    requestTimeoutMs: config.requestTimeoutMs,
    logger: createStderrLogger(runtime.stderr)
  });
  try {
    service.start();
    await service.waitReady(config.budgetMs);
    const snapshot = service.read();
    if (snapshot.token) {
      return { ok: true, token: snapshot.token };
    }
    if (snapshot.error) {
      return { ok: false, code: snapshot.error };
    }
    return { ok: false, code: TURING_TIMEOUT_CODE };
  } catch (error) {
    runtime.stderr.write(`[device-token] worker capture crashed: ${String(error)}
`);
    return { ok: false, code: String(DEVICE_RISK_ERROR.CLIENT_FAILURE) };
  } finally {
    service.stop();
  }
}
if (process.env[TURING_WORKER_ENV] === "1" || process.argv.includes(TURING_WORKER_ARGV)) {
  runTuringDeviceTokenWorker().then(
    (code) => {
      process.exit(code);
    },
    () => {
      process.exit(0);
    }
  );
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  loadAddonBinding,
  runTuringDeviceTokenWorker
});
