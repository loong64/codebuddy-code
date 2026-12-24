/**
 * CodeBuddy Node safe-delete shim
 *
 * Loaded by node-language-shim.cjs. Installs only delete-protection hooks.
 */

'use strict';

const fs = require('fs');
const path = require('path');
const os = require('os');
const url = require('url');
const { execFileSync } = require('child_process');
const openReportFileSync = fs.openSync.bind(fs);
const writeReportFileSync = fs.writeSync.bind(fs);
const closeReportFileSync = fs.closeSync.bind(fs);
// 供进程内 bulk guard 读写状态与锁目录使用，避开本模块的删除拦截和后续加载的 brokered-fs hook。
const rawStateFs = {
    statSync: fs.statSync.bind(fs),
    readFileSync: fs.readFileSync.bind(fs),
    writeFileSync: fs.writeFileSync.bind(fs),
    renameSync: fs.renameSync.bind(fs),
    mkdirSync: fs.mkdirSync.bind(fs),
    rmdirSync: fs.rmdirSync.bind(fs),
    rmSync: fs.rmSync.bind(fs),
};

const SESSION_ID = process.env.CODEBUDDY_SESSION_ID
    || process.env.CLAUDE_SESSION_ID;

if (!SESSION_ID) {
    return;
}

const SAFE_DELETE_ENABLED = process.env.CODEBUDDY_SAFE_DELETE_ENABLED !== '0';

if (!SAFE_DELETE_ENABLED) {
    return;
}

if (global.__CODEBUDDY_NODE_SAFE_DELETE_SHIM_LOADED__) {
    return;
}
global.__CODEBUDDY_NODE_SAFE_DELETE_SHIM_LOADED__ = true;

const PLATFORM = process.platform; // 'darwin' | 'win32' | 'linux' | ...
const REPORT_PATH = process.env.CODEBUDDY_SAFE_DELETE_REPORT_PATH;
const nativeDeleteScope = PLATFORM === 'win32' ? new (require('async_hooks').AsyncLocalStorage)() : null;

function normalizePathForCompare(filePath) {
    let resolved = path.resolve(filePath);
    try {
        resolved = fs.realpathSync.native ? fs.realpathSync.native(filePath) : fs.realpathSync(filePath);
    } catch (_) {
        // Non-existent paths still need stable comparison for native error passthrough.
    }
    return PLATFORM === 'win32' ? resolved.toLowerCase() : resolved;
}

const BULK_REPLAY_FILE = process.env.CODEBUDDY_SAFE_DELETE_BULK_REPLAY_FILE;
function loadBulkReplayPaths(replayFile) {
    const entries = new Map();
    if (!replayFile) return entries;
    try {
        const paths = JSON.parse(fs.readFileSync(replayFile, 'utf8'));
        if (Array.isArray(paths)) paths.forEach((item, index) => {
            if (typeof item === 'string') entries.set(normalizePathForCompare(item), index);
        });
    } catch (_) { entries.clear(); }
    return entries;
}

const BULK_REPLAY_PATHS = loadBulkReplayPaths(BULK_REPLAY_FILE);

function isUsableTempRoot(filePath) {
    try {
        const resolved = path.resolve(filePath);
        if (path.parse(resolved).root === resolved) return false;
        return fs.statSync(resolved).isDirectory();
    } catch (_) {
        return false;
    }
}

function buildOsTmpDirs() {
    const candidates = [
        os.tmpdir(),
    ];
    if (PLATFORM !== 'win32') {
        candidates.push('/tmp');
        candidates.push('/private/tmp');
    }

    const roots = [];
    const seen = new Set();
    for (const candidate of candidates) {
        if (!candidate || !isUsableTempRoot(candidate)) continue;
        const root = normalizePathForCompare(candidate);
        if (seen.has(root)) continue;
        seen.add(root);
        roots.push(root);
    }
    return roots;
}

const OS_TMP_DIRS = buildOsTmpDirs();

function isUnderAnyTempDir(absPath, roots, normalizedTarget) {
    if (roots.length === 0) return false;
    const target = normalizedTarget === undefined ? normalizePathForCompare(absPath) : normalizedTarget;
    return roots.some(root => {
        const rel = path.relative(root, target);
        return !!rel && rel !== '..' && !rel.startsWith(`..${path.sep}`) && !path.isAbsolute(rel);
    });
}

function buildNpmCacheTmpDirs() {
    const candidates = [];
    const configuredCache = process.env.npm_config_cache || process.env.NPM_CONFIG_CACHE;
    if (configuredCache) {
        candidates.push(path.join(configuredCache, '_cacache', 'tmp'));
    }

    if (PLATFORM === 'win32') {
        const localAppData = process.env.LOCALAPPDATA;
        if (localAppData) candidates.push(path.join(localAppData, 'npm-cache', '_cacache', 'tmp'));
    } else {
        const homeDir = os.homedir();
        if (homeDir) candidates.push(path.join(homeDir, '.npm', '_cacache', 'tmp'));
    }

    const roots = [];
    const seen = new Set();
    for (const candidate of candidates) {
        if (!candidate || !isUsableTempRoot(candidate)) continue;
        const root = normalizePathForCompare(candidate);
        if (seen.has(root)) continue;
        seen.add(root);
        roots.push(root);
    }
    return roots;
}

const NPM_CACHE_TMP_DIRS = buildNpmCacheTmpDirs();
const WORKBUDDY_CONFIG_DIRS = [
    process.env.WORKBUDDY_CONFIG_DIR,
    process.env.CODEBUDDY_CONFIG_DIR,
].filter(candidate => candidate && candidate.trim())
    .map(candidate => normalizePathForCompare(candidate.trim()));
const NPM_CACHE_LOG_DIRS = [
    PLATFORM === 'win32' && process.env.LOCALAPPDATA
        ? path.join(process.env.LOCALAPPDATA, 'npm-cache', '_logs')
        : null,
    PLATFORM !== 'win32' && os.homedir()
        ? path.join(os.homedir(), '.npm', '_logs')
        : null,
    ...WORKBUDDY_CONFIG_DIRS.map(configDir =>
        path.join(configDir, 'binaries', 'node', 'cli-connector-cache', '_logs')
    ),
].filter(Boolean).map(root => normalizePathForCompare(root));

function isNpmCacheLogFile(absPath, normalizedTarget) {
    if (NPM_CACHE_LOG_DIRS.length === 0) return false;
    const target = normalizedTarget === undefined ? normalizePathForCompare(absPath) : normalizedTarget;
    const baseName = path.basename(target);
    if (!baseName.toLowerCase().endsWith('.log')) return false;
    const parent = normalizePathForCompare(path.dirname(target));
    return NPM_CACHE_LOG_DIRS.includes(parent);
}

function isManagedNodeStagingName(name) {
    const match = name.match(/^\.[^/\\]+-([A-Za-z0-9_-]{6,})$/);
    return !!match && /[A-Za-z]/.test(match[1]) && /\d/.test(match[1]);
}

function isManagedNodeStagingRoot(parts, nodeModulesIndex) {
    if (parts[nodeModulesIndex] !== 'node_modules') return false;
    const stagingName = parts[nodeModulesIndex + 1];
    if (!stagingName || !isManagedNodeStagingName(stagingName)) return false;
    return (parts[2] === 'versions' && nodeModulesIndex === 4)
        || (parts[2] === 'cli-connector-packages' && nodeModulesIndex >= 3);
}

function isWorkBuddyManagedNodeInstallStagingPath(absPath, normalizedTarget) {
    if (WORKBUDDY_CONFIG_DIRS.length === 0) return false;
    const target = normalizedTarget === undefined ? normalizePathForCompare(absPath) : normalizedTarget;
    return WORKBUDDY_CONFIG_DIRS.some(configDir => {
        const rel = path.relative(configDir, target);
        if (!rel || rel === '..' || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel)) {
            return false;
        }

        const parts = rel.split(path.sep).filter(Boolean);
        if (parts[0] !== 'binaries' || parts[1] !== 'node') return false;
        return parts.some((part, index) => part === 'node_modules' && isManagedNodeStagingRoot(parts, index));
    });
}

function isNodeModulesSegment(name) {
    return (PLATFORM === 'win32' ? name.toLowerCase() : name) === 'node_modules';
}

// 父目录按物理路径判定、最后一级不跟随：经链接落到 node_modules 外的对象不放行。
function isNodeModulesPath(absPath, originalPath) {
    if (!absPath.split(path.sep).some(isNodeModulesSegment)) return false;
    try {
        if (originalPath !== absPath && fs.realpathSync.native(originalPath) !== fs.realpathSync.native(absPath)) return false;
        const parts = path.join(fs.realpathSync.native(path.dirname(absPath)), path.basename(absPath)).split(path.sep);
        for (let index = parts.length - 1; index >= 0; index--) {
            if (isNodeModulesSegment(parts[index])) {
                return fs.lstatSync(parts.slice(0, index + 1).join(path.sep)).isDirectory();
            }
        }
    } catch (_) { /* 无法确认时保留删除保护。 */ }
    return false;
}

// Playwright 用 mkdir/rmdir __dirlock 做并发锁，进回收站会破坏锁的原子性。
// 首次安装时目录尚不存在，按调用时解析，不能在加载期过滤。
// 缓存目录须为真实目录，父目录按物理路径判定、最后一级不跟随：经链接进出该目录的对象不放行。
function isPlaywrightCachePath(absPath) {
    if (PLATFORM !== 'darwin') return false;
    const homeDir = os.homedir();
    if (!homeDir) return false;
    const cacheDir = path.join(homeDir, 'Library', 'Caches', 'ms-playwright');
    try {
        if (!fs.lstatSync(cacheDir).isDirectory()) return false;
        const base = path.basename(absPath);
        if (!base || base === '.' || base === '..') return false;
        const target = path.join(fs.realpathSync.native(path.dirname(absPath)), base);
        if (/[\\/]$/.test(absPath) && fs.lstatSync(target).isSymbolicLink()) return false;
        const rel = path.relative(fs.realpathSync.native(cacheDir), target);
        return !!rel && rel !== '..' && !rel.startsWith(`..${path.sep}`) && !path.isAbsolute(rel);
    } catch (_) {
        return false;
    }
}

function inspectDeleteTarget(absPath, originalPath) {
    const normalizedTarget = normalizePathForCompare(absPath);
    // 原生重跑先消费一次记录。豁免路径同样参与匹配，重建后的对象仍交给原有删除逻辑。
    let replayed = false;
    const index = BULK_REPLAY_PATHS.get(normalizedTarget);
    if (index !== undefined && process.env.CODEBUDDY_WINDOWS_NATIVE_DELETE === '1') {
        BULK_REPLAY_PATHS.delete(normalizedTarget);
        // 与 Bash、Python、PowerShell 共用清单索引，只有独占创建成功的进程可以跳过。
        try {
            rawStateFs.writeFileSync(BULK_REPLAY_FILE + '.' + index, '', { flag: 'wx' });
            replayed = true;
        } catch (_) { /* 记录已消费或无法确认时保留原生错误。 */ }
    }
    const bypass = isUnderAnyTempDir(absPath, OS_TMP_DIRS, normalizedTarget)
        || isUnderAnyTempDir(absPath, NPM_CACHE_TMP_DIRS, normalizedTarget)
        || isPlaywrightCachePath(absPath)
        || isNpmCacheLogFile(absPath, normalizedTarget)
        || isWorkBuddyManagedNodeInstallStagingPath(absPath, normalizedTarget)
        || isNodeModulesPath(absPath, originalPath);
    const st = bypass && !replayed ? undefined : safeLstat(absPath);
    const skip = st === null && (replayed || BULK_REPLAY_PATHS.has(normalizedTarget));
    return { bypass, st, skip };
}

function isUserExcludedPath(absPath, originalPath = absPath) {
    try {
        const roots = JSON.parse(process.env.CODEBUDDY_SAFE_DELETE_EXCLUDED_PATHS || '[]');
        if (!Array.isArray(roots) || roots.length === 0) return false;
        return require('./safe-delete-excluded-paths.cjs').isUserExcludedPath(absPath, originalPath, roots);
    } catch (_) {
        return false;
    }
}

function recordReport(operation, absPath) {
    if (!REPORT_PATH) return;
    let fd;
    try {
        fd = openReportFileSync(REPORT_PATH, 'a');
        writeReportFileSync(
            fd,
            `${JSON.stringify({
                operation,
                runtime: 'node',
                path: absPath,
                timestamp: Date.now(),
            })}\n`,
            null,
            'utf8',
        );
    } catch (_) {
        // Reporting is best-effort and must never change delete semantics.
    } finally {
        if (fd !== undefined) {
            try { closeReportFileSync(fd); } catch (_) { /* ignore */ }
        }
    }
}

function checkBulkDeleteGuard(absPath) {
    const guardPath = process.env.CODEBUDDY_SAFE_DELETE_BULK_GUARD;
    if (!process.env.CODEBUDDY_SAFE_DELETE_BULK_STATE_DIR || !process.env.CODEBUDDY_TOOL_CALL_ID) {
        return;
    }
    if (!guardPath || !fs.existsSync(guardPath)) {
        throw new Error(`[safe-delete][SAFE_DELETE_BULK_GUARD_ERROR] msg=helper-unavailable guard=${guardPath || 'unset'}`);
    }
    let result;
    try {
        const bulkGuard = require(guardPath);
        result = bulkGuard.checkSafeDeleteBulkGuardTargets([absPath], rawStateFs);
    } catch (e) {
        throw new Error(`[safe-delete][SAFE_DELETE_BULK_GUARD_ERROR] ${(e && e.message) || String(e)}`);
    }
    if (result.kind !== 'allow') {
        throw new Error(result.message);
    }
}

// ---------------------------------------------------------------------------
// 平台分发
// ---------------------------------------------------------------------------

// ---- 解析 genie-trash binary 路径 ----
// 优先使用 GENIE_TRASH_DIR 环境变量（由 buildSafeDeleteEnv() 注入），
// 解决打包后 extraResources（<Resources>/vendor/genie-trash/）与
// shim（app.asar.unpacked/cli/vendor/shim/）不共父目录的路径错位问题。
// 开发环境 fallback: ../genie-trash/ 相对 __dirname
function resolveTrashBin() {
    const ext = PLATFORM === 'win32' ? '.exe' : '';
    const fileName = `${PLATFORM}-${process.arch}${ext}`;
    if (process.env.GENIE_TRASH_DIR) {
        return path.join(process.env.GENIE_TRASH_DIR, fileName);
    }
    return path.resolve(__dirname, '..', 'genie-trash', fileName);
}

// ---- 尝试 native binary，不可用则降级 ----
let _trashBinAvailable = null; // null=未探测, true=可用, false=不可用

function trashViaBinary(absPath) {
    if (_trashBinAvailable === false) return false; // 已知不可用，快速短路
    const existed = pathStillExists(absPath);
    try {
        execFileSync(resolveTrashBin(), [absPath], {
            stdio: ['ignore', 'pipe', 'pipe'],
            timeout: 5_000,
        });
        _trashBinAvailable = true;
        return true;
    } catch (e) {
        // ENOENT：binary 不存在，进程生命周期内不会凭空出现，缓存禁用
        if (e.code === 'ENOENT') {
            _trashBinAvailable = false;
            return false;
        }
        // EACCES：权限问题可能是临时状态（如 chmod +x 后恢复），不缓存
        if (e.code === 'EACCES') {
            return false;
        }
        // Windows 上 trash crate 的 IFileOperation::GetAnyOperationsAborted 会误报 true，
        // 但 PerformOperations 实际已删除文件。以文件系统事实为准：调用前在、调用后没了 = 删除成功。
        // 仅 Windows 启用：根因是 Win32 独有 API，非 Windows 上失败原因未知，不应静默吞掉。
        // 参考 https://github.com/maxkagamine/wsl-tools 的 recycle_bin.rs
        if (PLATFORM === 'win32' && existed && !pathStillExists(absPath)) {
            _trashBinAvailable = true;
            return true;
        }
        // binary 已启动但对该路径操作失败（exit code 1）或超时——向上抛，不真删
        const detail = e.stderr ? e.stderr.toString().trim() : '';
        throw new Error(`[safe-delete] 操作失败: ${detail || e.message}`);
    }
}

/**
 * 把文件/目录移入系统回收站。
 * 优先 native binary（性能最优），不可用时自动降级到平台实现。
 * 同步调用，失败抛错（fail-closed，调用方不得真删）。
 *
 * @param {string} absPath 绝对路径
 */
function trashItem(absPath) {
    // 优先 native binary
    if (trashViaBinary(absPath)) return;

    // ---- 降级：当前平台实现（全部保留） ----
    if (PLATFORM === 'darwin') {
        return trashOnMac(absPath);
    }
    if (PLATFORM === 'win32') {
        return trashOnWindows(absPath);
    }
    // linux / freebsd / 其它 POSIX
    return trashOnFreedesktop(absPath);
}

// ----- macOS -----

const DARWIN_TRASH_PYTHON_SCRIPT = `
import os
import sys
from ctypes import Structure, byref, c_char, c_char_p, cdll
from ctypes.util import find_library

path = sys.argv[1]
foundation_path = find_library("Foundation")
coreservices_path = find_library("CoreServices")
if not foundation_path or not coreservices_path:
    print("Foundation/CoreServices unavailable", file=sys.stderr)
    sys.exit(1)

Foundation = cdll.LoadLibrary(foundation_path)
CoreServices = cdll.LoadLibrary(coreservices_path)
GetMacOSStatusCommentString = Foundation.GetMacOSStatusCommentString
GetMacOSStatusCommentString.restype = c_char_p
FSPathMakeRefWithOptions = CoreServices.FSPathMakeRefWithOptions
FSMoveObjectToTrashSync = CoreServices.FSMoveObjectToTrashSync

class FSRef(Structure):
    _fields_ = [("hidden", c_char * 80)]

def status_to_message(code: int) -> str:
    raw = GetMacOSStatusCommentString(code)
    if not raw:
        return f"OSStatus {code}"
    return raw.decode("utf-8", errors="replace")

path_b = os.fsencode(path)
fp = FSRef()
rc = FSPathMakeRefWithOptions(path_b, 0x01, byref(fp), None)
if rc:
    print(status_to_message(rc), file=sys.stderr)
    sys.exit(1)

rc = FSMoveObjectToTrashSync(byref(fp), None, 0)
if rc:
    print(status_to_message(rc), file=sys.stderr)
    sys.exit(1)
`.trim();

function pathStillExists(absPath) {
    if (fs.existsSync(absPath)) {
        return true;
    }
    try {
        // existsSync 对 dangling symlink 返回 false，lstat 可识别该场景。
        fs.lstatSync(absPath);
        return true;
    } catch (_) {
        return false;
    }
}

function trashOnMac(absPath) {
    execFileSync('python3', ['-', absPath], {
        input: DARWIN_TRASH_PYTHON_SCRIPT,
        stdio: ['pipe', 'ignore', 'pipe'],
        timeout: 10_000,
    });
    // API 调用成功后追加存在性校验：路径仍在原处视为失败（fail-closed）。
    if (pathStillExists(absPath)) {
        throw new Error('File still exists after python ctypes trash command');
    }
}

// ----- Windows -----

function trashOnWindows(absPath) {
    // 用 Microsoft.VisualBasic.FileIO.FileSystem 的 SendToRecycleBin 选项
    // 它对文件和目录有不同的 API：DeleteFile / DeleteDirectory
    const stat = fs.lstatSync(absPath);
    const method = stat.isDirectory() ? 'DeleteDirectory' : 'DeleteFile';
    // 路径中的单引号需双写（PowerShell 单引号字符串）
    const escaped = absPath.replace(/'/g, "''");
    const script = [
        '$ErrorActionPreference = "Stop"',
        'Add-Type -AssemblyName Microsoft.VisualBasic',
        `[Microsoft.VisualBasic.FileIO.FileSystem]::${method}('${escaped}',`
            + ' [Microsoft.VisualBasic.FileIO.UIOption]::OnlyErrorDialogs,'
            + ' [Microsoft.VisualBasic.FileIO.RecycleOption]::SendToRecycleBin)',
    ].join('; ');
    execFileSync('powershell', ['-NoProfile', '-NonInteractive', '-Command', script], {
        stdio: ['ignore', 'ignore', 'pipe'],
        timeout: 15_000,
        windowsHide: true,
    });
}

// ----- Linux freedesktop -----

const HOME = os.homedir();
const XDG_DATA_HOME = process.env.XDG_DATA_HOME || path.join(HOME, '.local', 'share');
const TRASH_FILES = path.join(XDG_DATA_HOME, 'Trash', 'files');
const TRASH_INFO = path.join(XDG_DATA_HOME, 'Trash', 'info');

let _dirsEnsured = false;

function trashOnFreedesktop(absPath) {
    // freedesktop spec 要求 trash 目录权限 0700
    if (!_dirsEnsured) {
        fs.mkdirSync(TRASH_FILES, { recursive: true, mode: 0o700 });
        fs.mkdirSync(TRASH_INFO, { recursive: true, mode: 0o700 });
        _dirsEnsured = true;
    }

    const baseName = path.basename(absPath);
    // writeTrashInfo 内部使用原子 wx 写入 + EEXIST 重试，消除 TOCTOU 窗口
    const { destFiles, destInfo } = writeTrashInfo(absPath, baseName);

    try {
        fs.renameSync(absPath, destFiles);
    } catch (e) {
        if (e.code === 'EXDEV') {
            // 跨设备：copy + delete 回退（参照 Python send2trash 的 shutil.move 回退）
            try {
                const st = fs.lstatSync(absPath);
                if (st.isDirectory()) {
                    copyRecursiveSync(absPath, destFiles);
                    origRmSync
                        ? origRmSync(absPath, { recursive: true, force: true })
                        : removeRecursiveSync(absPath);
                } else {
                    fs.copyFileSync(absPath, destFiles);
                    origUnlinkSync(absPath);
                }
                return;
            } catch (copyErr) {
                // copy 也失败 / 源删除失败 → 清理 trashinfo 和已复制到 trash 的文件
                try { origUnlinkSync(destInfo); } catch (_) { /* ignore */ }
                try {
                    if (fs.existsSync(destFiles)) {
                        origRmSync
                            ? origRmSync(destFiles, { recursive: true, force: true })
                            : removeRecursiveSync(destFiles);
                    }
                } catch (_) { /* ignore */ }
                throw copyErr;
            }
        }
        // 其他错误（权限不足等）→ 清理 trashinfo，向上抛
        try { origUnlinkSync(destInfo); } catch (_) { /* ignore */ }
        throw e;
    }
}

/**
 * 递归删除目录（origRmSync 不可用时的回退）。
 */
function removeRecursiveSync(dirPath) {
    const entries = fs.readdirSync(dirPath, { withFileTypes: true });
    for (const entry of entries) {
        const full = path.join(dirPath, entry.name);
        if (entry.isDirectory()) {
            removeRecursiveSync(full);
        } else {
            origUnlinkSync(full);
        }
    }
    origRmdirSync(dirPath);
}

/**
 * 递归复制目录（fs.cpSync 不可用时的回退，Node < 16.7）。
 */
function copyRecursiveSync(src, dest) {
    if (fs.cpSync) {
        fs.cpSync(src, dest, { recursive: true });
        return;
    }
    fs.mkdirSync(dest, { recursive: true });
    const entries = fs.readdirSync(src, { withFileTypes: true });
    for (const entry of entries) {
        const srcFull = path.join(src, entry.name);
        const destFull = path.join(dest, entry.name);
        if (entry.isDirectory()) {
            copyRecursiveSync(srcFull, destFull);
        } else {
            fs.copyFileSync(srcFull, destFull);
        }
    }
}

/**
 * 写入 .trashinfo 文件并返回 dest 路径。
 *
 * 使用原子 writeFileSync('wx') + EEXIST 重试，缩小 existsSync→write 之间的
 * TOCTOU 窗口（另一进程在检查与写入之间创建同名文件时可重试）。
 *
 * 命名策略: baseName, baseName.2, baseName.3, ...（freedesktop spec 兼容）
 *
 * @param {string} absPath  原始文件绝对路径（用于写入 trashinfo 的 Path 字段）
 * @param {string} baseName 文件名（不含目录），用于构造 trash 中的目标名
 * @returns {{ destFiles: string, destInfo: string, trashedName: string }}
 */
function writeTrashInfo(absPath, baseName) {
    const deletionDate = new Date().toISOString().replace(/\.\d{3}Z$/, '');
    const escapedPath = absPath.split('/').map(s => {
        return s.replace(/[^\x20-\x7E]/g, c => encodeURIComponent(c));
    }).join('/');
    const info = `[Trash Info]\nPath=${escapedPath}\nDeletionDate=${deletionDate}\n`;

    let name = baseName;
    let i = 2;
    const nextName = () => {
        name = `${baseName}.${i++}`;
        if (i > 1000) {
            throw new Error('Too many trash name conflicts');
        }
    };
    while (true) {
        const destFiles = path.join(TRASH_FILES, name);
        const destInfo = path.join(TRASH_INFO, name + '.trashinfo');
        // 半残留场景：files 存在但 info 缺失，必须避开，避免后续 rename 覆盖旧文件
        if (fs.existsSync(destFiles)) {
            nextName();
            continue;
        }
        try {
            // wx：原子创建，若文件已存在抛 EEXIST → 自增重试
            fs.writeFileSync(destInfo, info, { flag: 'wx', mode: 0o600 });
            // 竞争窗口：若另一进程在本次写入后创建了同名 files，删除刚写入的 info 并重试
            if (fs.existsSync(destFiles)) {
                try { origUnlinkSync(destInfo); } catch (_) { /* ignore */ }
                nextName();
                continue;
            }
            return { destFiles, destInfo, trashedName: name };
        } catch (e) {
            if (e.code === 'EEXIST') {
                nextName();
                continue;
            }
            throw e;
        }
    }
}

// ---------------------------------------------------------------------------
// broker IPC delete：优先走 HostFileOperation delete → host service → trash
// ---------------------------------------------------------------------------

function tryBrokerDelete(absPath, opts) {
    let deleteBroker;
    try {
        deleteBroker = require('./safe-delete-broker-delete.cjs');
    } catch (_) {
        return { status: 'unavailable' };
    }
    return deleteBroker.tryBrokerDeleteDetailed(absPath, {
        runtime: 'node',
        recursive: !!(opts && opts.recursive),
        force: !!(opts && opts.force),
        reportTrash: absPath => recordReport('trash', absPath),
    });
}

/**
 * 按 Node fs 契约构造 broker 删除失败的错误：上层库靠 err.code 分支（如锁库把 ENOENT 当作已释放）。
 * 策略拒绝/待审批映射为 EACCES；宿主执行失败沿用 Center 回传的 errorCode。
 * @returns {Error|null} null 表示 force 删除遇到 ENOENT，按 rm -f 语义视为成功
 */
function brokerDeleteError(absPath, response, opts) {
    const decision = response && response.decision;
    const detail = response && typeof response.error === 'string' ? response.error : '';
    const hostCode = decision === 'host-op' && typeof response.errorCode === 'string'
        && /^E[A-Z0-9]+$/.test(response.errorCode) ? response.errorCode : null;
    if (hostCode === 'ENOENT' && opts && opts.force) return null;

    const code = hostCode || 'EACCES';
    const suffix = [decision && `decision=${decision}`, detail].filter(Boolean).join(', ');
    const message = hostCode
        ? `[safe-delete] broker delete failed (${code}): path=${absPath}`
        : `[safe-delete] broker denied delete: path=${absPath}`;
    const error = new Error(suffix ? `${message} (${suffix})` : message);
    error.code = code;
    const errno = os.constants.errno[code];
    if (typeof errno === 'number') error.errno = -errno;
    error.path = absPath;
    return error;
}

// ---------------------------------------------------------------------------
// 核心：尝试移入回收站。broker 拒绝或回收站失败一律抛错，不降级真删。
// ---------------------------------------------------------------------------

/**
 * true=已处理；false=排除或原生递归内部调用；'native'=由 wrapper 执行并报告原生删除。
 * @param {string} absPath 绝对路径
 */
function tryTrash(absPath, opts, originalPath) {
    // 原生递归删除会重入 fs 包装，同一棵树只核算一次批量确认。
    if (nativeDeleteScope && nativeDeleteScope.getStore()) return false;
    checkBulkDeleteGuard(absPath);

    const brokerResult = tryBrokerDelete(absPath, opts);
    if (brokerResult.status === 'ok') {
        return true;
    }
    if (brokerResult.status === 'denied') {
        const error = brokerDeleteError(absPath, brokerResult.response, opts);
        if (!error) return true;
        throw error;
    }

    // 用户排除仅跳过回收站，仍须先经过批量删除检查和 broker 裁决。
    if (isUserExcludedPath(absPath, originalPath)) return false;

    // Windows 原生 Hook 与 center 承接删除，与备份开关无关；失败不换 helper 重试。
    if (PLATFORM === 'win32'
        && process.env.CODEBUDDY_SAFE_DELETE_SANDBOX === '1') {
        return 'native';
    }

    trashItem(absPath);
    recordReport('trash', absPath);
    return true;
}

function runNativeDelete(absPath, operation, callback) {
    if (callback) {
        return nativeDeleteScope.run(true, () => operation((error, ...values) => {
            // 用户回调里的新删除不属于这次原生递归，必须重新检查并报告。
            nativeDeleteScope.run(undefined, () => {
                if (!error) recordReport('native-delete', absPath);
                callback(error, ...values);
            });
        }));
    }
    const result = nativeDeleteScope.run(true, operation);
    if (result && typeof result.then === 'function') {
        return result.then(value => {
            recordReport('native-delete', absPath);
            return value;
        });
    }
    recordReport('native-delete', absPath);
    return result;
}


// 保存原始引用（必须在所有 patch 之前）
const origUnlinkSync = fs.unlinkSync.bind(fs);
const origRmdirSync = fs.rmdirSync.bind(fs);
const origRmSync = fs.rmSync ? fs.rmSync.bind(fs) : null;

const origUnlink = fs.unlink.bind(fs);
const origRmdir = fs.rmdir.bind(fs);
const origRm = fs.rm ? fs.rm.bind(fs) : null;

const origPromisesUnlink = fs.promises ? fs.promises.unlink.bind(fs.promises) : null;
const origPromisesRmdir = fs.promises ? fs.promises.rmdir.bind(fs.promises) : null;
const origPromisesRm = fs.promises && fs.promises.rm ? fs.promises.rm.bind(fs.promises) : null;

/**
 * 将 fs API 的 filePath 参数转为绝对路径。
 * 处理 URL 对象（如 new URL('file:///tmp/x')），避免 String(URL) 产生无效路径绕过 shim。
 * @param {string|Buffer|URL} filePath
 * @returns {string} 绝对路径
 */
function toAbsPath(filePath) {
    if (filePath instanceof URL) {
        return url.fileURLToPath(filePath);
    }
    // 防御跨 VM context 的 URL 对象（instanceof 跨 realm 返回 false）
    if (filePath && typeof filePath === 'object' && filePath.href && typeof filePath.protocol === 'string') {
        return url.fileURLToPath(filePath);
    }
    const raw = String(filePath);
    // 保留链接后的 ..，由文件系统解析；path.resolve 会先折叠到错误的邻居。
    if (path.isAbsolute(raw)) return raw;
    const driveRelative = PLATFORM === 'win32' && /^[a-z]:/i.test(raw);
    const cwd = driveRelative ? path.resolve(`${raw.slice(0, 2)}.`) : process.cwd();
    return `${cwd}${path.sep}${driveRelative ? raw.slice(2) : raw}`;
}


function makeSyncWrapper(orig, requireDir) {
    return function (filePath, ...rest) {
        if (nativeDeleteScope && nativeDeleteScope.getStore()) return orig(filePath, ...rest);
        const absPath = toAbsPath(filePath);
        const { bypass, st, skip } = inspectDeleteTarget(absPath, filePath);
        if (skip) return undefined;
        if (bypass || st === null) return orig(filePath, ...rest);
        if (st) {
            if (requireDir !== st.isDirectory()) return orig(filePath, ...rest);
            if (requireDir && !(rest[0] && rest[0].recursive) && !isDirEmpty(absPath)) return orig(filePath, ...rest);
        }

        const action = tryTrash(absPath, rest[0] && typeof rest[0] === 'object' ? rest[0] : undefined, filePath);
        if (action === 'native') return runNativeDelete(absPath, () => orig(filePath, ...rest));
        if (!action) {
            return orig(filePath, ...rest);
        }
        return undefined;
    };
}

/**
 * 安全的 lstat：区分 ENOENT（文件不存在）和其他错误（EACCES/ELOOP 等）。
 * @returns {object|null|undefined}
 *   Stats 对象 — 成功
 *   null — 文件不存在 (ENOENT)
 *   undefined — 无法获取状态（EACCES/ELOOP 等），调用方应回退原生
 */
function safeLstat(absPath) {
    try { return fs.lstatSync(absPath); } catch (e) {
        if (e.code === 'ENOENT') return null;
        return undefined;
    }
}

function isDirEmpty(absPath) {
    try { return fs.readdirSync(absPath).length === 0; } catch (_) { return false; }
}

function makeCallbackWrapper(orig, requireDir) {
    return function (filePath, ...rest) {
        if (nativeDeleteScope && nativeDeleteScope.getStore()) return orig(filePath, ...rest);
        const cb = rest[rest.length - 1];
        // 保持 Node callback API 参数校验语义：
        // callback 缺失/非函数时交还原生抛 ERR_INVALID_ARG_TYPE，
        // 不应在参数非法时触发 safe-delete。
        if (typeof cb !== 'function') {
            return orig(filePath, ...rest);
        }
        const absPath = toAbsPath(filePath);
        const { bypass, st, skip } = inspectDeleteTarget(absPath, filePath);
        if (skip) return process.nextTick(() => cb(null));
        if (bypass || st === null) return orig(filePath, ...rest);
        if (st) {
            if (requireDir && !st.isDirectory()) return orig(filePath, ...rest);
            if (!requireDir && st.isDirectory()) return orig(filePath, ...rest);
        }
        // rmdir 不带 {recursive: true} 时，非空目录交还原生抛 ENOTEMPTY
        // rest 可能是 [callback] 或 [options, callback]
        const opts = rest[0] && typeof rest[0] === 'object' ? rest[0] : null;
        if (requireDir && st && !(opts && opts.recursive) && !isDirEmpty(absPath)) return orig(filePath, ...rest);

        let action;
        try {
            action = tryTrash(absPath, opts || undefined, filePath);
            if (!action) return orig(filePath, ...rest);
        } catch (e) {
            if (typeof cb === 'function') {
                process.nextTick(() => cb(e));
                return;
            }
            throw e;
        }
        if (action === 'native') {
            return runNativeDelete(absPath, done => orig(filePath, ...rest.slice(0, -1), done), cb);
        }
        if (typeof cb === 'function') process.nextTick(() => cb(null));
    };
}

function makePromiseWrapper(orig, requireDir) {
    return async function (filePath, ...rest) {
        if (nativeDeleteScope && nativeDeleteScope.getStore()) return orig(filePath, ...rest);
        const absPath = toAbsPath(filePath);
        const { bypass, st, skip } = inspectDeleteTarget(absPath, filePath);
        if (skip) return undefined;
        if (bypass || st === null) return orig(filePath, ...rest);
        if (st) {
            if (requireDir && !st.isDirectory()) return orig(filePath, ...rest);
            if (!requireDir && st.isDirectory()) return orig(filePath, ...rest);
        }
        // rmdir 不带 {recursive: true} 时，非空目录交还原生抛 ENOTEMPTY
        const opts = rest[0] || null;
        if (requireDir && st && !(opts && opts.recursive) && !isDirEmpty(absPath)) return orig(filePath, ...rest);

        const action = tryTrash(absPath, opts || undefined, filePath);
        if (action === 'native') return runNativeDelete(absPath, () => orig(filePath, ...rest));
        if (!action) return orig(filePath, ...rest);
        return undefined;
    };
}

// ----- rm / rmSync / promises.rm（支持 recursive / force）-----

/**
 * @returns {{ done: boolean, native?: boolean }}
 *   done=true  → 已移入回收站，调用方返回成功
 *   done=false → 前置条件不满足（ENOENT / stat 错误 / 非 recursive 删目录），调用方走原生
 *   throws     → 回收站操作失败（fail-closed），调用方不得真删
 */
function tryRm(absPath, opts, originalPath) {
    const { bypass, st, skip } = inspectDeleteTarget(absPath, originalPath);
    if (skip) return { done: true };
    if (bypass) return { done: false };

    const recursive = !!(opts && opts.recursive);
    const force = !!(opts && opts.force);

    if (st === null) {
        if (force) return { done: true }; // force + 不存在 = 静默成功
        return { done: false }; // 让原生抛 ENOENT
    }
    // 非 recursive 删目录 → 让原生抛 EISDIR / ENOTEMPTY
    if (st && st.isDirectory() && !recursive) {
        return { done: false };
    }

    const action = tryTrash(absPath, opts, originalPath);
    return { done: action === true, native: action === 'native' };
}

function wrappedRmSync(filePath, options) {
    if (nativeDeleteScope && nativeDeleteScope.getStore()) return origRmSync(filePath, options);
    const absPath = toAbsPath(filePath);
    const r = tryRm(absPath, options || {}, filePath);
    if (r.native) return runNativeDelete(absPath, () => origRmSync(filePath, options));
    if (r.done) return undefined;
    return origRmSync(filePath, options);
}

function wrappedRm(filePath, options, callback) {
    if (nativeDeleteScope && nativeDeleteScope.getStore()) return origRm(filePath, options, callback);
    let opts, cb;
    if (typeof options === 'function') { opts = {}; cb = options; }
    else { opts = options || {}; cb = callback; }

    // 保持 Node callback API 参数校验语义：
    // fs.rm 的 callback 必填，缺失/非函数时应先报参数错，
    // 且不触发任何删除动作（包括 safe-delete / 真删）。
    if (typeof cb !== 'function') {
        const err = new TypeError('The "cb" argument must be of type function.');
        err.code = 'ERR_INVALID_ARG_TYPE';
        throw err;
    }

    const absPath = toAbsPath(filePath);
    let r;
    try {
        r = tryRm(absPath, opts, filePath);
    } catch (e) {
        // trash 失败（fail-closed）：传给 callback 或同步抛出
        if (typeof cb === 'function') return process.nextTick(() => cb(e));
        throw e;
    }

    if (r.native) {
        return runNativeDelete(absPath, done => typeof options === 'function'
            ? origRm(filePath, done)
            : origRm(filePath, options, done), cb);
    }
    if (r.done) {
        if (typeof cb === 'function') return process.nextTick(() => cb(null));
        return undefined;
    }
    return origRm(filePath, options, callback);
}

async function wrappedPromisesRm(filePath, options) {
    if (nativeDeleteScope && nativeDeleteScope.getStore()) return origPromisesRm(filePath, options);
    const absPath = toAbsPath(filePath);
    const r = tryRm(absPath, options || {}, filePath);
    if (r.native) return runNativeDelete(absPath, () => origPromisesRm(filePath, options));
    if (r.done) return undefined;
    return origPromisesRm(filePath, options);
}


// ---------------------------------------------------------------------------
// 安装 safe-delete patch
// ---------------------------------------------------------------------------

fs.unlinkSync = makeSyncWrapper(origUnlinkSync, false);
fs.rmdirSync = makeSyncWrapper(origRmdirSync, true);
if (origRmSync) fs.rmSync = wrappedRmSync;

fs.unlink = makeCallbackWrapper(origUnlink, false);
fs.rmdir = makeCallbackWrapper(origRmdir, true);
if (origRm) fs.rm = wrappedRm;

if (fs.promises) {
    fs.promises.unlink = makePromiseWrapper(origPromisesUnlink, false);
    fs.promises.rmdir = makePromiseWrapper(origPromisesRmdir, true);
    if (origPromisesRm) fs.promises.rm = wrappedPromisesRm;
}

try {
    require('module').syncBuiltinESMExports?.();
} catch (_) {
    // Best-effort only. CommonJS fs patching above remains active.
}
