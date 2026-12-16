import type { Session } from '../../vendor/cbc-core/node/index.js';
import type { SandboxRuleSyncService } from '../sandbox-cli/sandbox-rule-sync-service';
/**
 * Replay recovered HTTP grants into the rule owner used by the current runtime.
 *
 * The durable ledger (`SandboxApprovalStore`) survives runtime reclamation; the
 * rule owner (`SandboxRuleSyncService`) is per-process. Every path that can
 * resume a conversation without a fresh turn-start full sync must call this so
 * an "allow for this session" HTTP decision is not asked again.
 *
 * Replace semantics (not append): the ledger is authoritative, so a host that
 * was revoked while this runtime was down cannot linger in its projection.
 */
export declare function restoreSandboxHttpApprovals(session: Session, rules: Pick<SandboxRuleSyncService, 'restoreSessionAllowHttpHosts'>): Promise<void>;
/** Remove runtime HTTP grants together with the durable session ledger. */
export declare function clearSessionSandboxApprovals(session: Session, rules: Pick<SandboxRuleSyncService, 'revokeSessionHttpGrants'>): Promise<void>;
