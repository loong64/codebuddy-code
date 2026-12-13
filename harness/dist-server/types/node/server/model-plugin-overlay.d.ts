import type { LanguageModel, ModelPluginOverlayEntry } from '../../workspace/product/lib/common/index.js';
import type { Settings } from '../settings/settings-protocol';
/** The plugins a selected model turns on or off for one session, already checked for shape. */
export type SessionModelPluginOverlay = Readonly<Record<string, ModelPluginOverlayEntry>>;
/** Whether any model declares plugins; without one, no session model can change plugins. */
export declare function anyModelDeclaresPlugins(models: Iterable<Pick<LanguageModel, 'modelPluginOverlay'>> | undefined): boolean;
/**
 * Read `modelPluginOverlay.plugins` from a model. Entries with a malformed id,
 * a missing `enabled` flag or a non-scalar option are dropped, so a bad entry
 * never changes the session. Plugins the enterprise policy keeps on are not
 * turned off by a model.
 */
export declare function readModelPluginOverlay(model: Pick<LanguageModel, 'modelPluginOverlay'> | undefined, isLockedOn?: (pluginId: string) => boolean): SessionModelPluginOverlay | undefined;
/** Stable identity of an overlay, so an unchanged model selection does not reload the session. */
export declare function modelPluginOverlayKey(overlay: SessionModelPluginOverlay | undefined): string;
/**
 * Layer the model's plugins over the Host's session settings. The model wins
 * for the plugins it names, except that it cannot turn on a plugin the Host
 * turned off for this session (account or enterprise policy). Every other
 * entry is kept as the Host gave it. Nothing is written to user, project or
 * CLI settings.
 */
export declare function applyModelPluginOverlay(settings: Settings | undefined, overlay: SessionModelPluginOverlay | undefined): Settings | undefined;
