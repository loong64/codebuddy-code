import { createRequire } from 'node:module';
import path from 'node:path';
/**
 * Reuse Agent CLI's process-owned, strict kill-on-close Job. The OS owns its
 * lifetime; no JS finalizer, parent watcher, or caller-controlled close handle.
 */
export function ensureWindowsJob({ addonPath, platform = process.platform, loadBinding = createRequire(import.meta.url), }) {
    if (platform !== 'win32' || !path.win32.isAbsolute(addonPath)) {
        throw new Error('Windows no-orphans requires Windows and an absolute addon path');
    }
    const binding = loadBinding(addonPath);
    if (typeof binding?.ensureKillOnCloseJob !== 'function'
        || typeof binding.isProcessInJob !== 'function'
        || binding.ensureKillOnCloseJob() !== true
        || binding.isProcessInJob(process.pid) !== true) {
        throw new Error('Windows no-orphans Job initialization failed');
    }
    return Object.freeze({
        addonPath,
        isProcessInJob: (pid) => binding.isProcessInJob(pid) === true,
    });
}
