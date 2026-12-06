'use strict';

const fs = require('node:fs');
const { fileURLToPath } = require('node:url');
const { sendBrokerRequest, sendBrokerRequestSync } = require('./broker-ipc-client.cjs');

// 保留原始路径（包括符号链接后的 ..），异步操作以发起调用时的 cwd 为准。
function replayRoot(target, options) {
    if (options?.recursive !== true) return;
    try {
        if (target instanceof URL) target = fileURLToPath(target);
        if (Buffer.isBuffer(target)) {
            const decoded = target.toString();
            if (!Buffer.from(decoded).equals(target)) return;
            target = decoded;
        }
        if (typeof target === 'string' && target) {
            return { target, absolute: target.startsWith('/') ? target : process.cwd() + '/' + target };
        }
    } catch { /* 路径校验与报错交给 Node。 */ }
}

function missingRoot(error, root) {
    return root && error?.code === 'ENOENT' && error.syscall === 'lstat' && error.path === root.target;
}

function request(root, operation) {
    return { command: 'sandbox.broker.file_operation', operation, path: root.absolute, runtime: 'node' };
}

function deletedDirectory(reply) {
    return reply.ok === true && reply.replayed === true && (reply.mode & fs.constants.S_IFMT) === fs.constants.S_IFDIR;
}

async function replay(root) {
    try {
        if (deletedDirectory(await sendBrokerRequest(request(root, 'delete_replay')))) {
            return deletedDirectory(await sendBrokerRequest(request(root, 'delete_replay_consume')));
        }
    } catch { /* Center 未确认时保留原 ENOENT。 */ }
    return false;
}

if (process.platform === 'darwin' && process.env.CODEBUDDY_SAFE_DELETE_BULK_REPLAY_FILE
    && process.env.CODEBUDDY_SANDBOX_BROKER_CAPABILITY && process.env.CODEBUDDY_SANDBOX_BROKER_EXECUTION_ATTEMPT_ID) {
    const { rmSync, rm } = fs;
    const promiseRm = fs.promises.rm;
    fs.rmSync = function (target, options) {
        const root = replayRoot(target, options);
        try {
            return rmSync(target, options);
        } catch (error) {
            if (missingRoot(error, root)) {
                try {
                    if (deletedDirectory(sendBrokerRequestSync(request(root, 'delete_replay')))
                        && deletedDirectory(sendBrokerRequestSync(request(root, 'delete_replay_consume')))) return;
                } catch { /* Center 未确认时保留原 ENOENT。 */ }
            }
            throw error;
        }
    };
    fs.rm = function (target, options, callback) {
        const root = replayRoot(target, options);
        if (!root || typeof callback !== 'function') return rm(target, options, callback);
        return rm(target, options, error => {
            if (!missingRoot(error, root)) return callback(error);
            replay(root).then(done => process.nextTick(callback, done ? null : error));
        });
    };
    fs.promises.rm = async function (target, options) {
        const root = replayRoot(target, options);
        try {
            return await promiseRm(target, options);
        } catch (error) {
            if (missingRoot(error, root) && await replay(root)) return;
            throw error;
        }
    };
    require('node:module').syncBuiltinESMExports();
}
