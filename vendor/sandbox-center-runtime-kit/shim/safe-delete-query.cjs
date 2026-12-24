'use strict';

const fs = require('fs');
const net = require('net');
const path = require('path');
const { spawnSync } = require('child_process');
const MAX_QUERY_BYTES = 8 * 1024 * 1024;

function querySync(request) {
    if (!process.env.CODEBUDDY_SAFE_DELETE_QUERY_ADDRESS || !process.env.CODEBUDDY_SAFE_DELETE_QUERY_CAPABILITY) return null;
    const env = { ...process.env };
    const input = JSON.stringify(request);
    if (Buffer.byteLength(input) > MAX_QUERY_BYTES) return null;
    delete env.NODE_OPTIONS;
    if (env.CODEBUDDY_NODE_RUN_AS_NODE === '1') env.ELECTRON_RUN_AS_NODE = '1';
    const result = spawnSync(env.CODEBUDDY_NODE_BIN || process.execPath, [__filename], {
        input, encoding: 'utf8', env, windowsHide: true,
        timeout: 3000, maxBuffer: MAX_QUERY_BYTES,
    });
    if (result.error || result.status !== 0) return null;
    try { return JSON.parse(result.stdout); } catch (_) { return null; }
}

function countTargetsSync(targets, limit) {
    const count = querySync({ targets, limit })?.count;
    return Number.isInteger(count) && count >= 0 && count <= limit ? count : null;
}

async function countTargetsAsync(targets, limit) {
    const request = { targets, limit };
    if (Buffer.byteLength(JSON.stringify(request)) > MAX_QUERY_BYTES) throw new Error('delete query input budget exceeded');
    return (await query(request)).count;
}

function normalizeDeleteTarget(target) {
    if (process.platform !== 'win32' || typeof target !== 'string') return target;
    if (/^[A-Za-z]:[\\/]/.test(target)) return target;
    const match = /^\/([A-Za-z])(?:\/(.*))?$/.exec(target);
    if (!match) return target;
    const rest = (match[2] || '').replace(/\//g, '\\');
    return rest ? `${match[1].toUpperCase()}:\\${rest}` : `${match[1].toUpperCase()}:\\`;
}

function* leaves(target, scan) {
    if (++scan.visited > 32768 || Date.now() > scan.deadline) throw new Error('delete query scan budget exceeded');
    let st;
    try { st = fs.lstatSync(target, { bigint: true }); } catch (error) {
        if (error.code === 'ENOENT') return;
        throw error;
    }
    if (st.isDirectory() && !st.isSymbolicLink()) {
        const directory = fs.opendirSync(target);
        try {
            for (let entry; (entry = directory.readSync()) !== null;) {
                yield* leaves(path.join(target, entry.name), scan);
            }
        } finally { directory.closeSync(); }
        return;
    }
    const birth = process.platform === 'linux' ? 0n : st.birthtimeNs;
    yield st.dev !== 0n && st.ino !== 0n && typeof birth === 'bigint'
        ? { path: target, identity: `${st.dev}:${st.ino}:${birth}` } : null;
}

async function query({ targets, limit }) {
    if (Array.isArray(targets)) targets = targets.map(normalizeDeleteTarget);
    if (!Array.isArray(targets) || targets.length > 32768 || targets.some(p => typeof p !== 'string' || !path.isAbsolute(p))
        || !Number.isInteger(limit) || limit <= 0 || limit > 9999) throw new Error('invalid delete query');
    const socket = net.createConnection(process.env.CODEBUDDY_SAFE_DELETE_QUERY_ADDRESS);
    let buffer = '';
    let waiter;
    let rejectWaiter;
    const timer = setTimeout(() => socket.destroy(new Error('delete query timed out')), 2000);
    socket.setEncoding('utf8');
    socket.on('data', data => {
        buffer += data;
        if (buffer.length > 65536) { socket.destroy(new Error('oversized delete query result')); return; }
        const newline = buffer.indexOf('\n');
        if (newline >= 0 && waiter) {
            const resolve = waiter;
            waiter = undefined;
            const line = buffer.slice(0, newline);
            buffer = buffer.slice(newline + 1);
            try { resolve(JSON.parse(line)); } catch (error) { rejectWaiter(error); }
        }
    });
    socket.on('error', error => { if (rejectWaiter) rejectWaiter(error); });
    socket.on('close', () => { if (rejectWaiter) rejectWaiter(new Error('delete query disconnected')); });
    try {
        await new Promise((resolve, reject) => {
            rejectWaiter = reject;
            socket.once('connect', resolve);
        });
        let count = 0;
        let candidates = [];
        let pendingCount = 0;
        let bytes = 0;
        const flush = async () => {
            let exempt = 0;
            if (candidates.length) {
                const response = await new Promise((resolve, reject) => {
                    waiter = resolve; rejectWaiter = reject;
                    socket.write(`${JSON.stringify({ command: 'CountCreatedDelete',
                        capability: process.env.CODEBUDDY_SAFE_DELETE_QUERY_CAPABILITY, candidates })}\n`);
                });
                if (response.ok !== true || !Number.isInteger(response.exemptCount)
                    || response.exemptCount < 0 || response.exemptCount > candidates.length) {
                    throw new Error('invalid delete query result');
                }
                exempt = response.exemptCount;
            }
            count += pendingCount - exempt;
            candidates = []; pendingCount = 0; bytes = 0;
        };
        const scan = { visited: 0, deadline: Date.now() + 1000 };
        for (const target of targets) {
            for (const candidate of leaves(target, scan)) {
                const size = candidate ? Buffer.byteLength(JSON.stringify(candidate)) : 0;
                if (pendingCount && (pendingCount === 256 || bytes + size > 65536)) {
                    await flush();
                    if (count >= limit) return { count: limit };
                }
                pendingCount++;
                if (candidate && size <= 65536) {
                    candidates.push(candidate); bytes += size;
                }
            }
        }
        await flush();
        return { count: Math.min(limit, count) };
    } finally {
        clearTimeout(timer);
        socket.destroy();
    }
}

if (require.main === module) {
    Promise.resolve().then(() => query(JSON.parse(fs.readFileSync(0, 'utf8'))))
        .then(result => { process.stdout.write(JSON.stringify(result)); })
        .catch(() => { process.exitCode = 1; });
}

module.exports = { countTargetsSync, countTargetsAsync };
