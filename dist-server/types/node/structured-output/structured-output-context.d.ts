/**
 * Structured Output Context Implementation
 *
 * Manages runtime state for structured output processing.
 * Uses WeakMap to avoid polluting the Session interface.
 */
import { Session } from '../../vendor/cbc-core/node/index.js';
import { StructuredOutputContext, StructuredOutputContextFactory } from './structured-output-protocol';
/**
 * 读取该会话最近一次结构化输出校验失败。没有上下文或容器未就绪时返回 undefined。
 */
export declare function structuredOutputValidationError(session: Session | undefined): string | undefined;
/**
 * Factory implementation using WeakMap for automatic cleanup
 */
export declare class StructuredOutputContextFactoryImpl implements StructuredOutputContextFactory {
    /**
     * WeakMap ensures contexts are automatically garbage collected
     * when their associated sessions are no longer referenced
     */
    private contexts;
    getOrCreate(session: Session, schema?: string): StructuredOutputContext;
    get(session: Session): StructuredOutputContext | undefined;
    dispose(session: Session): void;
}
