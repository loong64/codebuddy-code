import type { SandboxCenterClient } from '../center/sandbox-center-client.js';
import type { CipherEntry, SandboxCenterPort, SensitiveDetectionOutcome } from './sensitive-detection.js';
export declare abstract class SandboxCenterDetectionPort implements SandboxCenterPort {
    protected abstract sandboxCenterClient: SandboxCenterClient;
    private messageSequence;
    detectSensitiveContent(request: Parameters<SandboxCenterPort['detectSensitiveContent']>[0]): Promise<SensitiveDetectionOutcome>;
    private selectMaskEntries;
    notifyEncryptionChoice(request: Parameters<SandboxCenterPort['notifyEncryptionChoice']>[0]): Promise<{
        entries: CipherEntry[];
    }>;
    queryEntries(request: Parameters<SandboxCenterPort['queryEntries']>[0]): Promise<CipherEntry[]>;
    private queryExact;
    private normalizeStrings;
    private nextDetectionMessageId;
}
