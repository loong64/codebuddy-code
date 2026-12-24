import type { DecisionRecord, JsonValue } from '../../../common/protocol.generated.js';
export declare const FILE_READ_METADATA_OPERATION: 'file-read-metadata';
export declare const FORBIDDEN_PROGRAM_BLOCK_REASON: 'forbidden_program';
/** Minimal file evidence required by the shared attribution engine. */
export interface SandboxAttributionFileBlockRecord {
    path: string;
    actionMask: number;
    raw?: JsonValue;
    command?: string;
    reason?: string;
}
export declare function isForbiddenProgramBlockRecord(record: Pick<SandboxAttributionFileBlockRecord, 'reason'> | null | undefined): boolean;
export declare function getFileBlockOperation(record: Pick<SandboxAttributionFileBlockRecord, 'raw'> | null | undefined): string | undefined;
export declare function isFileReadMetadataBlockRecord(record: Pick<SandboxAttributionFileBlockRecord, 'raw'> | null | undefined): boolean;
export interface SandboxAttributionInput<FileRecord extends SandboxAttributionFileBlockRecord, NetworkRecord> {
    exitCode: number | null;
    fileBlockRecords?: readonly FileRecord[];
    networkBlockRecords?: readonly NetworkRecord[];
    /** Center has at least one non-allow decision that needs product handling. */
    hasActionableDecision?: boolean;
    /**
     * Exit code 0 is the final result: the command tolerated whatever the sandbox
     * denied, so the attribution is `success`, with the evidence kept for callers to
     * report. Pass {@link sandboxDenialsSurfaceToProcess} unless the caller needs the
     * denied operations to happen.
     */
    zeroExitIsFinal?: boolean;
}
export type SandboxAttributionStatus = 'success' | 'error' | 'sandbox_denied';
export interface SandboxAttributionResult<FileRecord extends SandboxAttributionFileBlockRecord, NetworkRecord> {
    status: SandboxAttributionStatus;
    actionableFileBlocks: FileRecord[];
    networkBlockRecords: NetworkRecord[];
    filteredNonActionable: FileRecord[];
    filteredIgnored: FileRecord[];
}
/**
 * Whether the platform's sandbox returns every denial to the process as an error.
 *
 * macOS Seatbelt and the Linux sandbox refuse the system call (EPERM/EACCES), so a
 * process that still exits 0 handled the refusal itself, such as git's credential
 * helper failing to store a password while the push succeeds. Windows TSBX
 * `strip_write` drops writes and deletes silently and lets the process exit 0, so
 * there a zero exit does not show that the operations took effect.
 */
export declare function sandboxDenialsSurfaceToProcess(platform?: NodeJS.Platform): boolean;
/**
 * Reports whether the sandbox's HTTP/HTTPS proxy actively refused a request due to
 * enterprise DLP content scanning (`reason === 'sensitive_info'` in Center
 * `DecisionRecord`, or `'dlp'` on projected records), as opposed to OS syscall
 * refusals or standard domain/URL rules.
 *
 * For standard domain/URL rules on macOS/Linux, a command that tolerates HTTP 403 and
 * still exits 0 (e.g. `curl` without `-f` or telemetry probes) must preserve the
 * `zeroExitIsFinal` invariant for normal users. Only DLP content-scan refusals override
 * zero-exit finality so the user and model receive explicit DLP denial attribution.
 */
export declare function hasProxyNetworkDenial(records: readonly Pick<DecisionRecord, 'action' | 'domain' | 'reason'>[] | undefined): boolean;
/**
 * Classify sandbox evidence without depending on an Agent session or product
 * result model. Product adapters remain responsible for projecting Center
 * records and consuming the resulting status.
 */
export declare function analyzeSandboxAttribution<FileRecord extends SandboxAttributionFileBlockRecord, NetworkRecord>(input: SandboxAttributionInput<FileRecord, NetworkRecord>): SandboxAttributionResult<FileRecord, NetworkRecord>;
