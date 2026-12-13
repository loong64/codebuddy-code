/**
 * WorkflowSourceResolver 实现 —— 把 ToolInput 规范化成 WorkflowSource。
 *
 * 职责(单一):
 * - 三种 input 互斥校验
 * - inline:大小限制 + 直接打包
 * - scriptPath:路径越界检查 + 文件读取
 * - name:查 registry
 * - 计算 sha256 contentHash
 *
 * 不负责:解析、编译、运行。
 */
import type { WorkflowRegistry, WorkflowSource, WorkflowSourceResolver, WorkflowToolInput } from './workflow-protocol.js';
export declare class WorkflowSourceResolverImpl implements WorkflowSourceResolver {
    protected readonly registry?: WorkflowRegistry;
    resolve(input: WorkflowToolInput): Promise<WorkflowSource>;
    private validateExclusivity;
    private fromInline;
    private fromPath;
    private fromRegistry;
    /**
     * 路径安全检查。
     * - 必须是绝对路径,或相对于 cwd 的相对路径(规范化后)。
     * - 拒绝 UNC 路径(Windows `\\server\share`)与 `\\?\` 前缀。
     * - 拒绝 `..` 导致跳出 home/cwd 的路径(纵深防御)。
     */
    private assertSafePath;
    private hash;
    private basename;
}
