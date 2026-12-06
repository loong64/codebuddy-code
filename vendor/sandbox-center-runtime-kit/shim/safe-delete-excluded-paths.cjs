'use strict';

/**
 * 用户删除保护排除名单匹配，Node shim 与 safe-bin 共用。
 *
 * 字面条目：目录及其子路径；根以下任一级是链接时不排除。
 * 通配条目沿用 Center：`*` 不跨分隔符，`**` 可跨层，`?` 匹配单个非分隔符字符。
 * 末段为字面名称时包含子树，通配末段需显式追加 /**。
 * 第一个通配段起的每一级都不能是链接，
 * 否则 `**\/dist` 这类条目会经链接把名单外的对象直接删除。
 */

const nodeFs = require('fs');
const nodePath = require('path');

function isUserExcludedPath(absPath, originalPath, roots, deps = {}) {
    const fs = deps.fs || nodeFs;
    const path = deps.path || nodePath;
    const platform = deps.platform || process.platform;
    try {
        const normalize = value => normalizeForMatch(path.resolve(value), platform);
        const original = path.resolve(absPath);
        // native 保留链接后 .. 的实际语义；默认 realpathSync 会先消除 ..。
        if (originalPath !== original && fs.realpathSync.native(originalPath) !== fs.realpathSync.native(original)) return false;
        const target = normalize(original);
        const noLinkBelow = levels => {
            let current = original;
            for (let depth = levels; depth > 0; depth--) {
                if (fs.lstatSync(current).isSymbolicLink()) return false;
                current = path.dirname(current);
            }
            return true;
        };
        return roots.some(root => {
            if (typeof root !== 'string') return false;
            if (/[?*]/.test(root)) {
                const pattern = compilePattern(root, path, platform);
                const segments = splitPath(target, path);
                return matchesPattern(pattern.value, target.replace(/\/+$/, ''))
                    && noLinkBelow(segments.length - pattern.literalCount);
            }
            if (!path.isAbsolute(root)) return false;
            if (!normalizeForMatch(root, platform).replace(/\/+$/, '')) return false;
            const rel = path.relative(normalize(root), target);
            if (rel && (rel === '..' || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel))) return false;
            // 根以下任一级是链接时，原生删除可能作用到排除目录外的对象。
            return noLinkBelow(rel ? rel.split(path.sep).length : 0);
        });
    } catch (_) {
        return false;
    }
}

function splitPath(resolved, path) {
    const { root } = path.parse(resolved);
    return [root, ...resolved.slice(root.length).split(/[\\/]+/).filter(Boolean)];
}

function normalizeForMatch(value, platform) {
    const key = value.replace(/\\/g, '/').toLowerCase();
    return platform === 'darwin' ? key.replace(/^\/private(?=\/(?:tmp|var|etc)(?:\/|$))/, '') : key;
}

function compilePattern(raw, path, platform) {
    const rooted = path.isAbsolute(raw);
    let value = normalizeForMatch(rooted ? path.resolve(raw) : raw, platform).replace(/\/+$/, '');
    const segments = rooted ? splitPath(value, path) : value.split('/').filter(Boolean);
    const literalCount = segments.findIndex(segment => /[?*]/.test(segment));
    if (!/[?*]/.test(value.slice(value.lastIndexOf('/') + 1))) value += '/**';
    return { value, literalCount: literalCount === -1 ? segments.length : literalCount };
}

// 逐字符复用 Center 的通配语义，缓存同一位置组合，避免多个 ** 重复回溯。
function matchesPattern(pattern, target) {
    const p = [...pattern], s = [...target], memo = new Map();
    const match = (pi, ti) => {
        const key = `${pi},${ti}`;
        if (memo.has(key)) return memo.get(key);
        let hit = false;
        if (pi === p.length) hit = ti === s.length;
        else if (p[pi] === '*' && p[pi + 1] === '*' && p.slice(pi + 2).every(c => c === '*')) hit = true;
        else if (ti === s.length) {
            const rest = p.slice(pi).join('');
            hit = /^[/*]+$/.test(rest) && rest.includes('**');
        } else if (p[pi] === '*') {
            const globstar = p[pi + 1] === '*', next = pi + (globstar ? 2 : 1);
            if (globstar && p[next] === '/') hit = match(next + 1, ti);
            for (let end = ti; !hit && end <= s.length; end++) {
                if (!globstar && end > ti && s[end - 1] === '/') break;
                hit = match(next, end);
            }
        } else if (p[pi] === s[ti] || (p[pi] === '?' && s[ti] !== '/')) {
            hit = match(pi + 1, ti + 1);
        }
        memo.set(key, hit);
        return hit;
    };
    return match(0, 0);
}

module.exports = { isUserExcludedPath };
