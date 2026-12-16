import type { Hook } from '../hooks/hook-protocol';
import type { SecurityAnlysGalileoReporter } from './security-anlys-galileo-reporter';
/** 供退出 flush 使用；安全分析伽利略旁路临时下线，恢复装配前固定返回 undefined。 */
export declare function getSecurityAnlysGalileoReporter(): SecurityAnlysGalileoReporter | undefined;
export declare function getRuntimeSecurityHooks(): Hook[];
export declare function resetRuntimeSecurityHooksForTest(): void;
