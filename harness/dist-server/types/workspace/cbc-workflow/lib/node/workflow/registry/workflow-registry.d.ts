/**
 * WorkflowRegistry —— saved workflow 索引(scope: project / user / builtin)。
 *
 * 单一职责:扫目录 + 维护 in-process 缓存 + 内建 workflow 索引。
 *
 * 优先级:project > user > builtin(同名只取第一个)。
 *
 * 不负责:解析脚本本身(WorkflowSourceResolver 用 fs.readFile 拿到 text 后才进 parser)。
 */
import { Logger } from '../../../../../telemetry/lib/common/index.js';
import type { WorkflowRegistry, WorkflowRegistryEntry } from '../workflow-protocol.js';
/**
 * 内建 workflow:由代码注册到这里(B5 deep-research 等)。
 */
export interface BuiltinWorkflowSource {
    name: string;
    scriptPath: string;
    description?: string;
}
/**
 * 可选 provider:让 B5 内建 workflow(deep-research 等)注册进来。
 * 留为接口/Symbol,本 batch 不实现具体 provider —— 内建为空。
 */
export declare const BuiltinWorkflowProvider: unique symbol;
export interface BuiltinWorkflowProvider {
    list(): Promise<BuiltinWorkflowSource[]>;
}
export declare class WorkflowRegistryImpl implements WorkflowRegistry {
    protected readonly logger: Logger;
    /** 由 BuiltinWorkflowProvider(可选)注入,空数组 = 没有内建 workflow */
    protected readonly builtinProvider?: BuiltinWorkflowProvider;
    private cache;
    list(): Promise<WorkflowRegistryEntry[]>;
    find(name: string): Promise<WorkflowRegistryEntry | undefined>;
    /** 测试 / 重新发现:清缓存。 */
    invalidate(): void;
    private loadAll;
    private projectDir;
    private scanDir;
    /**
     * 读脚本 `export const meta = {...}` 字面量,提取 description / whenToUse。
     *
     * 实现走"轻量字符串扫"而非 acorn —— registry list 是热路径(每次 / 输入触发),
     * 不能为每个文件起 acorn 解析(deep-research 412 行,parse 耗时累加可观)。
     * 字符串扫只需要找到 `meta = { ... }` 的对象字面量起止 + 一行 `key: "value"` 提取。
     *
     * 失败语义:
     * - 文件读不出 / 不存在 meta / 字段不是字符串字面量 → 返回空对象
     * - 不抛错,registry list 永远不会因单文件 meta 怪而崩
     */
    private readMeta;
    private builtinEntries;
}
/**
 * 从脚本头部提取 meta 的 description / whenToUse(纯字符串扫,避免起 acorn)。
 *
 * 支持的形态:
 *   export const meta = { description: 'xxx', whenToUse: "yyy", ... }
 *   const meta = { description: `xxx`, ... }   // 反引号字符串(无 `${}` 插值)
 *
 * 失败时返回空对象;不抛错,registry list 永不会因单文件 meta 怪而崩。
 *
 * 设计:
 * - 不用 acorn —— registry list 是热路径(/ 输入触发),每个文件起 acorn 解析累加可观
 * - 字符串扫只覆盖 name / description / whenToUse 三个 string 字段,够用且 O(meta size)
 * - 字段值含 `${...}` 模板插值时跳过(运行时才能算出),不报错
 *
 * `name` 由 BuiltinWorkflowProvider 用来在文件名 fallback 之上覆盖逻辑名,
 * registry.scanDir 不读 name(scope 内 name 由文件名决定,避免 user/project 脚本声明
 * 冲突的 meta.name 把 saved workflow 名搞乱)。
 */
export declare function parseMetaFromHead(head: string): {
    name?: string;
    description?: string;
    whenToUse?: string;
};
