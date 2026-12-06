import type { ClientOptions, OpenAI } from 'openai';
export type JsonRecord = Record<string, unknown>;
export interface PreparedModelRequest {
    body: unknown;
    send: typeof fetch;
}
export type PreparedModelFetch = typeof fetch & {
    prepare(input: string, init: Omit<RequestInit, 'body'> & {
        body: JsonRecord;
    }): Promise<PreparedModelRequest>;
};
export declare function createPreparedModelClient(sdk: typeof OpenAI, clientOptions: ClientOptions, canPrepare: (body: JsonRecord) => boolean): OpenAI;
