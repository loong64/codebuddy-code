/**
 * 从市场 meta（`_skillhub_meta` / `_knot_meta` / `_user_meta` / `_marketplace_meta`）
 * 里取市场身份。
 *
 * 四级取值链取写侧最宽的那份。现实中 Knot 的 `slug` 恒非空
 * （`knot.ts` 的 `metaSlug = slug || skillName || String(id)`），因此 `skill_id`
 * 与 `id` 两级是防御性的；保留它们是为了让读写两侧用**同一个函数**，
 * 而不是让读侧比写侧窄。
 *
 * 契约归属 `@genie/product`：写侧（listNonPlatformSkillBlacklistItems）与读侧
 * （Skill.skillId / skill_info 遥测）必须算出同一个值，否则黑名单执法漏拦。
 */
export declare function pickMarketSkillIdFromMeta(meta: Record<string, unknown> | null | undefined): string | undefined;
