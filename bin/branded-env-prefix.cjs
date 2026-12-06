/**
 * 定制版环境变量前缀别名（issue #153571 问题 8）。
 *
 * 语义：把 `<branding.envPrefix>_X` 归一化写回 `CODEBUDDY_X`，消费方（约 650 个变量、
 * 上万处 process.env 读取）零改动。必须在 bundle 求值之前执行：
 *   - bin/codebuddy 自身在加载产物前就读 STARTUP_PROFILE / FORCE_*_BUNDLE 等开关；
 *   - src/node/cli/tui-flags.ts 在模块顶层用 ??= 写默认值，晚于它会让品牌值失效。
 *
 * 三条边界（详见 localdocs/issues-153571/方案-环境变量前缀.md）：
 *   1. 冲突时品牌前缀优先（覆盖同名规范键），只记键名，不记值；
 *   2. 映射后删除源键——三张按字面名擦洗的表（request-context-env /
 *      environment-key-policy / local-pty STRIP_KEYS）不认别名，留下副本会让嵌套 CLI
 *      重新归一化出已被剥掉的开关（#161432）；
 *   3. RESERVED 里是宿主↔CLI 的内部 IPC/身份键，不参与别名，源键原样保留。
 *
 * 本文件必须是纯 CJS：node 直接 require、bun 编译期打包、TS 侧 import（配 .d.cts）。
 */
'use strict';

/** 与 customization.json schema 共用同一条规则（两处一致性由单测锁住）。 */
const BRAND_ENV_PREFIX_RE = /^[A-Z][A-Z0-9]{1,15}$/;
const CANONICAL_PREFIX = 'CODEBUDDY';
/** 归一化报告：launcher 不写 stderr（TUI 首帧前），由 interceptor 首次运行时消费。 */
const REPORT_KEY = Symbol.for('codebuddy.brandedEnvAliases');

/** 宿主↔CLI 的内部 IPC / 进程身份键：不对外承诺别名，源键保留。 */
const RESERVED = new Set([
    'CODEBUDDY_JOB_INNER_ENTRY',
    'CODEBUDDY_JOB_ID',
    'CODEBUDDY_JOB_CONTROL_SOCKET',
    'CODEBUDDY_HOST_CAPABILITIES',
    'CODEBUDDY_SESSION_KIND',
    'CODEBUDDY_REUSE_REQUEST_FILE',
    'CODEBUDDY_AUTH_SESSION_FILE_DESCRIPTOR',
    'CODEBUDDY_API_KEY_FILE_DESCRIPTOR',
    'CODEBUDDY_AUTH_TOKEN_FILE_DESCRIPTOR',
    'CODEBUDDY_AUTH_SNAPSHOT_PATH',
    'CODEBUDDY_RUNTIME_INSTANCE_ID',
    'CODEBUDDY_SIDECAR_READY_SOCKET',
    'CODEBUDDY_SIDECAR_READY_TOKEN',
    'CODEBUDDY_SIDECAR_READY_SESSION_ID',
    'CODEBUDDY_SIDECAR_CREDENTIAL_BOOTSTRAP_SOCKET',
]);

/**
 * 把 env 里所有 `<prefix>_X` 写回 `CODEBUDDY_X`。
 *
 * - 前缀与后缀都按大写比较（Windows 的 process.env 不区分大小写，但 Object.keys
 *   返回原始写法；不统一会漏掉 acme_x 这类输入）。
 * - 规范键已存在时仍以品牌值为准，并记一条冲突。
 * - 源键在映射后删除（RESERVED 命中的除外）。
 */
function applyBrandedEnvAliases(options) {
    const opts = options || {};
    const env = opts.env || process.env;
    const prefix = opts.prefix;
    const report = { prefix: '', applied: [], conflicts: [], skipped: [] };

    if (typeof prefix !== 'string' || !BRAND_ENV_PREFIX_RE.test(prefix) || prefix === CANONICAL_PREFIX) {
        return report;
    }

    report.prefix = prefix;
    const head = prefix + '_';
    for (const key of Object.keys(env)) {
        const upper = key.toUpperCase();
        if (!upper.startsWith(head)) { continue; }

        const suffix = upper.slice(head.length);
        const target = CANONICAL_PREFIX + '_' + suffix;
        if (!suffix || !/^CODEBUDDY_[A-Z0-9_]+$/.test(target) || RESERVED.has(target)) {
            report.skipped.push(key);
            continue;
        }

        const value = env[key];
        if (target in env) {
            if (env[target] !== value) { report.conflicts.push(target); }
        } else {
            report.applied.push(target);
        }
        env[target] = value;
        delete env[key];
    }
    return report;
}

/**
 * 从 customization.json 读取 branding.envPrefix 后归一化。
 *
 * 读不到文件 / JSON 坏了 / 字段缺失都静默跳过：报错口径只保留 bootstrap 的 zod 校验，
 * 启动链路上不允许因为别名失败而阻断进程。
 */
function applyBrandedEnvAliasesFromFile(options) {
    const opts = options || {};
    const env = opts.env || process.env;
    if (!opts.configPath) { return undefined; }

    let prefix;
    try {
        const raw = JSON.parse(require('fs').readFileSync(opts.configPath, 'utf8'));
        prefix = raw && raw.branding && raw.branding.envPrefix;
    } catch {
        return undefined;
    }

    const report = applyBrandedEnvAliases({ env, prefix });
    try { globalThis[REPORT_KEY] = report; } catch { /* 只用于日志，失败不影响启动 */ }
    return report;
}

module.exports = {
    BRAND_ENV_PREFIX_RE,
    CANONICAL_PREFIX,
    RESERVED,
    REPORT_KEY,
    applyBrandedEnvAliases,
    applyBrandedEnvAliasesFromFile,
};
