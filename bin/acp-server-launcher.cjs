'use strict';

/**
 * codebuddy-acp-server —— 把客户端（JetBrains Air）接到 **Agent Harness 服务 bin** 的并列入口。
 *
 * Air 只讲 ACP v1 + stdio，Harness 固定承载 ACP v2，两者的差异由 Harness 的
 * `--acp-version v1` 出口补齐（`packages/agent-harness/src/transport/acp-v1.ts`）。
 * 这里只做「定位 + 转发」：不复制 Harness 实现、不把 Harness 打进 cbc bundle
 * （Harness 自带内嵌 cbc 运行时，塞进 cbc 会让版本双轨）。
 *
 * 定位顺序（第一个存在的胜出）：
 *   1. `CODEBUDDY_ACP_SERVER_BIN`（显式覆盖，便于灰度/本地验证）
 *   2. cbc 包内置的 `harness/`（Node 运行的自包含副本，复用 cbc 自己的 server/dist-server，
 *      不需要另装 Harness 包）
 *   3. cbc 同装依赖 `@tencent-ai/agent-harness`（npm 全局或局部安装）
 *   4. 仓库内并列目录 `../agent-harness`（monorepo 开发态）
 *   5. Node 全局前缀 `lib/node_modules/@tencent-ai/agent-harness`
 *
 * 转发方式：用同一个 node 可执行文件起子进程并继承 stdio，让 Air 直接与
 * Harness 对话；信号与退出码原样传回，Air 侧看到的生命周期与直连一致。
 */

const { spawn } = require('node:child_process');
const fs = require('node:fs');
const { createRequire } = require('node:module');
const path = require('node:path');

const HARNESS_PACKAGE = '@tencent-ai/agent-harness';
/** Harness 服务的 bin 入口，与 `packages/agent-harness/package.json` 的 bin 一致。 */
const HARNESS_BIN = path.join('bin', 'agent-harness.js');
/** cbc 包内置 Harness 的 Node 入口（由 packages/agent-harness/scripts/embed-into-cbc.mjs 生成）。 */
const EMBEDDED_HARNESS_BIN = path.join('harness', 'bin', 'agent-harness-node.mjs');
const BIN_OVERRIDE_ENV = 'CODEBUDDY_ACP_SERVER_BIN';
const FORWARDED_SIGNALS = ['SIGINT', 'SIGTERM', 'SIGHUP'];

/**
 * 返回按优先级排列的候选路径（可能不存在）。`resolve` 走 package.json，
 * 因为 Harness 的 `exports` 没有公开 `bin/*` 子路径。
 */
function candidateHarnessBins(packageRoot, env = process.env) {
    const candidates = [];
    const override = env?.[BIN_OVERRIDE_ENV];
    if (typeof override === 'string' && override.trim() !== '') {
        candidates.push(path.resolve(override.trim()));
    }
    candidates.push(path.join(packageRoot, EMBEDDED_HARNESS_BIN));
    try {
        const fromCbc = createRequire(path.join(packageRoot, 'package.json'));
        const manifest = fromCbc.resolve(`${HARNESS_PACKAGE}/package.json`);
        candidates.push(path.join(path.dirname(manifest), HARNESS_BIN));
    } catch {
        // 未同装 Harness 时继续看后面的候选。
    }
    candidates.push(path.join(packageRoot, '..', 'agent-harness', HARNESS_BIN));
    candidates.push(path.join(
        path.dirname(process.execPath), '..', 'lib', 'node_modules', HARNESS_PACKAGE, HARNESS_BIN,
    ));
    return candidates;
}

/** 定位 Harness 服务 bin；找不到时返回 undefined，由调用方给出可执行的修复指引。 */
function resolveHarnessBin(packageRoot, options = {}) {
    const exists = options.exists ?? (candidate => fs.existsSync(candidate));
    for (const candidate of candidateHarnessBins(packageRoot, options.env ?? process.env)) {
        if (exists(candidate)) {
            return candidate;
        }
    }
    return undefined;
}

const ACP_VERSION_FLAG = '--acp-version';
/** 本入口的默认协议版本：Air 这类宿主只讲 ACP v1。 */
const DEFAULT_ACP_VERSION = 'v1';

/** 用户已显式给出 `--acp-version`（含 `--acp-version=v2` 形式）。 */
function hasAcpVersionFlag(args) {
    return args.some(arg => arg === ACP_VERSION_FLAG || arg.startsWith(`${ACP_VERSION_FLAG}=`));
}

/**
 * 默认补 `--acp-version v1`；用户传了 `--acp-version` 就不再补，由用户值覆盖默认，
 * 其余参数原样透传给 Harness（取值校验交给 Harness，避免两处枚举漂移）。
 */
function buildHarnessArgs(args) {
    return hasAcpVersionFlag(args) ? [...args] : [ACP_VERSION_FLAG, DEFAULT_ACP_VERSION, ...args];
}

function missingHarnessMessage(candidates) {
    return [
        '[codebuddy-acp-server] 找不到 Agent Harness 服务入口，无法启动 ACP 服务。',
        `已尝试：${candidates.join('、')}`,
        '本版本 cbc 未内置 Harness（harness/ 目录缺失）。',
        `请同装 @tencent-ai/agent-harness（npm i -g ${HARNESS_PACKAGE}），`,
        `或用 ${BIN_OVERRIDE_ENV}=<path/to/agent-harness.js> 指向一个已安装的 Harness。`,
        '',
    ].join('\n');
}

/**
 * 起子进程并接管生命周期。返回子进程，便于测试观察；正常运行不等待它。
 */
function launchHarness(binPath, args, options = {}) {
    const spawnImpl = options.spawn ?? spawn;
    const child = spawnImpl(process.execPath, [binPath, ...buildHarnessArgs(args)], {
        env: options.env ?? process.env,
        stdio: 'inherit',
        windowsHide: true,
    });
    const forwarders = FORWARDED_SIGNALS.map(signal => [signal, () => {
        try {
            child.kill(signal);
        } catch {
            // 子进程已退出时忽略；退出码由 exit 事件决定。
        }
    }]);
    for (const [signal, forward] of forwarders) {
        process.on(signal, forward);
    }
    child.on('error', error => {
        process.stderr.write(`[codebuddy-acp-server] 启动 Harness 失败：${error.message}\n`);
        process.exitCode = 1;
    });
    child.on('exit', (code, signal) => {
        for (const [forwarded, forward] of forwarders) {
            process.removeListener(forwarded, forward);
        }
        if (signal) {
            // 让本进程也以同一信号退出，Air 侧不会把正常终止看成异常退出码。
            process.kill(process.pid, signal);
            return;
        }
        process.exitCode = code ?? 1;
    });
    return child;
}

function main(argv = process.argv.slice(2), options = {}) {
    const packageRoot = options.packageRoot ?? path.resolve(__dirname, '..');
    const env = options.env ?? process.env;
    const binPath = resolveHarnessBin(packageRoot, {
        env,
        ...(options.exists === undefined ? {} : { exists: options.exists }),
    });
    if (binPath === undefined) {
        process.stderr.write(missingHarnessMessage(candidateHarnessBins(packageRoot, env)));
        process.exitCode = 1;
        return undefined;
    }
    return launchHarness(binPath, argv, { ...options, env });
}

module.exports = {
    ACP_VERSION_FLAG,
    BIN_OVERRIDE_ENV,
    DEFAULT_ACP_VERSION,
    EMBEDDED_HARNESS_BIN,
    HARNESS_BIN,
    HARNESS_PACKAGE,
    buildHarnessArgs,
    candidateHarnessBins,
    hasAcpVersionFlag,
    launchHarness,
    main,
    resolveHarnessBin,
};
