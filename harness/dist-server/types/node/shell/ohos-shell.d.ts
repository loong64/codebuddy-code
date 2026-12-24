import { OHOS_BUNDLED_BASH } from '../../workspace/ohos-runtime/lib/index.js';
export { OHOS_BUNDLED_BASH };
export declare function resolveOhosShell<T>(posixShell: T): T | string;
/** 鸿蒙 shell 默认环境：补 pip 源与 safe-bin 真实删除路径（不覆盖已有配置，三端返回空对象）。 */
export declare function ohosShellEnv(baseEnv: Record<string, string> | undefined): Record<string, string>;
/** 鸿蒙 hmdfs 不支持 getcwd()，同步 PWD 避免 bash 启动报错。 */
export declare function applyOhosShellPwd(env: Record<string, string | undefined>, cwd: string | undefined): void;
