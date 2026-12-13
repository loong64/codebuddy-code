import type { AgentInputItem } from '../../vendor/cbc-shared/node/index.js';
export interface StoredSubagentIdentity {
    agentNickname?: string;
    agentRole?: string;
    parentToolCallId?: string;
}
interface ToolLink {
    callId: string;
    link: Record<string, unknown>;
    containerTurn?: string;
    memberName?: string;
    role?: string;
    spawned?: boolean;
}
/** Inner calls are ordered by invocation sequence. A direct result takes precedence within its own item. */
export declare function storedSubagentResults(item: AgentInputItem, containerTurn?: string | undefined): ToolLink[];
export declare function matchesStoredSubagentDescriptor(value: unknown, childId: string, callId: string, parentId: string, rootId: string): boolean;
interface AgentCall {
    id: string;
    turn?: string;
    name?: string;
    role?: string;
    resume?: string;
}
/** Index a parent's active lane once, including results nested in REPL containers. */
export declare function indexSubagentTranscript(parent: Pick<ChildTranscript, 'history' | 'historyWindow'>): {
    calls: Map<string, AgentCall>;
    turns: Map<string, AgentCall[]>;
    results: Map<string, ToolLink>;
    settled: Set<string>;
    complete: boolean;
};
interface ChildTranscript {
    sessionId: string;
    history: readonly AgentInputItem[];
    historyWindow?: unknown;
    subagentIdentity?: StoredSubagentIdentity;
}
/** Resolve one child from recorded identity or a unique unfinished parent call in its root turn. */
export declare function resolveTranscriptSubagent(parent: ReturnType<typeof indexSubagentTranscript>, parentId: string, rootId: string, child: ChildTranscript, allowNamedSpawn?: boolean): {
    identity: StoredSubagentIdentity;
    stored: ToolLink | undefined;
    inferred: boolean;
    requestId: string | undefined;
    rootRequestId: string | undefined;
    speaker: string | undefined;
};
/** An interrupted named spawn must also identify a single child when siblings share a turn. */
export declare function resolveTranscriptSiblings(parent: ReturnType<typeof indexSubagentTranscript>, parentId: string, rootId: string, children: readonly ChildTranscript[]): {
    identity: StoredSubagentIdentity;
    stored: ToolLink | undefined;
    inferred: boolean;
    requestId: string | undefined;
    rootRequestId: string | undefined;
    speaker: string | undefined;
}[];
export {};
