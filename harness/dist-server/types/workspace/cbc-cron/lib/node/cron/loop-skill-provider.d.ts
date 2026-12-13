import { ProductConfiguration, ProductProvider } from '../../../../product/lib/common/index.js';
/**
 * Marker prefix embedded at the front of every wrapped /loop prompt
 * (`${LOOP_JOB_MARKER_PREFIX}<LOOP_ID>]`). CronListTool truncates each
 * job's prompt preview to 80 chars, so this must stay at the very front to
 * survive the fallback lookup — see the "## Action" instructions below.
 *
 * `<LOOP_ID>` is a short opaque token the model makes up itself (not a real
 * timestamp). Deriving it from anything precise (an ISO timestamp) used to
 * force a `Bash(date …)` call on every /loop invocation, which blocks on a
 * permission prompt in default mode and reads as a "hang" — see
 * loop-hang-after-reschedule.spec.ts. The id only needs to be unique per
 * loop and stable across reschedules; it does not need to encode the time.
 */
export declare const LOOP_JOB_MARKER_PREFIX = "[/loop:";
/**
 * ProductProvider that injects the /loop bundled skill.
 *
 * Aligns with Claude Code's registerBundledSkill pattern (WH() + qgz()).
 * Uses the standard ProductProvider mechanism to inject the skill into the
 * product configuration, avoiding the need for a separate registerBundledSkill API.
 *
 * The skill instructions use $ARGUMENTS placeholder which is replaced by
 * SkillTool.executeSkill → customCommandRenderer.processContent when args are provided.
 * When no args are provided, $ARGUMENTS stays as-is in the text, and the AI
 * recognizes the empty input condition from the template instructions.
 */
export declare class LoopSkillProductProvider implements ProductProvider {
    scope: 'runtime';
    /**
     * Use a priority lower than WORKSPACE (SkillProductProvider) so that
     * bundled skills can be overridden by user/project skills with the same name.
     */
    priority: number;
    provide(): Promise<ProductConfiguration>;
}
