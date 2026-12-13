import { Logger } from '../../workspace/telemetry/lib/common/index.js';
import { type CipherEntry, type SensitiveModelBoundary as SensitiveModelBoundaryInterface, type SensitiveToolCallReviewInputProjection } from './sensitive-content-protocol';
export declare class SensitiveModelBoundaryImpl implements SensitiveModelBoundaryInterface {
    private readonly registry;
    private readonly missingMappingLogTimes;
    protected readonly logger?: Logger;
    getToolCallReviewInputProjection(sessionId: string, toolCallId: string): SensitiveToolCallReviewInputProjection | undefined;
    protectRequest<Body>(request: {
        sessionId: string;
        body: Body;
        ciphertexts?: readonly string[];
        entries?: ReadonlyArray<Readonly<CipherEntry>>;
        signal?: AbortSignal;
    }): Promise<Body>;
    private protectRequestWithDiagnostics;
    wrapModel<T>(model: T, sessionId: string, captureReviewInput?: boolean): T;
    private prepareModelRequest;
    private reportDiagnostics;
    private restoreRawModelStreamEvent;
    private restoreStructured;
    private restoreText;
    private withProtectionMetadata;
    private register;
    private captureToolCallReviewInput;
    private entries;
    private prune;
}
