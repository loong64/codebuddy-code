import type { DecisionRecord } from '../../common/protocol.generated.js';
import { type SandboxRuleContext } from '../../common/sandbox-rule-context.js';
/** 只使用原生裁决的身份，不根据 pattern 猜测规则。 */
export declare function sandboxRuleContextFromDecisions(records: readonly DecisionRecord[]): SandboxRuleContext | undefined;
