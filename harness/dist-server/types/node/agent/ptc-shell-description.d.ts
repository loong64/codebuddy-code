import type { Session } from '../../vendor/cbc-core/node/index.js';
/** 仅供 PTC 提示使用；执行驱动不明时不能拿宿主平台冒充目标 Shell。 */
export declare function localPtcBashDescription(session?: Session): string;
