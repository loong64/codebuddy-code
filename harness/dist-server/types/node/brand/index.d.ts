import type { BrandProfile } from './brand-profile';
import { CODEBUDDY_PROFILE } from './profiles/codebuddy';
import { WORKBUDDYCODE_PROFILE } from './profiles/workbuddycode';
export { CODEBUDDY_PROFILE, WORKBUDDYCODE_PROFILE };
export type { BrandProfile } from './brand-profile';
/**
 * 当前生效的官方品牌档案。
 *
 * 改名时只改这一行（Step 4 会换成构建期开关）；业务代码一律通过 resolveBrand() 读取，
 * 不允许直接引用具体 profile，避免改一处漏一处。
 */
export declare const ACTIVE_BRAND: BrandProfile;
/** 读取当前生效的品牌档案。 */
export declare function resolveBrand(): BrandProfile;
