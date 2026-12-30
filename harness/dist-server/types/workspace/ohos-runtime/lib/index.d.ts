/**
 * 鸿蒙（HarmonyOS PC）运行时约定的唯一来源：平台判定与 HAP 内置运行时路径。
 *
 * 这些都是 WorkBuddy 自己的约定，Node 不提供：子进程的 process.platform 会退化为 linux，
 * 只能靠启动链路下传的 WORKBUDDY_OHOS=1 识别；内置 bash / node / python 和原生库都在应用沙箱
 * 的固定挂载目录里。其他包直接复用这里的导出，不要自行判断或写死路径。
 */
/** 平台名是否鸿蒙。renderer 等读不到进程环境变量的场景，用它判断宿主下发的平台值。 */
export declare function isOhosPlatform(platform: string | undefined): boolean;
/** 当前进程是否运行在鸿蒙上；WORKBUDDY_OHOS 只认字面量 '1'。 */
export declare function isOhosRuntime(env?: NodeJS.ProcessEnv, platform?: string): boolean;
/** HAP 内置运行时目录（应用沙箱内的固定挂载路径）。 */
export declare const OHOS_HAP_LIBS_DIR = "/data/storage/el1/bundle/libs/arm64";
export declare const OHOS_BUNDLED_BASH_BIN_DIR = "/data/storage/el1/bundle/libs/arm64/bash/bin";
export declare const OHOS_BUNDLED_BASH = "/data/storage/el1/bundle/libs/arm64/bash/bin/bash";
export declare const OHOS_BUNDLED_NODE_BIN_DIR = "/data/storage/el1/bundle/libs/arm64/node/bin";
export declare const OHOS_BUNDLED_NODE = "/data/storage/el1/bundle/libs/arm64/node/bin/node";
export declare const OHOS_BUNDLED_NPM_CLI = "/data/storage/el1/bundle/libs/arm64/node/lib/node_modules/npm/bin/npm-cli.js";
export declare const OHOS_BUNDLED_NPX_CLI = "/data/storage/el1/bundle/libs/arm64/node/lib/node_modules/npm/bin/npx-cli.js";
export declare const OHOS_BUNDLED_PYTHON3 = "/data/storage/el1/bundle/libs/arm64/python/bin/python3";
export declare const OHOS_BUNDLED_PYTHON3_12 = "/data/storage/el1/bundle/libs/arm64/python/bin/python3.12";
export declare const OHOS_BINARY_SIGN_TOOL = "/data/storage/el1/bundle/libs/arm64/binary-sign-tool";
export declare const OHOS_EDITOR_SDK_PATH = "/data/storage/el1/bundle/libs/arm64/editor_sdk";
/** 底座用 node-pty 1.1.0 源码交叉编译的鸿蒙原生库，加载方式见 ./node-pty。 */
export declare const OHOS_NODE_PTY_BINARY = "/data/storage/el1/bundle/libs/arm64/node-pty.node";
/** 鸿蒙系统镜像预置的根证书包，跟随系统证书更新；应用沙箱按路径可读（目录不可列）。 */
export declare const OHOS_SYSTEM_CA_CERT = "/system/etc/ssl/certs/cacert.pem";
/** 应用沙箱 EL2 持久化私有目录（本地文件系统，非 sharefs，文件 owner 与 POSIX 权限可信）。 */
export declare const OHOS_SANDBOX_FILES_DIR = "/data/storage/el2/base/files";
/**
 * 鸿蒙的 pip 源：C 扩展包（numpy / lxml 等）的 ohos_aarch64 wheel 只在 OpenHarmonyPCDeveloper 社区源上有，
 * 清华 / 腾讯云镜像兜底纯 Python 包。
 */
export declare const OHOS_PIP_ENV: Readonly<Record<'PIP_INDEX_URL' | 'PIP_EXTRA_INDEX_URL' | 'PIP_TRUSTED_HOST', string>>;
