export interface DeepSearchRequest {
    query: string;
    bizVia: string;
    url: string;
    headers: Record<string, string>;
    onProgress?: (progress: number, total?: number, message?: string) => void;
    callerSignal?: AbortSignal;
}
/** Calls the existing agentic-search SSE API and returns only its final synthesis. */
export declare function callDeepSearchSse(request: DeepSearchRequest): Promise<string>;
