import type { Session } from '../../vendor/cbc-core/node/index.js';
import { type AgentInputItem } from '../../vendor/cbc-shared/node/index.js';
/** 按配置白名单判断结果是否免检，参数只取同一调用 ID 的原始调用，不取返回正文。 */
export declare function isSensitiveDetectionExemptToolResult(item: AgentInputItem, session: Session): boolean;
