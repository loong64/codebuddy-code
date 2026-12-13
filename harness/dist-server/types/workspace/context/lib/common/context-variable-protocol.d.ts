export declare const ContextVariableDefinition: unique symbol;
export declare const ContextVariable: unique symbol;
export declare const ContextVariableResolver: unique symbol;
export declare const ContextVariableManager: unique symbol;
export declare const enum ContextVariablePriority {
    High = 10,
    Normal = 5,
    Fallback = 1,
    Disabled = 0
}
/**
 * 上下文变量定义
 * 每一种上下文变量定义对应一种具体数据结构
 */
export interface ContextVariableDefinition {
    name: string;
    /**
     * 上下文解析器参数, Agent 发布时定义,Client 可根据此策略调整上下文收集细节，如文本截取长度等
     */
    resolveOptions?: any;
}
/**
 * 上下文变量
 */
export interface ContextVariable {
    /**
     * 上下文名称, 自定义
     */
    name: string;
    /**
     * 上下文值，对应一个具体的数据结构，由 Client 收集后，输入到 Agent 使用
     */
    value: any;
}
/**
 * 变量解析上下文
 */
export interface ContextVariableResolveContext {
    workspacePath?: string;
    filePath?: string;
    signal?: AbortSignal;
    codebaseId?: string;
    codebaseQuery?: string;
    requestId?: string;
}
/**
 * 上下文变量解析器
 */
export interface ContextVariableResolver {
    name: string;
    priority(contextVariableDefinition?: ContextVariableDefinition, context?: ContextVariableResolveContext): Promise<number>;
    resolve(contextVariableDefinition?: ContextVariableDefinition, context?: ContextVariableResolveContext): Promise<ContextVariable | undefined>;
}
export interface ContextVariableManager {
    registerContextVariableResolver(contextVariableResolver: ContextVariableResolver): void;
    getContextVariable(contextVariableDefinition: ContextVariableDefinition, context?: ContextVariableResolveContext): Promise<ContextVariable | undefined>;
    getContextVariables(contextVariableDefinition: ContextVariableDefinition[], context?: ContextVariableResolveContext): Promise<ContextVariable[]>;
    getContextVariablesMap(contextVariableDefinition: ContextVariableDefinition[], context?: ContextVariableResolveContext): Promise<Record<string, any>>;
}
