import type { Hook } from '../hooks/hook-protocol';
import { SecurityAnlysGalileoReporter } from './security-anlys-galileo-reporter';
/** 供退出 flush 使用；通道未初始化时返回 undefined。 */
export declare function getSecurityAnlysGalileoReporter(): SecurityAnlysGalileoReporter | undefined;
/** @internal 测试重置模块级 reporter。 */
export declare function resetSecurityAnlysGalileoReporterForTest(): void;
export declare function getRuntimeSecurityHooks(): Hook[];
export declare function resetRuntimeSecurityHooksForTest(): void;
