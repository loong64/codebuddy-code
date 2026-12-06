export interface ToolResultExemption {
    /** 精确匹配实际目标工具名；DeferExecuteTool 包装由匹配器统一解包。 */
    tool: string;
    /** 顶层参数须全部等值匹配；省略时该工具的结果均免检。 */
    inputEquals?: Readonly<Record<string, string | number | boolean | null>>;
}
/** 新增免检工具只需追加配置；参数条件全部满足才放行对应结果。 */
export declare const sensitiveToolResultExemptions: readonly ToolResultExemption[];
