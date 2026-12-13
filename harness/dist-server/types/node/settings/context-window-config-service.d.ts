import { Application, ApplicationLifecycle, Logger } from '@celljs/core';
import { type ContextWindowPreference, type ModelContextWindowLike, type Session, SessionManager } from '../../vendor/cbc-core/node/index.js';
import { CliSettingSourcesProvider } from './cli-setting-sources-provider';
import { CliSettingsProvider } from './cli-settings-provider';
import { SettingsManager, SettingsScope } from './settings-protocol';
export declare const ContextWindowConfigService: unique symbol;
export type ContextWindowSource = 'session-override' | 'session-settings' | 'cli-model' | 'cli' | 'env' | 'project-local-model' | 'project-local' | 'project-model' | 'project' | 'user-model' | 'user' | 'model-default' | 'physical-max';
export interface ContextWindowModelLookup {
    readonly id?: string;
    readonly name?: string;
    readonly aliases?: readonly string[];
}
export interface ResolvedContextWindowDetails {
    readonly effectiveBudget: number | undefined;
    readonly physicalMax: number | undefined;
    /** Remote-authorized upper bound (`max(supportedLengths)` if declared, else `physicalMax`). */
    readonly ceiling: number | undefined;
    readonly supportedLengths: number[];
    readonly defaultLength: number | undefined;
    readonly isMultiTier: boolean;
    readonly source: ContextWindowSource;
    readonly configuredPreference?: ContextWindowPreference;
    /** Populated when a numeric preference was capped to the model's remote ceiling or minimum floor. */
    readonly clampedFrom?: number;
}
export interface ContextWindowConfigService {
    ensureLoaded(): Promise<void>;
    refresh(): Promise<void>;
    getConfiguredPreference(session: Session, model?: string | ContextWindowModelLookup): ContextWindowPreference | undefined;
    resolvePreferenceWithSource(session: Session, model?: string | ContextWindowModelLookup): {
        preference: ContextWindowPreference;
        source: ContextWindowSource;
    } | undefined;
    resolveDetails(session: Session, model: (ContextWindowModelLookup & {
        maxInputTokens?: number;
        contextWindow?: ModelContextWindowLike;
    }) | undefined): Promise<ResolvedContextWindowDetails>;
    getModelContextWindowSetting(modelId: string, scope?: SettingsScope): Promise<ContextWindowPreference | undefined>;
    setModelContextWindowSetting(modelId: string, preference: ContextWindowPreference | null, scope?: SettingsScope): Promise<void>;
    clearAllModelContextWindowSettings?(scope?: SettingsScope): Promise<void>;
    setGlobalContextWindowSetting(preference: ContextWindowPreference | null, scope?: SettingsScope): Promise<void>;
    /** Clear sticky CLI launch flags (`--context-window`) so interactive changes take effect immediately. */
    clearCliContextWindow(options?: {
        global?: boolean;
        allModels?: boolean;
        modelIds?: readonly string[];
    }): Promise<void>;
}
/**
 * Process-wide context-window preference coordinator.
 *
 * Bridges async layered settings (`SettingsManager` + `CliSettingsProvider` +
 * `CODEBUDDY_CONTEXT_WINDOW` env) into a synchronous resolver registered on
 * `SessionManager`, so every synchronous budget consumer in `cbc-core` and
 * `agent-cli` (compaction, token thresholds, statusline, `/context`, Web UI)
 * shares one single source of truth across new, resumed, forked, and cleared
 * sessions without breaking external ACP hosts (WorkBuddy / Cloud Sandbox).
 */
export declare class ContextWindowConfigServiceImpl implements ContextWindowConfigService, ApplicationLifecycle<Application> {
    protected readonly settingsManager: SettingsManager;
    protected readonly cliSettingsProvider: CliSettingsProvider;
    protected readonly cliSettingSourcesProvider: CliSettingSourcesProvider;
    protected readonly sessionManager: SessionManager;
    protected readonly logger?: Logger;
    private snapshot;
    private wired;
    private readonly disposables;
    private refreshChain;
    private firstLoadPromise;
    protected init(): void;
    initialize(): void;
    protected dispose(): void;
    private wire;
    ensureLoaded(): Promise<void>;
    refresh(): Promise<void>;
    /**
     * External ACP hosts (e.g. WorkBuddy Desktop / Cloud Sandbox) own their own
     * session context-window persistence & billing display; local CLI settings
     * must never hijack them. Subagents inherit explicitly from their parent via
     * `AgentTask.inheritParentContextWindow`.
     */
    private isEligibleForConfiguredPreference;
    resolvePreferenceWithSource(session: Session, model?: string | ContextWindowModelLookup): {
        preference: ContextWindowPreference;
        source: ContextWindowSource;
    } | undefined;
    getConfiguredPreference(session: Session, model?: string | ContextWindowModelLookup): ContextWindowPreference | undefined;
    resolveDetails(session: Session, model: (ContextWindowModelLookup & {
        maxInputTokens?: number;
        contextWindow?: ModelContextWindowLike;
    }) | undefined): Promise<ResolvedContextWindowDetails>;
    getModelContextWindowSetting(modelId: string, scope?: SettingsScope): Promise<ContextWindowPreference | undefined>;
    setModelContextWindowSetting(modelId: string, preference: ContextWindowPreference | null, scope?: SettingsScope): Promise<void>;
    clearAllModelContextWindowSettings(scope?: SettingsScope): Promise<void>;
    setGlobalContextWindowSetting(preference: ContextWindowPreference | null, scope?: SettingsScope): Promise<void>;
    clearCliContextWindow(options?: {
        global?: boolean;
        allModels?: boolean;
        modelIds?: readonly string[];
    }): Promise<void>;
}
