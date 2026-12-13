/**
 * StaticBuiltinWorkflowProvider —— 把 `builtin/workflows/*.workflow.js` 注册到 registry。
 *
 * 单一职责:扫描包内 `builtin/workflows/` 目录,把每个 `*.workflow.js` 报告给 registry。
 *
 * 设计:
 * - **目录即 SSOT**:加新内置 workflow 只需丢文件,**不改代码**。文件名 fallback 即 workflow name
 *   (`deep-research.workflow.js` → name = 'deep-research'),被脚本头里的 `meta.name` 覆盖。
 * - **元信息从脚本头取**:复用 registry 的 `parseMetaFromHead` 轻量字符串扫,提取 description /
 *   whenToUse。不复用 WorkflowParser(那是 acorn AST,启动期成本高)。
 *
 * 三种打包形态:
 *   - dev (源码):`PathUtils.resolveRootPathSync('builtin/workflows')` → `<pkg>/builtin/workflows/`
 *   - npm tarball:`package.json files: [..., "builtin"]` 把目录带上,运行时同 dev 路径
 *   - bun standalone:`bun/builtin-embed.js` 用 `import ... with { type: 'file' }` 让 SFE 嵌入。
 *     **注意 SFE 拍平语义**:嵌入文件落在 `$bunfs` 根目录,`builtin/workflows/` 目录不存在,
 *     `readdir` 不可用(#108229 实测)。因此 embed 文件同时把 (name → 嵌入路径) 注册到
 *     `globalThis.__CODEBUDDY_BUILTIN_WORKFLOWS__`,本 provider 在 SFE 下走 manifest 发现,
 *     仅在 manifest 缺失时回退目录扫描。
 *
 * 历史背景:
 *   旧实现走 `~/.codebuddy/workflows-cache/` materialize + inline 字符串常量 + regen 脚本 + 字节
 *   比对 spec 四件套,在 Batch 5 一次性删除。新协议见 packages/agent-cli/CODEBUDDY.md "Builtin Resources"。
 */
import { BuiltinWorkflowProvider, BuiltinWorkflowSource } from '../registry/workflow-registry.js';
/**
 * Bun SFE 下由 `bun/builtin-embed.js`(自动生成)写入的内置 workflow manifest。
 * 非 SFE 形态不加载该文件,此全局不存在 → provider 走目录扫描。
 */
declare global {
    var __CODEBUDDY_BUILTIN_WORKFLOWS__: Array<{
        name: string;
        scriptPath: string;
    }> | undefined;
}
export declare class StaticBuiltinWorkflowProvider implements BuiltinWorkflowProvider {
    private cached;
    private inflight;
    list(): Promise<BuiltinWorkflowSource[]>;
    /**
     * 产出内置 workflow 列表。
     *
     * 两个通道:
     * - **SFE manifest**:bun standalone 下 `builtin/workflows/` 目录不存在(嵌入文件被拍平,
     *   readdir 不可用),由 `bun/builtin-embed.js` 在进程入口把 manifest 写到 globalThis。
     * - **目录扫描**(dev / npm tarball):扫 `builtin/workflows/`,每个 `*.workflow.js` 一条。
     *
     * 目录不存在 → 返回 []。文件读不出 → 跳过该条(不阻塞其他 workflow 注册)。
     * 启动期失败永远是"内建 workflow 部分缺失",绝不是"cbc 启动崩溃"。
     */
    private discover;
    /**
     * 单文件 → BuiltinWorkflowSource。读脚本头取 meta(meta.name 覆盖 fallbackName),
     * 任何一步失败都不阻塞,fallback 到 fallbackName 注册。
     */
    private toSource;
}
