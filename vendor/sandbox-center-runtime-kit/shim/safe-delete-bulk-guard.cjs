#!/usr/bin/env node
'use strict';

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const CONFIRM_MARKER = '[safe-delete][SAFE_DELETE_BULK_CONFIRM_REQUIRED]';
const REJECTED_MARKER = '[safe-delete][SAFE_DELETE_BULK_REJECTED]';
const ERROR_MARKER = '[safe-delete][SAFE_DELETE_BULK_GUARD_ERROR]';
// 与宿主权威值对齐（sandbox-cli safe-delete-bulk-guard.ts DEFAULT_SAFE_DELETE_BULK_THRESHOLD）。
// 正常链路宿主会经 CODEBUDDY_SAFE_DELETE_BULK_THRESHOLD 显式注入；此默认值仅在 env 缺失时兜底。
const DEFAULT_THRESHOLD = 50;
const LOCK_TIMEOUT_MS = 2000;
const STALE_LOCK_MS = 5 * 60 * 1000;
const TURN_STATE_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const TARGET_SAMPLE_LIMIT = 5;
const DISPLAY_COUNT_LIMIT = 9999;

class GuardError extends Error {}

function fail(message) {
    throw new GuardError(message);
}

function parseArgs(argv) {
    const command = argv[2];
    const targets = [];
    let scope;
    let stdin0 = false;
    for (let i = 3; i < argv.length; i++) {
        const arg = argv[i];
        if (arg === '--target') {
            const target = argv[++i];
            if (!target) fail('missing --target value');
            targets.push(target);
        } else if (arg === '--targets-stdin0') {
            stdin0 = true;
        } else if (arg === '--scope') {
            scope = argv[++i];
            if (!scope) fail('missing --scope value');
        } else {
            fail(`unknown argument: ${arg}`);
        }
    }
    if (stdin0) {
        // 万级目标不走 argv（ARG_MAX）；NUL 分隔保证含换行/空格的文件名不被拆分。
        let raw;
        try {
            raw = fs.readFileSync(0, 'utf8');
        } catch (error) {
            fail(`failed to read targets from stdin: ${error && error.message ? error.message : String(error)}`);
        }
        for (const item of raw.split('\0')) {
            if (item) targets.push(item);
        }
    }
    return { command, targets, scope };
}

function requireEnv(name) {
    const value = process.env[name];
    if (!value) fail(`${name} is not set`);
    return value;
}

function normalizeThreshold(value) {
    const raw = value === undefined || value === null || value === '' ? DEFAULT_THRESHOLD : value;
    const threshold = Number.parseInt(String(raw), 10);
    if (!Number.isFinite(threshold) || threshold <= 0) fail(`invalid threshold: ${value}`);
    return threshold;
}

function createSafeDeleteBulkGuardContext(input) {
    if (!input || !input.stateRoot || !input.sessionId || !input.toolCallId) {
        fail('missing bulk guard context');
    }
    const threshold = normalizeThreshold(input.threshold);
    const sessionId = input.sessionId;
    const conversationRequestId = input.conversationRequestId;
    const sessionHash = crypto.createHash('sha256').update(sessionId).digest('hex');
    const sessionDir = path.join(input.stateRoot, sessionHash);
    return {
        stateRoot: input.stateRoot,
        sessionId,
        toolCallId: input.toolCallId,
        requestId: conversationRequestId || input.toolCallId,
        threshold,
        conversationRequestId,
        sessionHash,
        sessionDir,
        statePath: path.join(sessionDir, 'state.json'),
    };
}

function getContext() {
    return createSafeDeleteBulkGuardContext({
        stateRoot: requireEnv('CODEBUDDY_SAFE_DELETE_BULK_STATE_DIR'),
        sessionId: requireEnv('CODEBUDDY_SESSION_ID'),
        toolCallId: requireEnv('CODEBUDDY_TOOL_CALL_ID'),
        conversationRequestId: process.env.CODEBUDDY_CONVERSATION_REQUEST_ID,
        threshold: process.env.CODEBUDDY_SAFE_DELETE_BULK_THRESHOLD || DEFAULT_THRESHOLD,
    });
}

function defaultState() {
    return { requests: {}, toolApprovals: {}, requestRejections: {} };
}

function normalizeState(parsed) {
    if (!parsed || typeof parsed !== 'object') return defaultState();
    return {
        requests: parsed.requests && typeof parsed.requests === 'object' ? parsed.requests : {},
        toolApprovals: parsed.toolApprovals && typeof parsed.toolApprovals === 'object' ? parsed.toolApprovals : {},
        requestRejections: parsed.requestRejections && typeof parsed.requestRejections === 'object' ? parsed.requestRejections : {},
    };
}

function readState(statePath, stateFs = fs) {
    try {
        return normalizeState(JSON.parse(stateFs.readFileSync(statePath, 'utf-8')));
    } catch (error) {
        if (error && error.code === 'ENOENT') return defaultState();
        fail(`failed to read state: ${error && error.message ? error.message : String(error)}`);
    }
}

function writeState(statePath, state, stateFs = fs) {
    const tmpPath = `${statePath}.${process.pid}.tmp`;
    try {
        stateFs.writeFileSync(tmpPath, `${JSON.stringify(state)}\n`, 'utf-8');
        for (let attempt = 0; ; attempt++) {
            try {
                stateFs.renameSync(tmpPath, statePath);
                return;
            } catch (error) {
                if (process.platform !== 'win32' || !error
                    || !['EACCES', 'EPERM', 'EBUSY'].includes(error.code) || attempt >= 14) throw error;
                sleepMs(Math.min(5 * 2 ** attempt, 100));
            }
        }
    } catch (error) {
        try { stateFs.rmSync(tmpPath, { force: true }); } catch (_) { /* best effort */ }
        throw error;
    }
}

function normalizeRequest(request, now) {
    if (!request || typeof request !== 'object') return { count: 0, updatedAt: now };
    return {
        count: Number.isFinite(request.count) ? request.count : 0,
        updatedAt: Number.isFinite(request.updatedAt) ? request.updatedAt : now,
    };
}

function normalizeToolApproval(approval, now) {
    if (!approval || typeof approval !== 'object') return { approved: false, updatedAt: now };
    return {
        approved: approval.approved === true,
        updatedAt: Number.isFinite(approval.updatedAt) ? approval.updatedAt : now,
    };
}

function normalizeRequestRejection(rejection, now) {
    if (!rejection || typeof rejection !== 'object') {
        return { rejected: false, updatedAt: now };
    }
    const targets = Array.isArray(rejection.targets)
        ? rejection.targets.filter(target => typeof target === 'string').slice(0, TARGET_SAMPLE_LIMIT)
        : [];
    return {
        rejected: rejection.rejected === true,
        updatedAt: Number.isFinite(rejection.updatedAt) ? rejection.updatedAt : now,
        count: Number.isFinite(rejection.count) ? rejection.count : 0,
        threshold: Number.isFinite(rejection.threshold) ? rejection.threshold : DEFAULT_THRESHOLD,
        targets,
        targetCount: Number.isFinite(rejection.targetCount) ? rejection.targetCount : targets.length,
    };
}

function pruneExpired(state, now) {
    let changed = false;
    const nextRequests = {};
    for (const [requestId, rawRequest] of Object.entries(state.requests)) {
        const request = normalizeRequest(rawRequest, now);
        if (now - request.updatedAt > TURN_STATE_TTL_MS) {
            changed = true;
            continue;
        }
        nextRequests[requestId] = request;
        if (
            !rawRequest
            || typeof rawRequest !== 'object'
            || rawRequest.count !== request.count
            || rawRequest.updatedAt !== request.updatedAt
        ) {
            changed = true;
        }
    }
    if (changed) state.requests = nextRequests;

    const nextToolApprovals = {};
    for (const [toolCallId, rawApproval] of Object.entries(state.toolApprovals)) {
        const approval = normalizeToolApproval(rawApproval, now);
        if (now - approval.updatedAt > TURN_STATE_TTL_MS) {
            changed = true;
            continue;
        }
        nextToolApprovals[toolCallId] = approval;
        if (
            !rawApproval
            || typeof rawApproval !== 'object'
            || rawApproval.approved !== approval.approved
            || rawApproval.updatedAt !== approval.updatedAt
        ) {
            changed = true;
        }
    }
    if (changed) state.toolApprovals = nextToolApprovals;

    const nextRequestRejections = {};
    for (const [requestId, rawRejection] of Object.entries(state.requestRejections || {})) {
        const rejection = normalizeRequestRejection(rawRejection, now);
        if (now - rejection.updatedAt > TURN_STATE_TTL_MS) {
            changed = true;
            continue;
        }
        if (rejection.rejected) {
            nextRequestRejections[requestId] = rejection;
        }
        if (
            !rawRejection
            || typeof rawRejection !== 'object'
            || rawRejection.rejected !== rejection.rejected
            || rawRejection.updatedAt !== rejection.updatedAt
            || rawRejection.count !== rejection.count
            || rawRejection.threshold !== rejection.threshold
            || rawRejection.targetCount !== rejection.targetCount
        ) {
            changed = true;
        }
    }
    if (changed) state.requestRejections = nextRequestRejections;
    return changed;
}

function sleepMs(ms) {
    try {
        Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
    } catch (_) {
        const end = Date.now() + ms;
        while (Date.now() < end) {
            // fallback for constrained Node runtimes
        }
    }
}

function removeStaleLock(lockDir, stateFs = fs) {
    try {
        const entries = stateFs.readdirSync?.(lockDir) ?? [];
        if (entries.length) {
            const owner = /^owner-([1-9]\d*)-[a-f0-9]{16}$/.exec(entries[0]);
            if (entries.length !== 1 || !owner) return false;
            try {
                process.kill(Number(owner[1]), 0);
                return false;
            } catch (error) {
                if (error.code !== 'ESRCH') return false;
            }
            // 只有成功移除旧持有者唯一标记的等待者才能继续，不能递归删除后来者的锁。
            stateFs.rmdirSync(path.join(lockDir, owner[0]));
        } else {
            // Python 和旧版守卫使用空目录锁，仍按原过期时间回收。
            const stat = stateFs.statSync(lockDir);
            if (!stat.isDirectory() || Date.now() - stat.mtimeMs <= STALE_LOCK_MS) return false;
        }
        stateFs.rmdirSync(lockDir);
        return true;
    } catch (_) {
        return false;
    }
}

function withLock(context, fn, stateFs = fs) {
    stateFs.mkdirSync(context.sessionDir, { recursive: true });
    const lockDir = path.join(context.sessionDir, '.lock');
    const started = Date.now();
    let retryFailure;
    for (;;) {
        if (retryFailure && Date.now() - started >= LOCK_TIMEOUT_MS) {
            fail(retryFailure);
        }
        try {
            stateFs.mkdirSync(lockDir);
            break;
        } catch (error) {
            if (process.platform === 'win32' && error && error.code === 'EPERM') {
                retryFailure = `failed to acquire lock: ${error.code}: ${error.message}`;
            } else if (!error || error.code !== 'EEXIST') {
                fail(`failed to acquire lock: ${error && error.message ? error.message : String(error)}`);
            } else {
                if (retryFailure) retryFailure = 'state lock timeout';
                if (removeStaleLock(lockDir, stateFs)) continue;
            }
            const remaining = LOCK_TIMEOUT_MS - (Date.now() - started);
            if (remaining < 0) {
                if (retryFailure) fail(retryFailure);
                fail('state lock timeout');
            }
            sleepMs(retryFailure ? Math.min(25, Math.max(0, remaining)) : 25);
        }
    }
    let owner;
    const release = () => {
        try {
            if (owner) stateFs.rmdirSync(owner);
            stateFs.rmdirSync(lockDir);
        } catch (_) { /* best effort */ }
    };
    let result;
    try {
        if (require.main === module) {
            const marker = path.join(lockDir, `owner-${process.pid}-${crypto.randomBytes(8).toString('hex')}`);
            stateFs.mkdirSync(marker);
            owner = marker;
        }
        result = fn(context.statePath);
    } catch (error) {
        release();
        throw error;
    }
    // CLI 需要等宿主核验和计数写回都结束后再释放锁。
    if (result instanceof Promise) return result.finally(release);
    release();
    return result;
}

function normalizeTargetPath(target) {
    if (process.platform !== 'win32' || typeof target !== 'string') return target;
    if (/^[A-Za-z]:[\\/]/.test(target)) return target;
    const msysMatch = target.match(/^\/([A-Za-z])(?:\/(.*))?$/);
    if (!msysMatch) return target;
    const drive = msysMatch[1].toUpperCase();
    const rest = (msysMatch[2] || '').replace(/\//g, '\\');
    return rest ? `${drive}:\\${rest}` : `${drive}:\\`;
}

function countTarget(target, remaining) {
    if (remaining <= 0) return 0;
    target = normalizeTargetPath(target);
    let stat;
    try {
        stat = fs.lstatSync(target);
    } catch (error) {
        if (error && error.code === 'ENOENT') return 0;
        fail(`failed to stat target: ${target}`);
    }
    if (!stat.isDirectory() || stat.isSymbolicLink()) return 1;

    let dir;
    try {
        dir = fs.opendirSync(target);
    } catch (_) {
        fail(`failed to read directory: ${target}`);
    }
    let count = 0;
    try {
        for (;;) {
            if (count >= remaining) break;
            const entry = dir.readSync();
            if (!entry) break;
            if (entry.isDirectory() && !entry.isSymbolicLink()) {
                count += countTarget(path.join(target, entry.name), remaining - count);
            } else {
                count += 1;
            }
        }
    } finally {
        try { dir.closeSync(); } catch (_) { /* best effort */ }
    }
    return count;
}

let brokerIpcCache;

function loadBrokerIpc() {
    if (brokerIpcCache !== undefined) return brokerIpcCache;
    try {
        brokerIpcCache = require('./broker-ipc-client.cjs');
    } catch (_) {
        brokerIpcCache = null;
    }
    return brokerIpcCache;
}

function tryBrokerDeleteCount(target) {
    if (process.platform !== 'darwin') return null;
    const command = process.env.CODEBUDDY_SANDBOX_HOST_FILE_OPERATION_COMMAND;
    const sessionId = process.env.CODEBUDDY_SANDBOX_BROKER_SESSION_ID;
    const socketPath = process.env.CODEBUDDY_SANDBOX_BROKER_IPC_ADDRESS;
    if (!command || !sessionId || !socketPath) return null;
    const brokerIpc = loadBrokerIpc();
    if (!brokerIpc || typeof brokerIpc.sendBrokerRequestSync !== 'function') return null;
    try {
        const request = require('./safe-delete-broker-delete.cjs').buildFileOperationRequest('delete_count', target, {
            runtime: process.env.CODEBUDDY_SANDBOX_BROKER_RUNTIME || 'bash',
        });
        const response = brokerIpc.sendBrokerRequestSync(request, { timeoutMs: 2000 });
        if (response && response.ok === true && Number.isInteger(response.bulkDeleteCount) && response.bulkDeleteCount >= 0) {
            return response.bulkDeleteCount;
        }
    } catch (_) {
        // 超时、协议旧版或异常时保守回退本地计数。
    }
    return null;
}

function countTargets(targets, limit) {
    if (process.env.CODEBUDDY_SAFE_DELETE_QUERY_ADDRESS
        && process.env.CODEBUDDY_SAFE_DELETE_QUERY_CAPABILITY) {
        try {
            const query = require('./safe-delete-query.cjs');
            const paths = targets.map(target => path.resolve(normalizeTargetPath(target)));
            // 独立守卫可直接等待 IPC，进程内的同步删除垫片仍需同步返回。
            if (require.main === module) {
                return query.countTargetsAsync(paths, limit).catch(() => countWithoutQuery(targets, limit));
            }
            const count = query.countTargetsSync(paths, limit);
            if (count !== null) return count;
        } catch (_) {
            // 辅助程序缺失或异常时保守回到原计数。
        }
    }
    return countWithoutQuery(targets, limit);
}

function countWithoutQuery(targets, limit) {
    let count = 0;
    for (const target of targets) {
        if (count >= limit) break;
        const remaining = limit - count;
        const brokerCount = tryBrokerDeleteCount(target);
        if (brokerCount !== null) {
            count += Math.min(brokerCount, remaining);
            continue;
        }
        count += countTarget(target, remaining);
    }
    return count;
}

function checkSafeDeleteBulkGuard(context, targets, stateFs = fs) {
    if (!targets || targets.length === 0) fail('check requires at least one target');
    if (process.env.CODEBUDDY_SAFE_DELETE_BULK_APPROVAL_ENABLED === '0') return { kind: 'allow' };
    return withLock(context, statePath => {
        const now = Date.now();
        const state = readState(statePath, stateFs);
        const pruned = pruneExpired(state, now);
        const rejection = normalizeRequestRejection(state.requestRejections && state.requestRejections[context.toolCallId], now);
        if (rejection.rejected) {
            if (pruned) writeState(statePath, state, stateFs);
            return {
                kind: 'rejected',
                payload: {
                    count: rejection.count,
                    threshold: rejection.threshold,
                    scope: 'turn',
                    targets: rejection.targets,
                    targetCount: rejection.targetCount,
                },
            };
        }
        const count = countTargets(targets, DISPLAY_COUNT_LIMIT);
        const finish = deleteCount => applyCount(statePath, state, pruned, now, deleteCount);
        return count instanceof Promise ? count.then(finish) : finish(count);
    }, stateFs);

    function applyCount(statePath, state, pruned, now, deleteCount) {
        const request = normalizeRequest(state.requests[context.toolCallId], now);
        const approval = normalizeToolApproval(state.toolApprovals[context.toolCallId], now);
        if (deleteCount === 0) {
            if (pruned) writeState(statePath, state, stateFs);
            return { kind: 'allow' };
        }
        const totalCount = request.count + deleteCount;
        if (!approval.approved && totalCount >= context.threshold) {
            if (pruned) writeState(statePath, state, stateFs);
            return {
                kind: 'confirmRequired',
                payload: {
                    count: totalCount,
                    threshold: context.threshold,
                    scope: 'turn',
                    targets: targets.slice(0, TARGET_SAMPLE_LIMIT),
                    targetCount: targets.length,
                },
            };
        }
        state.requests[context.toolCallId] = { count: totalCount, updatedAt: now };
        writeState(statePath, state, stateFs);
        return { kind: 'allow' };
    }
}

function signalFilePath(context) {
    return path.join(context.sessionDir, `signal-${context.toolCallId}.json`);
}

function writeSignalFile(context, signal, stateFs = fs) {
    try {
        stateFs.mkdirSync(context.sessionDir, { recursive: true });
        const tmpPath = `${signalFilePath(context)}.${process.pid}.tmp`;
        stateFs.writeFileSync(tmpPath, `${JSON.stringify(signal)}\n`, 'utf-8');
        stateFs.renameSync(tmpPath, signalFilePath(context));
    } catch (_) {
        // Best-effort: stderr marker is the fallback.
    }
}

function checkSafeDeleteBulkGuardTargets(targets, stateFs = fs) {
    if (!targets || targets.length === 0) fail('check requires at least one --target');
    const context = getContext();
    const decision = checkSafeDeleteBulkGuard(context, targets, stateFs);
    const finish = result => formatDecision(context, result, stateFs);
    return decision instanceof Promise ? decision.then(finish) : finish(decision);
}

function formatDecision(context, decision, stateFs) {
    if (decision.kind === 'confirmRequired') {
        writeSignalFile(context, { type: 'confirmRequired', payload: decision.payload }, stateFs);
        return {
            kind: 'confirmRequired',
            exitCode: 2,
            message: `${CONFIRM_MARKER} ${JSON.stringify(decision.payload)}`,
        };
    }
    if (decision.kind === 'rejected') {
        writeSignalFile(context, { type: 'rejected', payload: decision.payload }, stateFs);
        return {
            kind: 'rejected',
            exitCode: 3,
            message: `${REJECTED_MARKER} ${JSON.stringify(decision.payload)}`,
        };
    }
    return { kind: 'allow', exitCode: 0 };
}

async function handleCheck(args) {
    const result = await checkSafeDeleteBulkGuardTargets(args.targets);
    if (result.kind !== 'allow') {
        process.stderr.write(`${result.message}\n`);
        process.exit(result.exitCode);
    }
}

// 每行对应一次 Remove-Item，读到完整请求才检查，关闭 stdin 即退出。
async function serveSync() {
    const maxLine = 8 * 1024 * 1024;
    process.stdout.write('READY 1\n');
    let pending = '';
    for await (const chunk of process.stdin.setEncoding('utf8')) {
        pending += chunk;
        let end;
        while ((end = pending.indexOf('\n')) !== -1) {
            if (end > maxLine) fail('oversized sync request');
            const { id, targets } = JSON.parse(pending.slice(0, end).trim());
            pending = pending.slice(end + 1);
            if (typeof id !== 'string' || !/^[a-f0-9]{32}$/.test(id)
                || !Array.isArray(targets) || targets.some(target => typeof target !== 'string' || !path.isAbsolute(target))) {
                fail('invalid sync request');
            }
            let reply;
            try {
                const result = await checkSafeDeleteBulkGuardTargets(targets);
                reply = result.kind === 'allow' ? 'ALLOW' : result.message;
            } catch (error) {
                // 只返回固定错误类别，避免将文件系统异常中的路径写入协议。
                reply = error instanceof GuardError && error.message === 'state lock timeout' ? 'ERROR lock-timeout' : 'ERROR check';
            }
            process.stdout.write(`${id} ${reply}\n`);
        }
        if (pending.length > maxLine) fail('oversized sync request');
    }
    if (pending) fail('incomplete sync request');
}

function approveSafeDeleteBulkGuard(context, scope) {
    if (scope && scope !== 'turn') fail('approve requires scope turn');
    withLock(context, statePath => {
        const now = Date.now();
        const state = readState(statePath);
        pruneExpired(state, now);
        state.toolApprovals[context.toolCallId] = { approved: true, updatedAt: now };
        writeState(statePath, state);
    });
}

function rejectSafeDeleteBulkGuard(context, payload) {
    const normalized = normalizeRequestRejection({ ...payload, rejected: true }, Date.now());
    withLock(context, statePath => {
        const now = Date.now();
        const state = readState(statePath);
        pruneExpired(state, now);
        state.requests[context.toolCallId] = {
            count: normalized.count,
            updatedAt: now,
        };
        state.requestRejections[context.toolCallId] = {
            rejected: true,
            updatedAt: now,
            count: normalized.count,
            threshold: normalized.threshold,
            targets: normalized.targets,
            targetCount: normalized.targetCount,
        };
        delete state.toolApprovals[context.toolCallId];
        writeState(statePath, state);
    });
}

function handleApprove(args) {
    if (args.scope && args.scope !== 'turn') fail('approve requires scope turn');
    approveSafeDeleteBulkGuard(getContext(), args.scope);
}

async function main() {
    const args = parseArgs(process.argv);
    if (args.command === 'sync') return serveSync();
    if (args.command === 'check') return handleCheck(args);
    if (args.command === 'approve') return handleApprove(args);
    fail(`unknown command: ${args.command || '(empty)'}`);
}

module.exports = {
    approveSafeDeleteBulkGuard,
    checkSafeDeleteBulkGuard,
    checkSafeDeleteBulkGuardTargets,
    createSafeDeleteBulkGuardContext,
    rejectSafeDeleteBulkGuard,
    DEFAULT_THRESHOLD,
    CONFIRM_MARKER,
    REJECTED_MARKER,
    ERROR_MARKER,
};

if (require.main === module) {
    main().catch(error => {
        process.stderr.write(`${ERROR_MARKER} ${error && error.message ? error.message : String(error)}\n`);
        process.exit(1);
    });
}
