'use strict';
const assert = require('node:assert/strict');
const { spawn, spawnSync, execFileSync } = require('node:child_process');
const { mkdtempSync, writeFileSync, readFileSync } = require('node:fs');
const { rm } = require('node:fs/promises');
const { tmpdir } = require('node:os');
const path = require('node:path');
const { setTimeout: delay } = require('node:timers/promises');
const { test } = require('node:test');

const supervisor = path.join(__dirname, 'daemon-supervisor.cjs');
const policy = path.join(__dirname, 'no-orphans.cjs');
function alive(pid) {try {process.kill(pid, 0); return true;} catch {return false;}}
async function until(check, description) {
    for (let i = 0; i < 200; i++) {if (check()) {return;} await delay(25);}
    assert.fail(typeof description === 'function' ? description() : description);
}
function records(file) {
    try {return readFileSync(file, 'utf8').trim().split('\n').filter(Boolean).map(JSON.parse);} catch {return [];}
}

const hasBun = spawnSync('bun', ['--version'], { windowsHide: true }).status === 0;
for (const compiled of [false, true]) {
    test(`${compiled ? 'Bun SFE' : 'Node'} daemon survives starter exit, self-restarts, and supervisor exits after stop`, { timeout: 30000, skip: compiled && !hasBun }, async () => {
        const dir = mkdtempSync(path.join(tmpdir(), 'daemon-中文-'));
        const report = path.join(dir, 'report.jsonl');
        const worker = path.join(dir, 'worker.cjs');
        const starter = path.join(dir, 'starter.cjs');
        const stop = path.join(dir, 'restart');
        const append = `const fs=require('node:fs');const report=x=>fs.appendFileSync(${JSON.stringify(report)},JSON.stringify(x)+'\\n');`;
        const workerSource = `const s=require(${JSON.stringify(supervisor)});s.prepare('win32');require(${JSON.stringify(policy)}).install();
            ${append}
            const generation=Number(process.env.GENERATION||0);
            const c=require('node:child_process').spawn(${JSON.stringify(process.execPath)},['-e','setInterval(()=>{},1000)'],{stdio:'ignore',windowsHide:true});
            report({kind:'worker',pid:process.pid,child:c.pid,generation,value:process.env.TEST_VALUE});
            const timer=setInterval(async()=>{
                if(generation || !fs.existsSync(${JSON.stringify(stop)}))return;
                clearInterval(timer);
                try {await s.spawnDaemon(process.execPath,${compiled ? "['--serve']" : "[__filename,'--serve']"},{env:{...process.env,CODEBUDDY_SESSION_KIND:'daemon',GENERATION:'1'},cwd:process.cwd()});process.exit(0);}
                catch(e){report({error:e.message});process.exit(2);}
            },25);`;
        const starterSource = `const s=require(${JSON.stringify(supervisor)});const helper=s.prepare('win32');require(${JSON.stringify(policy)}).install();
            ${append}
            report({kind:'supervisor',pid:helper.pid});
            (async()=>{
                try {await s.spawnDaemon('missing-daemon-executable', ['--serve'],{env:{...process.env,CODEBUDDY_SESSION_KIND:'daemon'}});throw Error('missing executable accepted');}
                catch(e){if(!e.message.includes('missing-daemon-executable'))throw e;}
                const result=await s.spawnDaemon(process.execPath,${JSON.stringify(compiled ? ['--serve'] : [worker, '--serve'])},{env:{...process.env,CODEBUDDY_SESSION_KIND:'daemon',TEST_VALUE:'环境🚀'},cwd:${JSON.stringify(dir)}});
                report({kind:'started',pid:result.pid});
            })().catch(e=>{report({error:e.message});process.exitCode=1;});`;
        let executable = process.execPath;
        if (compiled) {
            const addon = path.join(__dirname, 'native', `win32-${process.arch}`, 'job-object.node');
            writeFileSync(starter, `globalThis.__CODEBUDDY_WINDOWS_JOB_NATIVE__=()=>require(${JSON.stringify(addon)});
                const supervisor=require(${JSON.stringify(supervisor)});
                if(process.argv[2]===supervisor.FLAG && process.send){supervisor.run();}
                else if(process.argv.includes('--serve')){${workerSource}}
                else {${starterSource}}`);
            executable = path.join(dir, process.platform === 'win32' ? 'fixture.exe' : 'fixture');
            execFileSync('bun', ['build', '--compile', starter, '--outfile', executable], { windowsHide: true, stdio: 'pipe' });
        } else {
            writeFileSync(worker, workerSource);
            writeFileSync(starter, starterSource);
        }
        const host = spawn(executable, compiled ? ['daemon', 'start'] : [starter, 'daemon', 'start'], { stdio: 'ignore', windowsHide: true });
        try {
            await until(() => records(report).some(x => x.kind === 'worker'), () => 'daemon did not report: ' + JSON.stringify(records(report)));
            await until(() => host.exitCode !== null, 'starter stayed alive after daemon startup');
            assert.equal(host.exitCode, 0);
            const first = records(report).find(x => x.kind === 'worker');
            assert.equal(first.value, '环境🚀');
            assert.ok(alive(first.pid), 'daemon must survive the starter Job');
            writeFileSync(stop, 'restart');
            await until(() => records(report).some(x => x.generation === 1), 'replacement daemon did not report');
            await until(() => !alive(first.pid), 'old daemon did not exit');
            const second = records(report).find(x => x.generation === 1);
            assert.ok(alive(second.pid), 'replacement must survive the old daemon Job');
            if (process.platform === 'win32') {
                await until(() => !alive(first.child), 'old daemon leaked its child');
            }
            process.kill(second.pid, 'SIGKILL');
            if (process.platform === 'win32') {
                await until(() => !alive(second.child), 'stopped daemon leaked its child');
            }
            const helper = records(report).find(x => x.kind === 'supervisor');
            await until(() => !alive(helper.pid), 'supervisor leaked after its last daemon stopped');
            assert.deepEqual(records(report).filter(x => x.error), []);
        } finally {
            host.kill('SIGKILL');
            for (const row of records(report)) {
                for (const pid of [row.pid, row.child]) {if (pid && alive(pid)) {process.kill(pid, 'SIGKILL');}}
            }
            // Windows may release the compiled executable after process exit.
            // Yield between bounded retries; keep the lifecycle assertions above.
            await rm(dir, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 });
        }
    });

}

test('--serve supervisor launches multiple --cron-run-task workers that survive host exit', { timeout: 20000 }, async () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'cron-supervisor-'));
    const report = path.join(dir, 'report.jsonl');
    const workerScript = path.join(dir, 'cron-worker.cjs');
    const serveHostScript = path.join(dir, 'serve-host.cjs');
    writeFileSync(workerScript, `
        const fs = require('node:fs');
        fs.appendFileSync(${JSON.stringify(report)}, JSON.stringify({
            kind: 'cron-worker',
            pid: process.pid,
            runner: process.env.CODEBUDDY_CRON_TASK_RUNNER,
            argv: process.argv.slice(2),
        }) + '\\n');
        setInterval(() => {}, 1000);
    `);
    writeFileSync(serveHostScript, `
        const s = require(${JSON.stringify(supervisor)});
        const helper = s.prepare('win32');
        const fs = require('node:fs');
        fs.appendFileSync(${JSON.stringify(report)}, JSON.stringify({ kind: 'supervisor', pid: helper.pid }) + '\\n');
        (async () => {
            const r1 = await s.spawnDaemon(process.execPath, [${JSON.stringify(workerScript)}, '--cron-run-task', 't1'], {
                env: { ...process.env, CODEBUDDY_CRON_TASK_RUNNER: '1' },
                cwd: ${JSON.stringify(dir)},
            });
            const r2 = await s.spawnDaemon(process.execPath, [${JSON.stringify(workerScript)}, '--cron-run-task', 't2'], {
                env: { ...process.env, CODEBUDDY_CRON_TASK_RUNNER: '1' },
                cwd: ${JSON.stringify(dir)},
            });
            fs.appendFileSync(${JSON.stringify(report)}, JSON.stringify({ kind: 'launched', pids: [r1.pid, r2.pid] }) + '\\n');
            process.exit(0);
        })().catch(e => {
            fs.appendFileSync(${JSON.stringify(report)}, JSON.stringify({ error: e.message }) + '\\n');
            process.exitCode = 1;
        });
    `);
    const host = spawn(process.execPath, [serveHostScript, '--serve', '--port', '18000'], { stdio: 'ignore', windowsHide: true });
    try {
        await until(() => records(report).filter(x => x.kind === 'cron-worker').length === 2, () => 'expected 2 cron workers: ' + JSON.stringify(records(report)));
        await until(() => host.exitCode !== null, 'serve host did not exit');
        assert.equal(host.exitCode, 0);
        const workers = records(report).filter(x => x.kind === 'cron-worker');
        assert.equal(workers.length, 2);
        assert.ok(workers.every(w => w.runner === '1' && alive(w.pid)), 'both detached cron workers must survive --serve exit');
        assert.deepEqual(records(report).filter(x => x.error), []);
    } finally {
        host.kill('SIGKILL');
        for (const row of records(report)) {
            const list = row.pids ?? (row.pid ? [row.pid] : []);
            for (const pid of list) { if (pid && alive(pid)) { process.kill(pid, 'SIGKILL'); } }
        }
        await rm(dir, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 });
    }
});

test('--serve supervisor rejects duplicate live daemon but allows starting replacement after previous daemon exits', { timeout: 20000 }, async () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'serve-daemon-restart-'));
    const report = path.join(dir, 'report.jsonl');
    const daemonScript = path.join(dir, 'daemon-worker.cjs');
    const serveHostScript = path.join(dir, 'serve-host.cjs');
    writeFileSync(daemonScript, `
        const fs = require('node:fs');
        const gen = process.env.GENERATION;
        fs.appendFileSync(${JSON.stringify(report)}, JSON.stringify({ kind: 'daemon', gen, pid: process.pid }) + '\\n');
        setInterval(() => {}, 1000);
    `);
    writeFileSync(serveHostScript, `
        const s = require(${JSON.stringify(supervisor)});
        const helper = s.prepare('win32');
        const fs = require('node:fs');
        fs.appendFileSync(${JSON.stringify(report)}, JSON.stringify({ kind: 'supervisor', pid: helper.pid }) + '\\n');
        (async () => {
            const d1 = await s.spawnDaemon(process.execPath, [${JSON.stringify(daemonScript)}, '--serve'], {
                env: { ...process.env, CODEBUDDY_SESSION_KIND: 'daemon', GENERATION: '1' },
                cwd: ${JSON.stringify(dir)},
            });
            let dupError = '';
            try {
                await s.spawnDaemon(process.execPath, [${JSON.stringify(daemonScript)}, '--serve'], {
                    env: { ...process.env, CODEBUDDY_SESSION_KIND: 'daemon', GENERATION: 'dup' },
                    cwd: ${JSON.stringify(dir)},
                });
            } catch (error) {
                dupError = error.message;
            }
            process.kill(d1.pid, 'SIGKILL');
            for (let i = 0; i < 100; i++) {
                try { process.kill(d1.pid, 0); } catch { break; }
                await new Promise(r => setTimeout(r, 20));
            }
            const d2 = await s.spawnDaemon(process.execPath, [${JSON.stringify(daemonScript)}, '--serve'], {
                env: { ...process.env, CODEBUDDY_SESSION_KIND: 'daemon', GENERATION: '2' },
                cwd: ${JSON.stringify(dir)},
            });
            fs.appendFileSync(${JSON.stringify(report)}, JSON.stringify({ kind: 'result', d1: d1.pid, d2: d2.pid, dupError }) + '\\n');
            process.exit(0);
        })().catch(e => {
            fs.appendFileSync(${JSON.stringify(report)}, JSON.stringify({ error: e.message }) + '\\n');
            process.exitCode = 1;
        });
    `);
    const host = spawn(process.execPath, [serveHostScript, '--serve', '--port', '18000'], { stdio: 'ignore', windowsHide: true });
    try {
        await until(() => records(report).some(x => x.kind === 'result'), () => 'expected result: ' + JSON.stringify(records(report)));
        await until(() => host.exitCode !== null, 'serve host did not exit');
        assert.equal(host.exitCode, 0);
        const result = records(report).find(x => x.kind === 'result');
        assert.match(result.dupError, /already handed off/);
        assert.ok(result.d2 && result.d2 !== result.d1 && alive(result.d2), 'replacement daemon must stay alive');
        assert.deepEqual(records(report).filter(x => x.error), []);
    } finally {
        host.kill('SIGKILL');
        for (const row of records(report)) {
            for (const pid of [row.pid, row.d1, row.d2]) { if (pid && alive(pid)) { process.kill(pid, 'SIGKILL'); } }
        }
        await rm(dir, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 });
    }
});

test('--serve WorkBuddy hosts skip supervisor pre-spawn on win32', { timeout: 15000 }, async () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'wb-serve-skip-'));
    const report = path.join(dir, 'report.jsonl');
    const probeScript = path.join(dir, 'wb-serve.cjs');
    writeFileSync(probeScript, `
        const s = require(${JSON.stringify(supervisor)});
        const helper = s.prepare('win32');
        const fs = require('node:fs');
        (async () => {
            let spawnError = '';
            try {
                await s.spawnDaemon(process.execPath, ['-e', ''], { env: process.env, cwd: ${JSON.stringify(dir)} });
            } catch (error) {
                spawnError = error.message;
            }
            fs.appendFileSync(${JSON.stringify(report)}, JSON.stringify({
                caseName: process.env.CASE_NAME,
                hasHelper: Boolean(helper),
                spawnError,
            }) + '\\n');
        })();
    `);
    const cases = [
        { CASE_NAME: 'host-desktop', CODEBUDDY_HOST: 'workbuddy-desktop' },
        { CASE_NAME: 'host-server', CODEBUDDY_HOST: 'workbuddy-server' },
        { CASE_NAME: 'ide-workbuddy', CLIENT_INFO_IDE_TYPE: 'WorkBuddy' },
    ];
    try {
        for (const extraEnv of cases) {
            const child = spawn(process.execPath, [probeScript, '--serve', '--port', '0'], {
                env: { ...process.env, ...extraEnv },
                stdio: 'ignore',
                windowsHide: true,
            });
            await until(() => child.exitCode !== null, () => `probe timed out for ${extraEnv.CASE_NAME}`);
            assert.equal(child.exitCode, 0);
        }
        const rows = records(report);
        assert.equal(rows.length, cases.length);
        for (const row of rows) {
            assert.equal(row.hasHelper, false, `${row.caseName} must not spawn a supervisor`);
            assert.match(row.spawnError, /Daemon supervisor unavailable/);
        }
    } finally {
        await rm(dir, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 });
    }
});

test('--serve supervisor exits cleanly when host exits without spawning workers', { timeout: 15000 }, async () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'serve-idle-exit-'));
    const report = path.join(dir, 'report.jsonl');
    const hostScript = path.join(dir, 'idle-serve.cjs');
    writeFileSync(hostScript, `
        const s = require(${JSON.stringify(supervisor)});
        const helper = s.prepare('win32');
        require('node:fs').appendFileSync(${JSON.stringify(report)}, JSON.stringify({ pid: helper?.pid ?? null }) + '\\n');
        setTimeout(() => process.exit(0), 50);
    `);
    const env = { ...process.env };
    delete env.CODEBUDDY_HOST;
    delete env.CLIENT_INFO_IDE_TYPE;
    const host = spawn(process.execPath, [hostScript, '--serve', '--auth', 'none'], {
        env,
        stdio: 'ignore',
        windowsHide: true,
    });
    try {
        await until(() => records(report).length === 1, 'expected supervisor pid record');
        await until(() => host.exitCode !== null, 'serve host did not exit');
        assert.equal(host.exitCode, 0);
        const [{ pid }] = records(report);
        assert.ok(pid, 'standalone --serve must pre-spawn supervisor');
        await until(() => !alive(pid), 'supervisor leaked after idle --serve exited');
    } finally {
        host.kill('SIGKILL');
        for (const row of records(report)) {
            if (row.pid && alive(row.pid)) { process.kill(row.pid, 'SIGKILL'); }
        }
        await rm(dir, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 });
    }
});
