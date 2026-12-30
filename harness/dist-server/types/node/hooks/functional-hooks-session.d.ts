import { type Session } from '../../vendor/cbc-core/node/index.js';
import { getSessionPluginSnapshot, Mods } from '../../vendor/cbc-plugins/node/index.js';
import { type ModsCommandToolBindings } from '../cli/mods-command-tool-bindings';
import { type SkillInvocation } from './bundled-skill-action';
import type { BundledSkillAction } from './functional-hooks-protocol';
export interface BuiltinPluginSubject {
    readonly name: string;
    readonly declaredName?: string;
    readonly marketplaceName?: string;
    readonly installedPath?: string;
    readonly isBuiltIn?: boolean;
}
export interface SessionHooksState {
    readonly session: Session;
    readonly snapshot: ReturnType<typeof getSessionPluginSnapshot>;
    readonly lifetime: AbortController;
    readonly cwd: string;
    readonly optionIdentities: Map<string, string>;
    readonly modPluginIds: Set<string>;
    readonly modNames: Map<string, string>;
    readonly optionFailures: Map<string, {
        identity: string;
        generation: number | undefined;
    }>;
    /** Read error text per plugin while an unreadable settings source holds it; reported again only when the text changes. */
    readonly heldReads: Map<string, string>;
    /** Plugins a policy check turned away; a mount without a runtime resolves the policy again and checks them again. */
    readonly policyRefused: Set<string>;
    /** Why unreadable managed settings stopped the last mount; reported again only when the text changes. */
    policyStop?: string;
    /** Level each admitted mod was loaded with, by runtime identity. */
    readonly levels: Map<string, Mods.ModLevel>;
    /** Runtime identities verified as trusted host-bundled built-in plugins (may call `BUILTIN_ONLY_CALLS`). */
    readonly builtinMods: Set<string>;
    runtime?: Mods.ModsRuntime;
    registrations?: ModsCommandToolBindings;
}
export interface SessionCoreHandlerOptions {
    readonly getSession: () => Session;
    readonly signal: AbortSignal;
    readonly cwd: () => string;
    readonly workingDirectory: () => string;
    readonly report: (message: string) => void;
    readonly getDispatcher: () => Pick<Mods.ModsRuntime, 'dispatch' | 'hears'>;
    readonly requireContextCwd: () => string;
    readonly requireContextSessionId: () => string;
    readonly pluginRoots?: readonly string[];
    readonly registrations?: ModsCommandToolBindings;
    readonly storeDir?: string;
    readonly storeLocks?: Mods.PluginStoreLocks;
    readonly isBuiltinPlugin?: (origin: Mods.Origin) => boolean;
}
export interface SessionPrepareHost {
    readonly name: string;
    readonly signal: AbortSignal;
    readonly report: (message: string) => void;
    readonly readPluginOptions?: (pluginId: string, strict?: boolean) => Promise<Readonly<Record<string, unknown>>>;
    readonly placement?: {
        readonly prepend?: readonly string[];
        readonly append?: readonly string[];
        readonly managedSettings?: () => Readonly<Record<string, unknown>> | undefined;
    };
    readonly isBuiltinPlugin?: (subject: BuiltinPluginSubject) => boolean;
}
export interface SessionPrepareContext {
    readonly host: SessionPrepareHost;
    readonly runtime: Mods.ModsRuntime;
    readonly dispatcher: Pick<Mods.ModsRuntime, 'dispatch' | 'hears'>;
    readonly levels: Mods.ModLevelController;
    readonly mounted: Map<string, SessionHooksState>;
    readonly optionNotices: WeakMap<Session, Set<string>>;
    readonly mountPolicies: WeakMap<SessionHooksState, ResolvedModPolicy>;
    readonly internalIdentityPrefix: string;
    readonly hostPolicyIdentity: string;
    readonly requireContext: () => {
        readonly cwd: string;
        readonly sessionId: string;
    };
    readonly requireSession: () => Session;
    readonly workingDirectory: () => string;
    readonly resolveLevel: (subject: Mods.ModLevelSubject) => Mods.ModLevel;
    readonly storeDir?: string;
    readonly storeLocks?: Mods.PluginStoreLocks;
    readonly closeSession: (session: Session, closingSession?: boolean) => Promise<void>;
}
export interface ResolvedModPolicy {
    readonly managed: Mods.ManagedModSettings | undefined;
    readonly invalid: string | undefined;
    readonly plan: Mods.ModOrderPlan;
    readonly guardLoads: boolean;
    readonly guardOptions: ReturnType<typeof Mods.guardOptionsOf>;
}
export declare function scopedCwd(): string | undefined;
export declare function createBundledSkillActionInput(session: Session, action: SkillInvocation, signal: AbortSignal): BundledSkillAction;
export declare function createSessionCoreHandler(options: SessionCoreHandlerOptions): ReturnType<typeof Mods.createCoreHandler>;
export declare function prepareSessionPlugins(session: Session, ctx: SessionPrepareContext): Promise<void>;
