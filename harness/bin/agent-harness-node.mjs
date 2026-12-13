// Node entry for the Agent Harness embedded in the CodeBuddy package.
import { writeSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const harnessRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cbcRoot = path.resolve(harnessRoot, '..');
const cbcManifest = JSON.parse((await import('node:fs')).readFileSync(path.join(cbcRoot, 'package.json'), 'utf8'));
// Same contract the standalone binary uses. The shared runtime lives next to this
// entry; vendor / builtin / product files come from the cbc package root.
globalThis[Symbol.for('codebuddy.ai/agent-harness/embedded-codebuddy-runtime')] = Object.freeze({
    binPath: path.join(harnessRoot, 'server.cjs'),
    packageJsonPath: path.join(cbcRoot, 'package.json'),
    productRoot: cbcRoot,
    version: cbcManifest.version,
});

const { runAgentHarnessNodeMain } = await import('../lib/cli/node-main.mjs');
runAgentHarnessNodeMain(process.argv.slice(2), {
    reportFailure(error) {
        const message = error instanceof Error ? error.stack ?? error.message : String(error);
        writeSync(process.stderr.fd, `[agent-harness] ${message}\n`);
    },
});
