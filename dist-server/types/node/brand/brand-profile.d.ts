/**
 * 官方品牌档案（BrandProfile）的类型定义。
 *
 * 设计约束：
 * - 所有字段都是显式字面量，不做拼装派生（避免 CodeBuddy Code Code 这类拼接错误）；
 * - 这里是"可切换的品牌数据"，不是业务逻辑；改名只改 profiles 下的数据；
 * - legacy 表示"上一代官方品牌"，迁移/兼容读必须用它，不能跟着当前默认值漂移。
 */
export interface BrandProfile {
    /** 档案标识，仅用于诊断。 */
    readonly id: string;
    /** 短产品名，用于无空格场景（UA、图标名、提示词变量）。 */
    readonly productName: string;
    /** 厂商名，用于长名展示。 */
    readonly providerName: string;
    /** 完整展示名（含厂商）。 */
    readonly longName: string;
    /** 全大写短名（环境变量前缀、指令文件 baseName 的历史形态）。 */
    readonly uppercaseName: string;
    /** 全小写短名（包名、目录名）。 */
    readonly lowercaseName: string;
    /** CLI 完整显示名（带空格）。 */
    readonly cliName: string;
    /** npm 包名。 */
    readonly cliFullName: string;
    /** 命令入口名（二进制名）。 */
    readonly binaryName: string;
    /** 命令行 alias 列表（官方版用短别名）。 */
    readonly aliases: readonly string[];
    /** 用户级配置目录短名（含前导点）。 */
    readonly userDirName: string;
    /** 项目级配置目录短名（含前导点）。 */
    readonly projectDirName: string;
    /** 指令文件 baseName（大写，不带扩展名）。 */
    readonly instructionBaseName: string;
    /** 环境变量前缀（不含结尾下划线）。 */
    readonly envPrefix: string;
    /** ACP 元数据命名空间。 */
    readonly acpMetaNamespace: string;
    /**
     * 品牌身份链接（官网/文档/反馈/条款这类随品牌或域名变化的地址）。
     *
     * 只收「给人看的入口」，不收服务端点、协议 URI、环境探测主机名——
     * 那些属于对外契约或部署配置，不能跟着品牌切换。
     * 当前 src 内实际命中只有 keybindings 模板里的两个地址。
     */
    readonly links: {
        /** keybindings.json 的 $schema 地址（编辑器补全/校验）。 */
        readonly keybindingsSchema: string;
        /** keybindings 帮助文档（keybindings.json 的 $docs）。 */
        readonly keybindingsDocs: string;
    };
    /** 进程标题（ps/pgrep 可见）。 */
    readonly processLabel: {
        readonly cli: string;
        readonly serve: string;
        readonly remoteServe: string;
        readonly targetDaemon: string;
    };
    /** 上一代官方品牌：迁移源与兼容读使用。首版与当前值相同。 */
    readonly legacy: {
        readonly userDirName: string;
        readonly projectDirName: string;
        readonly instructionBaseName: string;
        readonly memorySectionHeader: string;
        readonly migrationMarker: string;
    };
}
