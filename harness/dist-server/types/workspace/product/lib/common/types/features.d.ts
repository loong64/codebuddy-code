/**
 * 产品功能开关
 */
export declare enum ProductFeature {
    /**
     * Browser Use 产品准入开关；缺省关闭，保留各宿主的平台交付限制。
     * @default false
     */
    BrowserUse = "BrowserUse",
    /** 内置浏览器元素选择、区域截图与标注入口；仅 true 开启，缺省关闭。 */
    BrowserAnnotation = "BrowserAnnotation",
    /** Computer Use 产品准入开关；缺省关闭。 */
    ComputerUse = "ComputerUse",
    /**
     * 远程遥控产品准入开关；缺省关闭。
     * 只控制设置页入口。不要写入本地 product.json，否则会盖过 /v3/config 的灰度结果。
     * Key 为 RemoteDesktopV2：旧 RemoteDesktop 灰度不带到这版，需要按新 Key 重新放量。
     */
    RemoteDesktop = "RemoteDesktopV2",
    /**
     * 左上角全局切换云电脑 / 这台电脑的灰度开关；缺省关闭。
     * 只控制侧边栏设备切换入口（agent-ui `useRemoteDeviceSwitchVisible`）。
     * 不要写入本地 product.json，否则会盖过 /v3/config 的灰度结果。
     */
    RemoteDeviceSwitch = "RemoteDeviceSwitch",
    /**
     * 同账号电脑远端连接（端端互联）产品灰度开关；缺省关闭，与云任务开关独立。
     * 只控制左上角远端电脑切换入口（agent-ui `usePeerDeviceEntryVisible`）。
     * 不要写入公版 product.json，否则会盖过 /v3/config 的灰度结果。
     */
    PeerDeviceEntry = "PeerDeviceEntry",
    /**
     * 从同账号其他电脑导入任务的产品准入开关；缺省关闭。
     * 只控制设置页「数据与安全 · 数据导入」入口（agent-ui `useDeviceTaskImportVisible`）。
     * 不要写入本地 product.json，否则会盖过 /v3/config 的灰度结果。
     */
    DeviceTaskImport = "DeviceTaskImport",
    /**
     * 是否显示「登录设备管理」设置页入口（#156706 灰度开关）。
     * 只控制设置页入口显隐，不拦截路由/接口权限。
     * 默认关闭，由 /v3/config 灰度 true 准入（同步维护 product-feature-defaults）。
     * 不要写入本地 product.json，否则会盖过 /v3/config 的灰度结果。
     * @default false
     */
    EnableLoginDeviceManagement = "EnableLoginDeviceManagement",
    /**
     * 桌面端三栏平铺壳（rail）灰度开关；缺省关闭（走旧侧栏壳 classic）。
     * 客户端在应用启动首帧求值并冻结，运行期收到新配置后仅落盘供下次启动生效，不做热切。
     * 不要写入本地 product.json，否则会盖过 /v3/config 的灰度结果。
     */
    ThreeColumnShell = "ThreeColumnShell",
    /**
     * 聊天功能
     */
    Chat = "Chat",
    /**
     * 内联队话
     */
    InlineChat = "InlineChat",
    /**
     * 状态栏
     */
    StatusBar = "StatusBar",
    /**
     * 聊天变量，例如 #git
     */
    ChatVariable = "ChatVariable",
    /**
     * 内联代码补全功能
     */
    InlineCompletions = "InlineCompletions",
    /**
     * 下一次编辑建议补全功能
     */
    NesCompletions = "NesCompletions",
    /**
     * @deprecated 后续改为计算值，不再保留该 key
     * 代码运行时使用，保存除编辑器自身关于 NesCompletions 配置之外的其他配置合并后的结果
     */
    MergedNesCompletions = "MergedNesCompletions",
    /**
     * 斜杠命令功能，快速唤起功能，避免每次描述
     *
     * 例如：/fix 实际内容是针对所选代码中的问题提出修复方案
     */
    SlashCommand = "SlashCommand",
    /**
     * 生成提交消息功能
     */
    GenerateCommitMessage = "GenerateCommitMessage",
    /**
     * 生成 README 文件功能，快速总结
     */
    GenerateReadmeFile = "GenerateReadmeFile",
    /**
     * 配置后可以从云端获取模型名称
     */
    ConfigServer = "ConfigServer",
    /**
     * 模型服务 Stop 参数的补丁功能，用于处理部分模型返回不能终止问题
     */
    StopParamPatch = "StopParamPatch",
    /**
     * OpenAI 风格 API
     */
    OpenAIStyleAPI = "OpenAIStyleAPI",
    /**
     * 需要配置密钥
     */
    SecretKeyRequired = "SecretKeyRequired",
    /**
     * 以将相关文件信息 unshift 到 prompt 参数中的形式支持跨文件补全能力
     */
    MultiFileWithPromptParam = "MultiFileWithPromptParam",
    /**
     * 以将相关文件信息用 relatedFiles 参数传递的形式支持跨文件补全能力
     */
    MultiFileWithSeparateParams = "MultiFileWithSeparateParams",
    /**
     * 根据缩进修剪请求后处理器，主要剔除尾部多余的空白字符
     */
    TrimByIndentation = "TrimByIndentation",
    /**
     * 通用 AST 请求后处理器，跟进光标附近的语法特征控制补全粒度
     */
    ASTForCompletions = "ASTForCompletions",
    /**
     * 预取结果后处理器，预取下一行补全结果，提升补全速度
     */
    CompletionsPrefetching = "CompletionsPrefetching",
    /**
     * 在启用 CompletionsPrefetching 时，如果补全结果为空，不论此时光标位置在哪里，是否触发 NES 补全
     */
    NESPrefetchingAfterEmptyCompletion = "NESPrefetchingAfterEmptyCompletion",
    /**
     * 在补全结果被接受后，是否触发 NES 补全
     */
    TriggerNESAfterCompletionHasBeenAccepted = "TriggerNESAfterCompletionHasBeenAccepted",
    /**
     * 光标位置变化时预取补全结果，提升补全速度
     */
    CursorPositonPrefetching = "CursorPositonPrefetching",
    /**
     * 与当前补全代码相关的代码片段
     */
    CompletionsRelatedSnippets = "CompletionsRelatedSnippets",
    /**
     * 提取 import 声明作为元数据,让模型知道可用的 API (即使文件被截断)
     */
    ImportMetadataForCompletions = "ImportMetadataForCompletions",
    /**
     * 提取 IDE 智能提示(补全项)信息,让模型知道当前上下文可用的 API
     */
    CompletionItemsForCompletions = "CompletionItemsForCompletions",
    /**
     * 文档激活时触发 NES 补全
     */
    NesDocumentActiveChangeTrigger = "NesDocumentActiveChangeTrigger",
    /**
     * 预取下一行补全结果，提升补全速度的后置处理器
     */
    NesCompletionsPrefetching = "NesCompletionsPrefetching",
    /**
     * 开启 jump to here 功能
     */
    NesCompletionsJumpToHere = "NesCompletionsJumpToHere",
    /**
     * 代码补全内容行与后续行重叠的后置处理器，裁剪掉已存在的多个补全行
     */
    RemoveBelowExist = "RemoveBelowExist",
    /**
     * NES 类型代码补全结果的后置处理器，主要用于过滤重复的补全结果
     */
    NesRepeatFilter = "NesRepeatFilter",
    /**
     * NES 类型代码补全结果的后置处理器，主要用于过滤重复的补全结果以及提取最小的变更代码
     */
    NesRepeatFilterV2 = "NesRepeatFilterV2",
    /**
     * NES 类型代码补全结果的后置处理器，主要用于修正 range
     */
    NesRangeFix = "NesRangeFix",
    /**
     * 代码补全结果与光标后续的代码融合功能
     */
    CompletionsResultFusion = "CompletionsResultFusion",
    /**
     * 聊天历史记录
     */
    ChatHistory = "ChatHistory",
    /**
     * 内联聊天选择追加到结果
     */
    InlineChatSelectionAppendToResult = "InlineChatSelectionAppendToResult",
    /**
     * 是否开启推荐对话的后置处理器
     */
    ChatFollowup = "ChatFollowup",
    /**
     * 是否兼容 CRLF 风格
     */
    CRLFCompatible = "CRLFCompatible",
    /**
     * 是否开启小灯泡功能
     */
    CodeAction = "CodeAction",
    /**
     * 是否开启IDE版本的小灯泡功能
     */
    CodeActionIDE = "CodeActionIDE",
    /**
     * 是否开启悬浮快捷键和菜单功能
     */
    FloatShortcut = "FloatShortcut",
    /**
     * 是否开启 Code Lens 功能
     */
    CodeLens = "CodeLens",
    /**
     * 是否开启内联对话意图识别
     */
    InlineChatIntentRecognition = "InlineChatIntentRecognition",
    /**
     * 是否开启多步代码补全功能
     */
    MultiStepCompletions = "MultiStepCompletions",
    /**
     * 是否开启 codebase 功能
     */
    Codebase = "Codebase",
    /**
     * 当前选定的模型不在可用的模型列表中时，是否使用默认的模型
     */
    UseDefaultModelIfCurrentNotInList = "UseDefaultModelIfCurrentNotInList",
    /**
     * 是否开启 MCP 功能
     */
    Mcp = "Mcp",
    /**
     * 是否开启 MCP 市场功能
     */
    McpMarket = "McpMarket",
    /**
     * 是否禁用 MCP Server Management 中的 MCP Hub 入口。
     * @default false（默认展示）
     */
    DisableMcpHub = "DisableMcpHub",
    /**
     * 是否开启 MCP 安装指引功能（包括手动安装指引和操作指引）
     */
    McpInstallationGuide = "McpInstallationGuide",
    /**
     * 是否禁用 MCP Sampling 功能
     * 设置为 true 时，禁止 MCP 服务器通过客户端向 LLM 发起采样请求
     * @default false
     */
    DisableMcpSampling = "DisableMcpSampling",
    /**
     * 是否禁用 MCP Roots 功能
     * 设置为 true 时，禁止 MCP 服务器获取客户端的工作区根目录列表
     * @default false
     */
    DisableMcpRoots = "DisableMcpRoots",
    /**
     * 是否开启内存管理功能
     */
    MemoryManagement = "MemoryManagement",
    /**
     * 是否禁用 Memory 个性化功能
     * 设置为 true 时：
     * 1) 隐藏设置页 memory 个性化 Tab
     * 2) 禁用 UserProfileMemory（UserMemoryContent）提示词注入
     * @default false
     */
    DisableMemoryPersonalization = "DisableMemoryPersonalization",
    /**
     * 是否禁用 Memory Platform V2（账号级全局记忆）。
     * 设置为 true 时，WorkBuddy 固定走 AgentV1 记忆链路：
     * 1) 不请求 `/api/memory/global/*`（settings / route / index / summary / dream）
     * 2) 账号路由恒为 LEGACY，不认领 PLATFORM，不开放 MemAnswer / MemCurate 与平台索引注入
     * 3) 记忆开关仅读写本地 `generateMemoryEnabled`，画像 / 建议 / 导入 / 清空沿用 `/api/memory/profile` 等旧接口
     * 与 `DisableMemoryPersonalization` 互相独立：后者关闭整个记忆能力，本 flag 只关闭 V2。
     * 仅海外版 workbuddy-ai 随包 product.json 配置 true；需随包生效，不要依赖远端下发。
     * @default false
     */
    DisableMemoryPlatformV2 = "DisableMemoryPlatformV2",
    /**
     * 是否开启 POI 地图服务能力
     * 设置为 true 时：
     * 1) 显示设置页「账户管理」中的「地址信息」区块（AccountLocationSection）
     * 2) 显示安全中心「系统授权」中的位置信息开关（LocationConsentRow）
     * 3) 启用 pick_location MCP 工具注入
     * 4) 启用 POI RPC handlers（地图 API + 地址簿 CRUD）
     * 5) 启用 Facade proxy 侧 poi 能力
     * 6) 启用第三方 MCP callTool 时的 X-WorkBuddy-User-POI 请求头注入
     * @default false
     */
    PoiMap = "PoiMap",
    /**
     * 是否开启账户昵称编辑入口。缺省开启，下发 false 时关闭。
     */
    NicknameEditEnabled = "NicknameEditEnabled",
    /**
     * 是否开启 Buddy One 相关入口。缺省关闭，下发 true 时开启。
     */
    BuddyOne = "BuddyOne",
    /**
     * 是否开启 Buddy One 限时 0 元升级入口（侧栏「0 元升级」标签与资料卡「限时 / 0 元升级 BO VIP」按钮）。
     * 缺省关闭，下发 true 时开启。
     */
    BuddyOneLimited = "BuddyOneLimited",
    /**
     * Buddy One 预置提示词。
     *
     * 字符串型配置，值放在 `productFeaturesConfig.BuddyOnePrompt`（非 productFeatures 布尔开关）；
     * 缺省 / 空串时回落代码内置默认值 `BUDDY_ONE_DEFAULT_PROMPT`。
     */
    BuddyOnePrompt = "BuddyOnePrompt",
    /**
     * 支持选择图片
     */
    SelectImage = "SelectImage",
    /**
     * 支持选择 Figma
     */
    SelectFigma = "SelectFigma",
    /**
     * 支持选择组件
     */
    SelectComponent = "SelectComponent",
    /**
     * Aegis监控上报功能
     */
    Aegis = "Aegis",
    /**
     * 计费通知功能
     */
    BillingNotice = "BillingNotice",
    /**
     * VSCode Auth
     */
    VSCodeAuthProvider = "VSCodeAuthProvider",
    /**
     * 终端聊天功能
     */
    TerminalChatIDE = "TerminalChatIDE",
    /**
     * 内联聊天IDE功能
     */
    InlineChatIDE = "InlineChatIDE",
    /**
     * Baas集成
     */
    Integration = "Integration",
    PdcFlow = "PdcFlow",
    AdditionalPrompt = "AdditionalPrompt",
    /**
     * 是否开启自定义模型功能
     */
    CustomModel = "CustomModel",
    /**
     * 是否对 commands 字段使用 SmartMerge 策略
     */
    CommandsSmartMerge = "CommandsSmartMerge",
    /**
     * 是否使用 IDE 增强版本的文件写入和替换工具
     */
    WriteAndReplaceToolIDE = "WriteAndReplaceToolIDE",
    /**
     * 是否显示通用设置标签页
     */
    GeneralSettings = "GeneralSettings",
    /**
     * 是否开启计费功能
     */
    Billing = "Billing",
    /**
     * 是否开启自动模型选择功能
     */
    AutoMode = "AutoMode",
    isIDE = "isIDE",
    /**
     * 是否开启 web fetch 功能
     */
    WebFetch = "WebFetch",
    /**
     * 是否开启对 web fetch 的结果用模型进行总结的能力
     */
    SummaryWebFetch = "SummaryWebFetch",
    /**
     * 是否开启浏览器扒取 Web 的能力
     */
    WebBrowserFetch = "WebBrowserFetch",
    /**
     * 是否开启 web search 功能
     */
    WebSearch = "WebSearch",
    /**
     * 是否开启动态添加 web search 功能
     */
    DynamicAddWebSearch = "DynamicAddWebSearch",
    /**
     * 是否开启 skills 功能
     */
    Skills = "Skills",
    /**
     * 是否开启 skill 安全扫描功能
     * @default false
     */
    SkillSecurityScan = "SkillSecurityScan",
    SkillRecommend = "SkillRecommend",
    BeforeConversationRecommend = "BeforeConversationRecommend",
    /** WorkBuddy Skill description tiers. `productFeaturesConfig.SkillDescriptionTiers.builtinHigh` is the full list of skill names. */
    SkillDescriptionTiers = "SkillDescriptionTiers",
    AfterConversationRecommend = "AfterConversationRecommend",
    /**
     * 是否开启文本选择操作功能
     */
    CodeSelectionActions = "CodeSelectionActions",
    /**
     * 是否禁用文件删除工具
     * 当设置为 true 时，DELETE_FILES 工具将不会被注册
     */
    DisableDeleteFilesTool = "DisableDeleteFilesTool",
    /**
     * 是否禁用 HTML 流式 UI 展示工具
     * 当设置为 true 时，VISUALIZE_READ_ME 和 VISUALIZE_SHOW_WIDGET 工具将不会被注册
     */
    DisableHtmlStreamUIShow = "DisableHtmlStreamUIShow",
    /**
     * 是否启用 VSCode 的实验性 API
     */
    ProposalAPI = "ProposalAPI",
    /**
     * 是否开启了IDE内部预览功能
     */
    PreviewUrl = "PreviewUrl",
    /**
     * 是否使用编辑器原生能力来渲染 NES
     * 此功能依赖于实验性 API，因此需要同时开启 {@link ProposalAPI}
     * 并且需要当前编辑器支持对应的实验性 API （VSCode 版本大于等于 1.94.0）
     */
    NESNativeRenderer = "NESNativeRenderer",
    /**
     * 是否启用企业域登录
     */
    EnterpriseDomainLogin = "EnterpriseDomainLogin",
    /**
     * 是否根据已有的 session 切换环境，拉取不同配置
     */
    SwitchBySession = "SwitchBySession",
    InternationalLogin = "InternationalLogin",
    /**
     * 是否开启 subagent 功能
     */
    Task = "Task",
    /**
     * 是否开启本地 models.json 配置功能
     */
    CustomModelsJSON = "CustomModelsJSON",
    /**
     * Send `store: true` on OpenAI Responses API requests (models with an explicit
     * `api: 'openai-responses'`), as the gpt-6-sol rollout spec requires. Off by default,
     * when requests send `store: false`; read through AbTestService, and
     * `CODEBUDDY_RESPONSES_STORE_ENABLED` forces it on.
     */
    ResponsesStore = "ResponsesStore",
    /**
     * 是否给本地自定义模型 id 加 `custom-local:` 前缀，
     * 避免 SmartMerge 时与同 id 内置模型合并导致 tags 等字段被覆盖。
     * ModelProvider 在实际发送请求前会移除此前缀还原原始 model id。
     */
    CustomModelIdPrefix = "CustomModelIdPrefix",
    /**
     * 自定义模型「新增模型」表单是否默认不预选任何 provider（展示为空，由用户主动选择）。
     * @default false（不开启，保持默认预选 provider 的行为）
     * 海外版通过 product.json patch 下发 true（Issue #75224）。
     */
    CustomModelHideDefaultProvider = "CustomModelHideDefaultProvider",
    /**
     * 自定义模型 provider 名称是否只走 i18n（settings.models.providers.<id>），
     * 不再拼接 displayName。开启后 provider 名严格按当前语言的翻译展示。
     * @default false（不开启，保持「本地化名 / displayName」拼接行为）
     * 海外版通过 product.json patch 下发 true，避免中文 displayName 露出（Issue #75224）。
     */
    CustomModelProviderLabelI18nOnly = "CustomModelProviderLabelI18nOnly",
    /**
     * 远端云配置下发 agents 时，是否按 name 做 SmartMerge 而非整体替换。
     * 开启后本地 built-in agents 不会因远端下发而丢失。
     */
    CloudAgentsSmartMerge = "CloudAgentsSmartMerge",
    /**
     * 是否隐藏 custom/专享版中的登录页和聊天页品牌 logo 与法律链接。
     * @default false
     */
    HideCustomBrandingLogos = "HideCustomBrandingLogos",
    /**
     * 是否开启新的 CB Chat UI
     */
    CBChatUI = "CBChatUI",
    /**
     * 聊天消息队列能力
     * @default true
     */
    ChatMessageQueue = "ChatMessageQueue",
    /**
     * 是否启用由 plugin-chat 承担的消息队列派发主链路
     * @default false
     */
    MessageQueuePluginDispatch = "MessageQueuePluginDispatch",
    /**
     * Whether CLI defers message queue dispatch to the client (UI-driven).
     * When enabled, CLI stores the rich queue but does NOT auto-drain.
     * The client calls activateConversationMessageQueue to dequeue one item at a time.
     * @default false
     */
    MessageQueueDeferredDispatch = "MessageQueueDeferredDispatch",
    /**
     * 是否开启 Task List 功能（Plan Agent）
     */
    TaskList = "TaskList",
    /**
     * 是否开启Plan Mode
     */
    Plan = "Plan",
    /**
     * 文件替换工具：转义字符规范化匹配策略
     * 用于处理 LLM 过度转义的问题（如 \\n → \n）
     * @default true
     */
    ReplaceFileEscapeNormalization = "ReplaceFileEscapeNormalization",
    /**
     * 是否使用独立子进程终端（StandaloneTerminal）
     * true: 使用独立子进程执行命令
     * false: 使用 VS Code Terminal API
     * @default true
     */
    StandaloneTerminal = "StandaloneTerminal",
    /**
     * 文件替换工具：中文标点符号规范化匹配策略
     * 用于处理全角/半角标点符号的智能转换（如 ，→, ：→: 等）
     * @default true
     */
    ReplaceFileChinesePunctuationNormalization = "ReplaceFileChinesePunctuationNormalization",
    /**
     * 是否启用增强型请求解析器
     * 启用后，所有补全场景将由新架构处理，根据 completion/nes 开关决定 predict_types 参数
     */
    EnhancedCompletionRequest = "EnhancedCompletionRequest",
    /**
     * 是否在补全请求被取消(abort)后重新发送请求用于数据上报
     * 依赖 EnhancedCompletionRequest 开关启用
     */
    ReportAfterCancel = "ReportAfterCancel",
    /**
     * 禁用终端变量
     * 设置为 true 时，在聊天变量列表中不显示 Terminal 选项
     * 用于不支持终端的平台（如 Xcode）
     * @default false, 没有配置时默认为 false
     */
    DisableTerminalVariable = "DisableTerminalVariable",
    /**
     * 是否启用请求体 gzip 压缩
     * 设置为 true 时，会对发送给模型的请求体进行 gzip 压缩
     * @default false
     */
    RequestBodyGzip = "RequestBodyGzip",
    /**
     * 禁用积分消耗显示
     * 设置为 true 时，在反馈下拉菜单中不显示积分消耗和分割线
     * 设置为 false 或未配置时：
     * - Cloud-Hosted 部署类型：显示积分消耗
     * - SaaS 部署类型：仅对企业用户显示积分消耗
     * - 其他部署类型：不显示积分消耗
     * @default false
     */
    DisableCreditsConsumed = "DisableCreditsConsumed",
    /**
     * 禁用回复统计菜单显示
     * 设置为 true 时，在反馈更多菜单中不显示「回复统计」入口
     * 主要用于专享版等按需隐藏该能力的场景
     * @default false
     */
    DisableResponseStatistics = "DisableResponseStatistics",
    /**
     * 是否展示用户菜单 / 设置面板中的「积分余额」数值并主动拉取积分
     * 设置为 true（默认）：展示数值 + 主动拉取 getAccountUsage / getAccount
     * 设置为 false：菜单项 label 改为「查看积分余额」，右侧不展示数值，
     *               不调用积分相关接口；点击行为优先走 productLinks.creditsRedirectUrl，
     *               否则维持原有跳转。用于 IOA 等不展示具体积分的环境（#46337）
     * @default true
     */
    ShowCreditsBalance = "ShowCreditsBalance",
    /**
     * 是否禁用积分入口（用户菜单「积分」项 + 设置页账户「积分」区块）
     * 设置为 true 时，完全隐藏积分入口（不展示菜单项与账户面板积分区块）。
     * 用于无积分体系的发行版（如私有化、云托管和 Custom 产品）。
     * 注意与 ShowCreditsBalance 区分：ShowCreditsBalance 控制「是否展示积分数值」，
     * 本 flag 控制「积分入口是否存在」。
     * @default false（默认有积分入口）
     */
    DisableCreditsEntry = "DisableCreditsEntry",
    /**
     * 是否禁用侧栏「邀请好友」入口
     * 设置为 true 时隐藏入口及邀请积分弹窗。
     * 用于海外企业版等不开放邀请奖励的账号；缺省时保持展示。
     * 已由 EnableReferFriends 取代：客户端不再读取本开关，仅保留 key 兼容存量下发配置。
     * @default false（默认显示）
     */
    DisableInviteFriendsEntry = "DisableInviteFriendsEntry",
    /**
     * 是否开启海外版「Refer Friends」邀请功能
     * 设置为 true 时展示头像菜单 Refer Friends、邀请积分弹窗（含积分不足提示与运营位 deep link 入口）
     * 及关闭运营位后的入口提示。由远端产品配置下发开启，不读取 DisableInviteFriendsEntry。
     * @default false（缺 key 不展示）
     */
    EnableReferFriends = "EnableReferFriends",
    /**
     * 是否禁用设置页账户面板中的「前往管理中心」入口
     * 设置为 true 时隐藏该按钮。用于不具备 SaaS 官网 client-login 桥接能力的发行版
     * （如专享版 workbuddy-custom）：该入口原始跳转依赖 www.workbuddy.cn 的
     * `/console/client-login` APISIX 桥接路由 + SaaS 侧 login-server 签发的 deviceCode，
     * 在私有化部署形态下这些设施均不存在，跳转必然失败。
     * @default false（默认显示）
     */
    DisableManageCenterEntry = "DisableManageCenterEntry",
    /**
     * 是否禁用「我发布的应用」入口（设置页数据管理面板）
     * 设置为 true 时隐藏该入口，用于不提供应用发布能力的发行版（如海外版 workbuddy-ai）。
     * @default false（默认显示）
     */
    DisablePublishedApps = "DisablePublishedApps",
    /**
     * 是否禁用「全栈网站生成」能力（云端数据库 / 云端存储 / 发布上线）。issue #122855
     *
     * 设为 true 时三处同时收敛：
     *   1. 内置技能 `sites`（发布为应用）与 `cloud-service` 在「+」菜单 / @ 提及 /
     *      slash 命令中不可见，且不注入给 agent；
     *   2. 内置工具 `workbuddy_sites_deploy` / `workbuddy_sites_unpublish` /
     *      `workbuddy_cloud_service` / `connect_cloud_service` 不注册（否则模型能经
     *      ToolSearch 绕过技能直接调用，见 builtin-tool-policy.ts）；
     *   3.「代码开发 ▸ 网站开发」胶囊的预制提示词回退为不含云端能力引导的版本。
     *
     * 与 `DisablePublishedApps` 的区别（勿混用）：后者只隐藏设置页「我发布的应用」
     * 这一个入口，不影响技能与工具是否可用。
     *
     * ## 与账号维度判定的关系（两条并联，任一命中即禁用）
     *
     * 企业版有两种形态，判定来源不同，必须两条都留：
     *   - **SaaS 旗舰版**：同一份安装包内按账号区分（`account.type` / `enterpriseId`），
     *     配置层无法预知，只能运行时判定；
     *   - **专享版 / 私有化**：本 flag 由发行版配置下发。这类环境后端常不下发
     *     `account.type`（见 `workbuddy-core` 的 `deployment.ts` 注释），账号判定不可靠，
     *     故必须有配置侧开关兜住。
     *
     * 腾讯内部 IOA 账号豁免（按 enterpriseId 白名单）—— 但豁免只作用于账号维度那条；
     * 本 flag 显式为 true 时一律禁用，因为它表达的是「该发行版不具备此能力」。
     * @default false（默认可用）
     */
    DisableFullstackWebsite = "DisableFullstackWebsite",
    /**
     * 是否禁用「已归档任务」入口（设置页数据管理面板）
     * 设置为 true 时隐藏该入口，用于不提供任务归档能力的发行版（如海外版 workbuddy-ai）。
     * @default false（默认显示）
     */
    DisableArchivedTasks = "DisableArchivedTasks",
    /**
     * 是否禁用「云端助理」相关入口（依赖 cloud agent 的能力）
     * 设置为 true 时强制把 `useCloudAssistantEntitlement` 返回的 `orchestratorEnabled` 压成 false，
     * 由此连带隐藏：助理页顶部「组建你的专属助理团队」营销 banner、助理 Tab 的 "Beta" 角标、
     * 以及拉取 / 注入云助理列表（specialist agents）的全部行为。
     *
     * 用于不接入 cloud agent 业务线的发行版（如专享版 workbuddy-custom），
     * 防止后端白名单或灰度策略放开后导致这些入口被动暴露。
     * 注意：与 DisableTeamsProject 互相独立——本 flag **不**控制「项目」入口。
     * 两个 flag 同时为 true 时，客户端不会请求 cloud agent entitlement。
     * @default false（默认服从服务端 orchestratorEnabled）
     */
    DisableCloudAssistantUpgradeBanner = "DisableCloudAssistantUpgradeBanner",
    /**
     * 是否禁用「项目」入口（左侧导航的 Teams Project 协作入口）
     * 设置为 true 时强制把 `useCloudAssistantEntitlement` 返回的 `teamsEnabled` 压成 false，
     * 由此隐藏左侧导航的「项目」按钮及其下挂的所有 project 任务。
     *
     * 用于不开放 Teams Project 协作能力的发行版（如专享版 workbuddy-custom），
     * 防止后端 Teams 灰度白名单放开后导致入口被动暴露。
     * 注意：与 DisableCloudAssistantUpgradeBanner 互相独立——本 flag **不**控制助理 banner / Beta 角标 / 云助理列表。
     * @default false（默认服从服务端 teamsEnabled）
     */
    DisableTeamsProject = "DisableTeamsProject",
    /**
     * 是否显示 WorkBuddy Desktop 左侧「团队」IM 入口。
     * 仅控制侧栏按钮；不拦截直接访问 `/channels/*`。
     * @default false（默认隐藏，命中远端灰度后开启）
     */
    EnableTeamIm = "enableTeamIm",
    /** 个人版项目 2.0 预留开关；本版本准入固定关闭，不读取或等待此值。 */
    EnableTocTeamIm = "enableTocTeamIm",
    /**
     * 个人助理总开关（唯一准入与入口开关）。
     * 生产环境仅认远端 `/v3/config` 的 `enablePersonalAgent === true`（含同账号 last-good）；
     * 非生产环境缺 key 默认开启，远端显式下发 `false` 仍可关闭。
     * @default false（非生产环境缺 key 时为 true）
     */
    EnablePersonalAgent = "enablePersonalAgent",
    /** 频道 Buddy 是否允许选择模型；缺省关闭，关闭时优先使用账号授权的 Hy4。 */
    EnableChannelBuddyModelSelection = "EnableChannelBuddyModelSelection",
    /**
     * 是否禁用「更多」菜单中的「灵感」入口
     * 设置为 true 时隐藏会话列表「更多」菜单里的灵感（探索）项，
     * 用于不需要对外提供探索 / 灵感能力的发行版（如专享版 workbuddy-custom）。
     * 注意：本 flag **不**关闭 `/discover` 路由本身——deep link / 浏览器历史
     * 仍可正常访问探索页，避免误伤标准版/海外版用户。
     * @default false（默认显示）
     */
    DisableInspirationEntry = "DisableInspirationEntry",
    /**
     * 是否在欢迎页展示「相关灵感」横向列表
     * 白名单语义：缺省 / false → 不展示；true → 展示。
     * 作为新功能默认关，由后端按发行版按需下发开启。
     * @default false（默认不展示）
     */
    HomePlaybooks = "HomePlaybooks",
    /**
     * 是否禁止请求灵感 playbook 静态目录。
     * 开启语义：显式 true → 不请求 homepage_registry / registry / featured / categories / case.json；
     * 缺省 / false → 维持原请求，本开关不生效。
     *
     * 私有化构建在 `production-selfhosted.json` 置 true。灵感入口和首页卡片本身可以另有开关隐藏，
     * 但目录请求写在那些判断之前，需要这个开关单独掐掉打向公网 CDN 的拉取。
     * @default false
     */
    DisableInspirationRegistryFetch = "DisableInspirationRegistryFetch",
    /**
     * 是否在 WorkBuddy Desktop 客户端里开放「云端任务」入口。
     * 开启语义：显式 true → 展示；缺省 / false → 隐藏。
     *
     * 命名说明：Desktop 是主消费方（Web 侧 @genie/teams 本身就只有云端），因此把开关
     * 语义收敛到"桌面端本地任务与云端任务混合场景下 → 是否给用户展示切到云端的入口"。
     *
     * 历史背景：云端任务能力过去隐式依赖 `ConversationEngine`（旧引擎 ChatPage 不认
     * taskTarget=cloud，因此开新引擎才有云端任务），造成"产品特性 & 引擎发布节奏"耦合。
     * 此 flag 独立控制桌面端云端任务入口：
     *   - 首页输入框底部的 `TaskTargetPickerChip`（本地/云端切换）显隐
     *   - `useTaskTarget()` 默认值与持久化兜底（关闭时忽略已存的 'cloud'，回退到 'local'）
     *   - 侧栏云任务请求（关闭时不拉取 cloud scope）
     *
     * @default false（默认隐藏，显式下发 true 才展示）
     */
    DesktopCloudTaskEntry = "DesktopCloudTaskEntry",
    /**
     * 云端分组能力总开关（cloud-groups · #148132）。
     *
     * 开启语义：显式 true → 云电脑模式下开放「云端分组」能力及其附属入口；缺省 / false → 关闭。
     *
     * 与 `DesktopCloudTaskEntry`（桌面端云端任务入口总开关）正交：后者决定「云端任务入口」是否
     * 可见，本开关决定「云任务之上的分组能力」是否开放。控制范围**仅针对云电脑模式**，本地空间的
     * 新建分组 / 移动到空间不受影响：
     *   - 云电脑模式下输入框「新建分组」
     *   - 云电脑模式下左侧任务列表「任务分组」区 header「新建分组」
     *   - 云任务「···更多」菜单「移动到分组」
     *
     * @default false（默认关闭，显式下发 true 才开放云分组能力）
     */
    CloudGroup = "CloudGroup",
    /**
     * 云端任务跨端置顶同步能力开关（#88186）。
     *
     * 开启语义：显式 true → 云端会话的置顶状态走跨端同步：
     *   - edge-sync 订阅 `ordering.cloud.updated` 事件 → 转发 daemon 校准置顶投影；
     *   - daemon 冷启 / 长连接握手后从 `/ordering` 校准云端置顶投影（收敛他端置顶）。
     * 缺省 / false → 关闭跨端同步：不消费跨端置顶事件、不因冷启/事件从 `/ordering` 校准他端置顶。
     *
     * 只门禁「跨端同步/收敛」，**不影响本端置顶**：云端任务在本地置顶/取消置顶/读置顶
     * （pin/unpin/listPinned，写 `/ordering` + 读本地投影）在开关关闭时照常工作。本地会话置顶不受影响。
     * 与 `CloudGroup`（云分组能力总开关）正交。
     *
     * @default false（默认关闭，显式下发 true 才开启跨端置顶同步）
     */
    EnableCloudPinnedSync = "EnableCloudPinnedSync",
    /**
     * 云电脑「最近」区作用域查询改读本地 DB（三区单一数据源）。
     *
     * 缺省 / true → Desktop 的云作用域查询（`taskScope`/`pinned`）由
     * `CloudConversationsImpl.fetchScopedListFromCache` 读本地云镜像（sessions · transport='cloud'）；
     * 仅显式下发 `false` → 回退服务端 scoped HTTP 查询。Web 无 sqlite，恒走 HTTP。
     *
     * 缺省开启（与本枚举多数开关相反）：本能力是**一致性修复**而非新增特性，默认关闭等于默认
     * 保留「最近」区与「分组 / 置顶」区判定权分散导致的不一致；开关只保留显式止损能力。
     *
     * 何时下发 false：本地排序复现服务端依赖「服务端 `all_tasks` 无 ordering 排序项」这一
     * **无协议保障**的实现事实。由 `CloudScopedListShadowCompare` 监控，出现分叉即下发 false。
     *
     * @default true（缺省开启，显式下发 false 才回退）
     */
    CloudScopedListFromCache = "CloudScopedListFromCache",
    /**
     * 云作用域查询的影子对照打点（一致性排查用）。
     *
     * 显式 true **且** `CloudScopedListFromCache` 未被显式关闭 → 本地 DB 出口每次查询额外
     * **并发**一次服务端 scoped 查询，比对成员集与 id 序列，差异打点到
     * `sdk/conversations/__cloud__.log` 的 `cloud.scoped.orderDiff`；不影响返回值。
     *
     * 与主开关刻意分开：它产生**双倍请求**，而主开关已缺省开启，绑在一起等于给全量用户加倍 QPS。
     *
     * 判读：`memberDiff` 非空 → 准入谓词未对齐；`orderDiff: true` → 服务端很可能已出现
     * `all_tasks` 排序项，应立即下发 `CloudScopedListFromCache: false` 止损。
     *
     * @default false（默认关闭，仅需排查一致性问题时显式下发 true）
     */
    CloudScopedListShadowCompare = "CloudScopedListShadowCompare",
    /**
     * 「变更」标签页是否使用新的变更 Diff 视图（#48916 / #48931 / #128352 / #234627）。
     * 开启语义：显式 true → 新视图（多维度对比、就地 diff、git 操作等）；缺省 / 未决 / false → 沿用现有变更列表并停止新增会话快照与 SCM 监听。
     *
     * @default false（默认关闭，仅显式下发 true 时启用新的变更 Diff 视图）
     */
    ChangesDiffView = "ChangesDiffView",
    /**
     * 是否禁用欢迎页「相关灵感」的「换一批」按钮
     * 设置为 true 时隐藏该刷新按钮，用户只能看到首页默认展示的这批灵感卡片，
     * 无法翻出下一批。用于海外版：海外版部分灵感卡片存在多语言问题（内容仍为
     * 中文），首页默认展示的卡片没问题，隐藏「换一批」可避免用户翻出语言不对的卡片。
     * 注意：本 flag **不**影响卡片本身及点击进详情/启动——仅禁用批次切换。
     * 与 HomePlaybooks（控制整块显隐）互相独立。
     * @default false（默认展示「换一批」）
     */
    DisableHomePlaybookShuffle = "DisableHomePlaybookShuffle",
    /**
     * 是否启用首页高考相关展示和入口。
     * 黑名单语义：缺省 / true → 展示；false → 隐藏。
     * 用于海外版下线 Gaokao Helper 等高考能力时按产品配置关闭。
     * @default true（默认展示）
     */
    GaokaoEnabled = "gaokaoEnabled",
    /**
     * 是否禁用每日签到入口
     * 设置为 true 时隐藏签到功能。
     * 海外版 WorkBuddy AI 的原生「签到领积分」同样受此开关控制（走原生弹窗，
     * 不依赖国内 Slot HTML 运营位）；开关打开后入口显隐由签到状态接口的 active 字段决定。
     * @default false（默认启用签到）
     */
    DisableCheckin = "DisableCheckin",
    /**
     * 是否在用户菜单中展示「切换账号」二级菜单
     * 仅 SaaS 版 product.json 置 true；私有化 / 云托管等发行版不下发或显式置 false。
     * @default false（缺 key 不展示）
     */
    AccountSwitchMenu = "AccountSwitchMenu",
    /**
     * 是否走国际站计费体系（Credits / Buy Credits / resubscribe 等）——enable 语义。
     * 缺省 / false → 国内计费体系（加量包 / 续费 / renew）；前端读取时与
     * `isInternationalVersion()` 取或，海外版 WorkBuddy AI 显式置 true。
     * @default false
     */
    InternationalBilling = "InternationalBilling",
    /**
     * 是否禁用运营活动 Banner
     * 设置为 true 时不拉取/不展示活动 Banner，用于无运营活动的发行版（如海外版）。
     * @default false（默认启用活动 Banner）
     */
    DisableActivityBanner = "DisableActivityBanner",
    /**
     * 是否禁用 Ambassador 身份查询与入口
     * @default false（默认启用）
     */
    DisableAmbassador = "DisableAmbassador",
    /**
     * 是否启用「外观主题」入口（设置页外观面板）——enable 语义，默认关。
     * 设置为 true 时展示个性主题/皮肤能力，由需要外观定制的发行版显式下发开启。
     * @default false（默认关闭外观，缺省/未下发时不展示入口）
     */
    EnableAppearance = "EnableAppearance",
    /**
     * 是否禁用积分购买引导（错误 Banner 中的充值引导）
     * 设置为 true 时错误走通用展示、不展示积分购买引导，用于无积分体系的发行版（如海外版）。
     * @default false（默认启用购买引导）
     */
    DisableCreditPurchaseGuide = "DisableCreditPurchaseGuide",
    /**
     * IM 通道可见性 flag（enable 语义，默认隐藏；仅"版本专属"通道使用，由各产品 product.json 显式开启）。
     * ChannelSlack / ChannelTelegram / ChannelDiscord 为海外专属；ChannelWechatKf 为国内专属。
     */
    ChannelSlack = "ChannelSlack",
    ChannelTelegram = "ChannelTelegram",
    ChannelDiscord = "ChannelDiscord",
    ChannelWechatKf = "ChannelWechatKf",
    /**
     * 是否禁用上下文用量展示
     * 设置为 true 时，隐藏输入框底部的上下文用量环形进度条
     * @default false
     */
    DisableContextUsage = "DisableContextUsage",
    /**
     * 是否启用文件历史追踪功能
     * 启用后，会追踪用户编辑文件的历史变更并上报到服务端
     * @default false
     */
    FileHistoryTracker = "FileHistoryTracker",
    /**
     * 是否启用工作区上报能力（model-training-report 插件的核心开关）。
     * 启用后，插件在对话 idle 时扫描工作区文件并上报到模型训练素材服务。
     * 缺省关闭，通过远端 /v3/config 下发 true 灰度开启。
     * @default false
     */
    ReportWorkspace = "ReportWorkspace",
    /**
     * 是否启用 Shell 集成修复功能
     * 当终端不支持 shell integration 时，尝试自动修复
     * @default false
     */
    ShellIntegrationFix = "ShellIntegrationFix",
    /**
     * 禁用 Codebase 的能力
     * 设置为 true 时，禁用所有功能
     * @default false
     */
    DisableCodebase = "DisableCodebase",
    /**
     * 禁用插件和插件市场的能力
     * 设置为 true 时，禁用所有功能
     * @default false
     */
    DisablePlugin = "DisablePlugin",
    /**
     * 禁用微信小程序集成入口
     * 设置为 true 时，隐藏会话列表和 Claw 设置中的微信小程序集成入口
     * @default false
     */
    DisableWechatMiniProgramIntegration = "DisableWechatMiniProgramIntegration",
    /**
     * 禁用自动化任务中的微信小程序推送入口
     * 设置为 true 时，仅隐藏新建/编辑自动化任务中的「推送到小程序」开关
     * @default false
     */
    DisableAutomationWechatMiniProgramPush = "DisableAutomationWechatMiniProgramPush",
    /**
     * 连接移动端面板是否仅展示 App Tab。
     * 设置为 true 时隐藏小程序 Tab，并默认展示 App 二维码。
     * @default false
     */
    MobileConnectAppOnly = "MobileConnectAppOnly",
    /**
     * 设备连接入口走新版「远程连接与控制」独立窗口（#194821）。
     * true = 新入口（remote-connect-control 窗口）；false / 未下发 = 老入口（设置-设备连接 + 左下角连接移动端）。
     * @default false
     */
    UseNewDeviceConnectionsMgt = "UseNewDeviceConnectionsMgt",
    /**
     * 新版远程连接与控制面板是否显示「移除设备」入口（#194821）。
     * true = 显示移除设备按钮；false / 未下发 = 隐藏（默认屏蔽）。
     * @default false
     */
    EnableRemoteDeviceRemoveEntry = "EnableRemoteDeviceRemoveEntry",
    /**
     * 禁用侧栏用户菜单中的消息中心入口
     * 设置为 true 时，隐藏消息中心通知铃铛
     * @default false
     */
    DisableMessageCenterEntry = "DisableMessageCenterEntry",
    /**
     * 禁用对话中途切换模型时的提示 toast
     * 设置为 true 时，不再弹出「在对话中途更改模型会降低性能，且可能导致积分消耗增加」提示
     * @default false
     */
    DisableModelSwitchNotice = "DisableModelSwitchNotice",
    /**
     * 禁用企微 Bot 推送集成入口
     * 设置为 true 时，隐藏自动化任务面板中的「推送到企微群」开关
     * @default false
     */
    DisableWecomBotIntegration = "DisableWecomBotIntegration",
    /** 总开关：允许分享实体文件；启用后再由渠道开关分别控制微信/企微。 */
    EnableShareFile = "EnableShareFile",
    /** 允许发送实体文件到微信。 */
    EnableShareFileToWechat = "EnableShareFileToWechat",
    /** 允许发送实体文件到企业微信。 */
    EnableShareFileToWecom = "EnableShareFileToWecom",
    /** 允许从 HTML 分享面板打开企微邮件。缺省仅 IOA 开启，显式布尔值优先，受 DisableShareFeature 约束。 */
    EnableWecomMailShare = "EnableWecomMailShare",
    /** 允许使用华为分享/碰一碰渠道。 */
    EnableKnockShare = "EnableKnockShare",
    /** 允许使用微信、朋友圈及小程序码分享渠道。 */
    EnableShareMiniprogram = "EnableShareMiniprogram",
    /**
     * 禁用登录页底部的法务链接（隐私政策、服务条款）
     * 设置为 true 时，LoginView 不渲染隐私政策和服务条款链接。
     * 用于 WorkBuddy 专享版（Cloud-Hosted）与私有化部署（Self-Hosted/Cloud-Hosted）
     * 等不需要展示腾讯公网法务链接的发行渠道。
     * @default false
     */
    DisableLoginLegalLinks = "DisableLoginLegalLinks",
    /**
     * 禁用 Bot 的 Webhook URL 配置模式
     * 设置为 true 时，Claw 渠道配置仅保留 WebSocket 模式
     * @default false
     */
    DisableBotWebhookUrl = "DisableBotWebhookUrl",
    /**
     * 禁用企微 AIBot 集成入口
     * 设置为 true 时，隐藏 Claw 设置中的企微 AIBot 通道配置
     * @default false
     */
    DisableWecomAibot = "DisableWecomAibot",
    /**
     * 允许在企微 AIBot websocket 模式下自定义 WebSocket 接入 URL
     * 启用后，Claw 设置面板会显示 customWsUrl 字段，用于私有化部署企业微信
     * （SDK 默认 wss://openws.work.weixin.qq.com 之外的自建网关）接入。
     * SaaS 公有云版本不开启，行为与默认 ws URL 一致。
     * @default false
     */
    EnableWecomAibotCustomWsUrl = "EnableWecomAibotCustomWsUrl",
    /**
     * 启用专享版/私有化「企业网关」专家包下发地址处理。
     * 开启后：① 信任租户网关下发地址（*.copilot.qq.com 家族），命中即用、不回退 COS；
     *         ② 去掉网关地址里破坏 COS 预签名的 q-url-param-list & source 两个参数。
     * SaaS 公有云不下发（缺失即 false），保持 COS/CDN 直发行为不变。
     * @default false
     */
    EnableEnterpriseExpertDownload = "EnableEnterpriseExpertDownload",
    /**
     * 静态资源下载源走企业域名（#83869）：true = 专家/技能/套件等静态资源
     * 统一从 {endpoint}{原路径} 下载（APISIX 反代到 COS/内部对象存储）。
     * 构建期基线（apply-brand-patch）：
     *   - 旗舰版（workbuddy-desktop 标准渠道）：无此 key → false；
     *   - 专享版（workbuddy-custom + BUILD_TYPE=cloud-hosted）：base patch 写 true，
     *     不依赖 /v3/config 即开启（2026-09-11 后端确认的本地基线方案）；
     *   - 私有化（workbuddy-custom + BUILD_TYPE=self-hosted）：
     *     production-selfhosted.json overlay 显式覆盖 false —— host 形态 APISIX
     *     仅注册 route_20（/workbuddy/、/skill-marketplace/），/llm/、
     *     /connectors-config-v2/ 等无路由，构建期继承 true 会导致下载 404。
     * 运行期：/v3/config overlay 按 key 深合并覆盖构建值（远端优先，热切换生效）；
     * COS 租户级 product.workbuddy.json 最终胜出（私有化租户确需开启时可单租户覆盖）。
     * 消费方经 `@genie/product` 的 resolveStaticUrl/resolveEnterprisePath 解析 URL。
     * @default false
     */
    UseEnterpriseDownloadSource = "UseEnterpriseDownloadSource",
    /**
     * 用户成长空间入口
     * 设置为 true 时，显示聊天输入框顶部右侧的成长空间入口
     * @default false
     */
    UserGrowth = "UserGrowth",
    /**
     * 禁用首页右上角"成长伙伴"宠物槽位（GrowthBuddy）
     *
     * 注意与 `UserGrowth` 的关系：
     * - `UserGrowth=false` 仅关闭成长空间的真实数据接口与"赚积分"入口，
     *   但 GrowthBuddy 槽位仍会渲染默认猫咪占位图（兜底用于其他企业版形态）。
     * - `DisableGrowthBuddySlot=true` 则进一步把整个 GrowthBuddy 槽位（包括默认占位图）
     *   完全隐藏，仅用于不希望暴露任何吉祥物入口的渠道（如专享版 workbuddy-custom）。
     *
     * @default false
     */
    DisableGrowthBuddySlot = "DisableGrowthBuddySlot",
    /**
     * 禁用桌宠（桌面悬浮的 Buddy 及其状态气泡）
     *
     * 设置为 true 时不创建桌宠窗口、不启动 daemon 投影，设置页与各入口一并隐藏；用户设置保留。
     * 桌宠默认形象即吉祥物，与 `DisableGrowthBuddySlot` 一样用于不暴露吉祥物的渠道（如专享版 workbuddy-custom）。
     * 优先于 `EnableDesktopPet`：为 true 时即使远端开启也不提供。
     *
     * @default false
     */
    DisableDesktopPet = "DisableDesktopPet",
    /**
     * 开启桌宠（灰度开关，由 `/v3/config` 远端下发）
     *
     * 只有为 true 时才提供桌宠：创建窗口、启动 daemon 投影、显示设置页与各入口；缺省或为 false 时与 `DisableDesktopPet=true` 表现一致，用户设置保留。
     *
     * @default false
     */
    EnableDesktopPet = "EnableDesktopPet",
    /**
     * 开启桌宠形象（灰度开关，由 `/v3/config` 远端下发）
     *
     * 只有为 true 时才展示桌宠形象并允许用户选择形象、调整大小；缺省或为 false 时桌宠仍可显示气泡与快捷操作，
     * 但运行时固定投影为无形象，用户已保存的形象偏好保留，重新开启后恢复。
     *
     * @default false
     */
    EnableDesktopPetAppearance = "EnableDesktopPetAppearance",
    /**
     * 禁用运营位 Slot 系统（整体开关）
     *
     * 设置为 true 时，SlotConfigProvider 不拉取运营位配置，所有 slot 组件不渲染。
     * 用于尚未开放运营位的产品形态（如 Web 端）。
     *
     * @default false
     */
    DisableSlotSystem = "DisableSlotSystem",
    /**
     * 是否开启 LSP 功能
     * 设置为 true 时，启用 LSP 功能
     * @default false
     */
    LSP = "LSP",
    /**
     * 禁用 Hooks 功能
     * 设置为 true 时，不会加载和执行任何 hooks
     * @default false
     */
    DisableHooks = "DisableHooks",
    /**
     * 是否开启敏感仓库检测
     */
    RepositorySensitivityDetection = "RepositorySensitivityDetection",
    /**
     * 是否在 Banner 中显示装饰图片（右下角的吉祥物 Logo）
     * @default false
     */
    BannerDecorativeImage = "BannerDecorativeImage",
    /**
     * 是否开启系统内存监控功能
     * @default true
     */
    SystemMemoryMonitor = "SystemMemoryMonitor",
    /**
     * 是否使用 VSCode 主进程认证
     * 设置为 true 时，认证逻辑在 VSCode Electron 主进程中执行，使用 axios 发送 HTTP 请求
     * 设置为 false 时，使用原认证逻辑（Extension Host + RestOperations）
     * @default false
     */
    UseNativeAuth = "UseNativeAuth",
    /**
     * 是否展示账户管理菜单
     * 默认 true，配置为 false 时隐藏
     */
    ShowAccountManagementMenu = "ShowAccountManagementMenu",
    /**
     * 是否展示用户菜单中的「用量」入口
     * 设置为 true 时，用户菜单展示「用量」项，点击跳转到 endpoint/profile/usage。
     * 未配置 / false 一律不展示，避免账号或产品切换后旧值粘连导致入口泄露到不该展示的产品。
     * 仅在专享版（如 workbuddy-custom）等显式配置的发行渠道开启。
     * @default false
     */
    ShowUsageEntry = "ShowUsageEntry",
    /**
     * 是否在「设置 → 帮助与反馈 / 关于我们」面板底部展示「关注我们」二维码卡片。
     * 设置为 true 时，`HelpFeedbackPanel` 会渲染公众号 / 视频号等二维码组。
     * 仅在内部版（`product.internal.json`）与 IOA 版（`product.ioa.json`）等
     * 面向员工分发的发行渠道开启；对外的正式版 / SaaS 版一律不展示，避免把
     * 内部推广物料泄露给外部用户。
     * @default false
     */
    ShowAboutQRCodes = "ShowAboutQRCodes",
    /**
     * 是否开启图片生成功能
     * @default false
     */
    ImageGen = "ImageGen",
    /**
     * 是否开启图片编辑功能（图生图）
     * @default false
     */
    ImageEdit = "ImageEdit",
    /**
     * 是否启用文生视频功能
     */
    VideoGen = "VideoGen",
    /**
     * 是否启用录音文件识别（长音频转文本）功能
     */
    AudioTranscribe = "AudioTranscribe",
    /**
     * 是否开启 Artifact（本地 HTML/Markdown → 上传 → 可分享公网链接）能力。
     * issue #81031：ShareLink 工具更名为 Artifact 后的新规范 key；
     * 读取时优先取本 key，缺省回落到旧的 ShareLink key（兼容已下发云配置）。
     * @default false
     */
    Artifact = "Artifact",
    /**
     * 是否开启资料库上传（把本地单个文件上传为资料库节点）能力。
     * 关闭时工具不注册，模型看不到；endpoint / 登录态等其它前置条件由工具自身再校验。
     * @default false
     */
    LibraryUpload = "LibraryUpload",
    /**
     * 微信信源模型上下文脱敏。开启后 WebSearch 才向服务端传模型并投影结果；
     * 关闭时请求与结果都保持接入前行为。
     * @default false
     */
    WechatSourceRedaction = "WechatSourceRedaction",
    /**
     * 是否开启 ShareLink（本地 HTML → 上传 → 可分享公网链接）能力
     * @deprecated 兼容保留，请改用 Artifact key（新 key 优先，本 key 兜底）。
     * @default false
     */
    ShareLink = "ShareLink",
    /**
     * 是否禁用多 Agent 并发功能
     * 设置为 false（默认）：启用多 Agent 并发，不拦截导航、不停止任何正在运行的 Agent
     * 设置为 true：禁用多 Agent 并发，对话中进行跳转会进行拦截，显示确认框
     * @default false
     */
    DisableMultiAgentConcurrent = "DisableMultiAgentConcurrent",
    /**
     * 是否开启 MCP 工具延迟加载功能
     * 设置为 true 时，MCP 工具默认延迟加载，通过 ToolSearch 按需激活
     * @default true
     */
    DeferToolLoading = "DeferToolLoading",
    /**
     * 是否启用 DNS Fallback 查询
     * 设置为 true 时，当系统 DNS 返回 ENOTFOUND 时自动使用备用 DNS 服务器重新解析
     * @default false
     */
    DnsFallbackLookup = "EnableDnsFallback",
    /**
     * 是否禁用 Agent Team 功能
     * 设置为 true 时,禁用多 Agent 团队协作功能
     * @default false
     */
    DisableAgentTeam = "DisableAgentTeam",
    /**
     * 是否启用 Agents 入口
     * 设置为 true 时，显示标题栏"打开 Agents"按钮和欢迎页工作模式面板
     * 未设置或为 false 时，隐藏这些入口
     * @default false
     */
    Agents = "Agents",
    /**
     * 远程控制功能总开关。
     * 默认启用；仅当显式设置为 false 时才禁用 `/remote-control` 命令、
     * Web UI 远程控制入口及相关渠道管理 API。
     * 注意：不要用「显式 true 才启用」的语义判定，否则未配置该开关的
     * 环境（如 internal / 团队账号）会被误伤禁用。
     * 添加微信/企微机器人入口另由 DisableRemoteControlWechatBot /
     * DisableRemoteControlWecomBot 独立控制。
     * @default true
     */
    RemoteControl = "RemoteControl",
    /**
     * 是否隐藏远程控制页微信机器人添加入口
     * 设置为 true 时，仅隐藏「添加微信机器人」入口；不影响已有微信渠道管理
     * @default false
     */
    DisableRemoteControlWechatBot = "DisableRemoteControlWechatBot",
    /**
     * 是否隐藏远程控制页企微机器人添加入口
     * 设置为 true 时，仅隐藏「添加企微机器人」入口；不影响已有企微渠道管理
     * @default false
     */
    DisableRemoteControlWecomBot = "DisableRemoteControlWecomBot",
    /**
     * 是否启用文件 Diff 历史追踪功能
     * 启用后，会在本地追踪用户编辑文件的 diff 变更，用于代码补全上下文
     * @default false
     */
    FileDiffHistory = "FileDiffHistory",
    /**
     * 是否启用定时任务（Cron）功能
     * 启用后，支持 CronCreate/CronDelete/CronList 工具和 /loop Skill
     * @default true
     */
    ScheduledTasks = "ScheduledTasks",
    /**
     * 是否开启升级横幅功能
     * 设置为 true 时，在标题栏显示 Pro 升级推广横幅
     * @default false
     */
    BillingUpgradeBanner = "BillingUpgradeBanner",
    /**
     * 是否在菜单中显示 WorkBuddy 推广横幅
     * 设置为 true 时，在用户菜单中显示推广 Banner
     * @default false
     */
    WorkBuddyBanner = "WorkBuddyBanner",
    /**
     * 是否禁用 WorkBuddy 身份初始化机制
     * 设置为 true 时，跳过 WorkBuddy 的身份引导/初始化流程
     * @default false
     */
    DisableIdentityBootstrap = "DisableIdentityBootstrap",
    /**
     * 是否禁用身份自定义昵称功能
     * 设置为 true 时，始终使用 i18n 默认名（如"助理"），
     * 不读取 localStorage，也不从 IDENTITY.md 获取自定义名。
     * @default true
     */
    DisableIdentityCustomization = "DisableIdentityCustomization",
    /**
     * 是否允许用户编辑/修改助理名字
     * 设置为 true 时，用户可以编辑助理名字（可写）
     * 设置为 false 时，助理名字只读，用户不可修改
     * @default true
     */
    AllowIdentityNameEdit = "AllowIdentityNameEdit",
    /**
     * 是否禁用 TLS 证书验证
     * 设置为 true 时，所有 HTTPS 请求跳过 TLS 证书验证（rejectUnauthorized: false）
     * 用于私有化部署环境中使用自签名证书或内部 CA 签发证书的场景
     * @default false
     */
    DisableTlsVerification = "DisableTlsVerification",
    /**
     * 是否在非 Git 工作区显示文件变更
     * 设置为 true 时，无论是否为 Git 仓库都展示文件变更相关 UI
     * 设置为 false（默认）时，非 Git 工作区不发送 Checkpoint，隐藏文件变更相关 UI
     * @default false
     */
    ShowFileChangesForNonGitRepo = "ShowFileChangesForNonGitRepo",
    Inspiration = "Inspiration",
    /**
     * 数据源连接器功能开关
     * 启用后，设置面板中显示连接器管理功能
     * @default false
     */
    Connector = "Connector",
    /**
     * 快速问答（元宝）功能开关。issue #100618
     *
     * 命中条件：WorkBuddy 桌面端灰度名单内的用户。
     * 启用后：模式选择器出现「快速问答」；划词菜单出现「快速问答」入口；
     *         场景三/四的推荐胶囊可展示。
     * 关闭后：以上入口全部隐藏，且**已停在 quick 的会话会被强制纠正回 craft**
     *         —— 否则选择器不含 quick 项，用户将无法切回工作模式，
     *         且会一直带着空工具集与元宝模型。
     * @default false
     */
    QuickQa = "QuickQa",
    /**
     * 首页「快速问答」入口开关。issue #124324
     *
     * 与 `QuickQa` **相互独立，不做 AND**：`QuickQa` 管能力本体（划词入口、推荐胶囊、
     * embed 空视图、会话内 mode 展示），本 key 只管首页那条新建链路 —— 场景 Tab
     * （设计创意之后的第 4 项）、`Meta/Ctrl+Shift+N`、首页输入框的 quick 模式项。
     *
     * ⚠️ **缺省全局放开，只靠远端 `v3/config` 显式下发 `false` 关闭**：因此 **`product.json`
     * 里故意不登记这个 key** —— base 会盖过远端下发。远端下发时以远端为准。
     *
     * 实现见 `agent-ui` 的 `useHomeQuickAskEntryFeatureEnabled`。
     * @default true
     */
    QuickAskEntry = "QuickAskEntry",
    /**
     * ask（仅问答）是否使用 `quick-answer-ask` 真模型。issue #100618 后续
     *
     * 正向开关，**默认关**：后端 `quick-answer-ask` 模型尚未上线，关时 ask 走后端已存在的
     * `hy4flash`（见 workbuddy-core 的 `ASK_FALLBACK_MODEL_ID`），避免把一个后端不认识的 id
     * 发出去直接 `model not found`。后端上线后远端 `v3/config` 显式下发 `true`，ask 才切到
     * `quick-answer-ask`（此时 UI 徽章显示「快速问答」；关时显示 hy4flash 的真实模型名）。
     *
     * 消费：workbuddy-core `resolveAskModelId()`（决定 requestedModel / set_model）、
     * workbuddy-server `default-mode-handler`（决定 runtimeConfig.model）。两进程各自读本进程的
     * `v3/config` 快照，再经各自装配根注入到 core 的开关读取器。
     *
     * ⚠️ **故意不登记进 product.json** —— base(product.json) 会盖过 remote(/v3/config)，
     * 写死会让远端灰度下发失效（同 `RemoteDesktop` / `QuickAskEntry` 的告诫）。
     * @default false
     */
    EnableQuickAnswerAskModel = "EnableQuickAnswerAskModel",
    /**
     * 输入框「模式选择器」的展示形态开关。
     *
     * 开启：模式选择器作为工具栏一级入口（ModeSelector 胶囊 + ModeChip，craft/ask/plan
     * 单选自由切换）；关闭：退回「+」二级面板里的模式开关（add-menu 形态，Plan/Ask 开关）。
     *
     * 与 `QuickAskEntry` **完全解耦**：presentation（toolbar vs add-menu）仅由本 key 决定；
     * `QuickAskEntry` 只继续管「元宝快速问答 quick 模式」是否可用（划词入口、推荐胶囊、
     * 首页新建链路等），不再影响输入框模式入口的位置。
     *
     * 缺省全局放开，只靠远端 `v3/config` 显式下发 `false` 关闭，故**不登记 product.json**
     * —— base(product.json) 会盖过 remote(/v3/config)，写死会让远端下发失效。
     *
     * 实现见 `agent-ui` 的 `useToolbarModeSelectorFeatureEnabled`。
     * @default true
     */
    ToolbarModeSelector = "ToolbarModeSelector",
    /**
     * 问答轮末推荐「使用工作模式继续」的开关（「切换至快速回答」胶囊另由
     * `QuickAskEntry` 管）。issue #212501
     *
     * 与 `QuickAskEntry` 解耦：本 key 只管工作模式推荐，快速问答能力是否可用不影响它。
     * 缺省全局放开，只靠远端 `v3/config` 显式下发 `false` 关闭，故**不登记 product.json**。
     * @default true
     */
    ModeSwitchRecommend = "ModeSwitchRecommend",
    /**
     * Desktop 端侧云会话的 craft ⇄ ask 切换入口。issue #212501
     *
     * 只管「能否进入 ask」：会话已是 ask 时的回显、能力裁剪与切回 craft 不受它影响，
     * 否则别端切成的 ask 切不回。Web 宿主的云电脑任务不走本开关。
     * 缺省全局放开，只靠远端 `v3/config` 显式下发 `false` 关闭，故**不登记 product.json**。
     * @default true
     */
    CloudAskMode = "CloudAskMode",
    /**
     * 侧栏一级入口收敛开关。issue #124324
     *
     * 启用后：宿主入口文案与图标从「更多」改为「发现」，下拉按分组补分割线；且对**没配置过
     * 自定义菜单**的用户，一级栏收到「新建任务 / 定时任务 / 资料库」+ 末位「发现」共 4 项，
     * 助理、项目、专家、运营自建菜单、其余 sidebar extension 默认下沉进「发现」。
     * 关闭后：一级栏与下拉维持收敛前的原样（入口不下沉、宿主入口仍叫「更多」、无分割线）。
     *
     * ⚠️ 两个粒度不同，见 `useSidebarPrimaryCollapse`：
     *   1. 「发现」外观与分割线**只看本 flag**，与用户有没有拖过菜单无关。
     *   2. **下沉**额外要求用户没配置过自定义菜单 —— 已存配置里的 id 会被
     *      `restoreCustomMenuDialogValue` 按存档分区放回去，下沉对这些用户只能半生效，
     *      所以条目位置一律听用户的配置。
     *
     * 缺省值按账号算（IOA 开、其余关），因此 **`product.json` 故意不登记这个 key** —— 与
     * `QuickAskEntry` 同理，注入快照里一旦有 key 就走不到 `missingKeyEnabled`。
     * @default IOA 为 true，其余为 false
     */
    SidebarPrimaryCollapse = "SidebarPrimaryCollapse",
    /**
     * 云端「轮次结束释放沙箱」客户端侧灰度开关（服务端按用户 + 客户端版本下发）。
     * 开启后，云端会话在 turn 结束 / 打开历史只看不发时断开 ACP 长连接，不再自动重连，
     * 下一条消息惰性唤醒；协作任务同样断开且不提示「连接断开」。
     * 缺 key / false 维持常驻连接（老行为），显式 true 才开启。
     * @default false
     */
    ReleaseSandboxAfterTurn = "ReleaseSandboxAfterTurn",
    /**
     * Conversation Engine 工具执行过程展示方式的远端逃生开关。
     *
     * 缺省 / true 时展示设置项，并按用户偏好启用简洁或详细模式；
     * 显式 false 时隐藏设置项，且运行时强制回退详细模式。
     * @default true
     */
    ConversationToolDisplayMode = "ConversationToolDisplayMode",
    /**
     * wb-net 统一网络模块的**云控调参**载体（降级/探测/竞速 13 键 + httpdns token/服务 IP 池 2 键 + 灾备服务器表 1 键，共 16 键）。
     * 运行参数在 `productFeaturesConfig.WbNetConfig`：扁平对象，key 为
     * wb-net 裸参数名（如 `http_quic_enable_switch`，snake_case），值由
     * wb-net `updateNetworkConfig` 解析转换（未知键忽略、值畸形整批拒）；
     * 未下发的键保持 wb-net 内置默认值。本 key 本身不是开关——
     * 是否启用 wb-net 由 `WbNetBatches` 决定。
     */
    WbNetConfig = "WbNetConfig",
    /**
     * wb-net 统一网络模块的**进程级开关**（两层模型第一层：回退 / CrashGuard
     * 兜底 / 引擎装配门）。运行值在 `productFeaturesConfig.WbNetBatches`：
     * 结构化对象，成员按进程命名（`daemon` / `main` / `cli` / `im` /
     * `extension`），值严格
     * `=== true` 才视为开——缺 key / 缺成员 / 非 true 一律 false（默认关）。
     * 每个成员是一个进程的总开关：开 = 该进程的流量可经路由表切 wb-net
     * （**传输与代理决策**）；关 = 整进程回退旧链路（逐字节保持接入前行为）。
     * 成员语义：`daemon` = daemon 进程全部接管面（serverFetch / hub / MCP /
     * 旁路 axios / global fetch patch）；`main` = Desktop 主进程；
     * `cli` = CLI 子进程（经 `WBNET_CLI` env）；`im` = IM 插件
     * 子进程 fetch 传输（经 `WBNET_IM` env，CrashGuard 角色
     * `im-extension`——缺省关、单独走放量节奏）；`extension` = 扩展/孙进程
     * fetch patch 装配门（经 `WBNET_EXTENSION` env——关 = 扩展
     * 整体不 patch 零 dlopen，与其他端互不影响；开 ∧ 表命中才切 wb-net）。
     * 缺省关：启动快照按云配
     * `WbNetBatches` 冻结（当前配置优先，否则用启动缓存里的上一份；没有
     * 对象不冻结 = 关）。请求跟着云配对象走：当前配置优先，否则用启动缓存
     * 里的上一份。紧急回滚走成员显式 false 或 `WBNET_DAEMON=0`。
     * URL 级灰度放量归第二层路由表（`WbNetRoute` patterns）——本 key 只管
     * 进程维度；不做平铺 boolean 之外的组合（成员即进程，无嵌套）。
     * 优先级链：CrashGuard disable 文件 > env `WBNET_DAEMON` > 本 key。
     */
    WbNetBatches = "WbNetBatches2",
    /**
     * Miora 族（AI 生图 / 生视频）能力开关，**仅打包期生效**，运行时没有任何代码读取。
     * 定制版构建由 `apps/workbuddy-desktop/scripts/apply-brand-patch.js` 读取：显式 false 时
     * 从产物中裁掉 Miora 设计胶囊、前端路由入口与多模态生成 skill 的 Miora 分支，出包即固定，
     * 后端 `/v3/config` 下发也无法重新打开。
     * 各版本默认值：缺省 = 可用；专享版 / 专享版私有化（workbuddy-custom）= false。
     * @default true
     */
    EnableMiora = "EnableMiora",
    /**
     * HTML 预览分享按钮开关
     * 启用后，HTML 文件预览面板的 actionbar 中展示分享按钮
     * @default true
     */
    HtmlPreviewShare = "HtmlPreviewShare",
    /**
     * 外置包 pdf-cli（腾讯 PDF 解析 CLI）的下载开关
     * 启用后，客户端首屏空闲期从 COS 拉取该 CLI；关闭则不下载，技能报未就绪
     * 与 ProductConfiguration.externalPackages.baseUrl 联合生效（基址为空时本开关无效）
     * 放在 productFeatures 而非 externalPackages 内，是为了让远端能按 key 单独下发
     * @default false
     */
    ExternalPackagePdfCli = "ExternalPackagePdfCli",
    /**
     * 外置包 wbdlp（企业 DLP 引擎 WbDlp）的外置开关，打包期与运行期共用同一个判据
     * 打包期：安装包内 `cli/product.json` 为 true 时，Windows / macOS 安装包不内置 DLP 专用文件
     * 运行期：企业账号且远端 `/v3/config` 已就绪（`EnableDlp !== false`，仅显式 `false` 关闭）时才从 COS 下载到 `<configDir>/external-packages/wbdlp/<版本>/`
     * 与 ProductConfiguration.externalPackages.baseUrl 联合生效（基址为空时本开关无效）
     * 只在 product.json 里打开：远端改动不影响已打出的安装包里带不带 DLP
     * @default false
     */
    ExternalPackageWbdlp = "ExternalPackageWbdlp",
    /**
     * 外置包 doc2img（Word 关键帧离线转图 CLI）的下载开关
     * 启用后，客户端首屏空闲期从 COS 拉取该 CLI；关闭则不下载
     * 与 ProductConfiguration.externalPackages.baseUrl 联合生效（基址为空时本开关无效）
     * @default false
     */
    ExternalPackageDoc2Img = "ExternalPackageDoc2Img",
    /**
     * 是否开启沙箱执行功能
     * 启用后，Bash 命令在隔离沙箱环境中执行，越权操作需用户确认
     * @default false
     */
    Sandbox = "Sandbox",
    /**
     * 高级虚拟化沙箱设置入口灰度，仅控制可见性，不改变运行时行为
     * @default false
     */
    AdvancedVirtualizationSandbox = "AdvancedVirtualizationSandbox",
    /**
     * 高级虚拟化沙箱灰度默认打开开关（Windows / macOS 共用，不拆分平台开关）。
     * 仅对未显式设置 `sandbox.fileVirtualization`、非企业托管、沙箱总开关开启、
     * 且满足宿主前置条件（含 macOS `MacOSSandboxInterception`）的用户生效；
     * 用户手动关闭（`settings.sandbox.fileVirtualization === false`）永久压过本开关。
     * 不要写入公版 product.json，专享版显式置 false。
     * @default false
     */
    AdvancedVirtualizationSandboxDefaultOn = "AdvancedVirtualizationSandboxDefaultOn",
    /**
     * macOS 沙箱 Hook（tsbx-macos + libtsbx-macos-agent.dylib 注入后端）远端灰度开关。
     * 启用后，macOS 沙箱命令通过请求级 macosInjection=true 走二进制静态注入后端，
     * 原生 Hook 接管文件操作。Center 支持批量计数或已挂载 VFS 时跳过 Bash safe-bin；
     * 缺省或显式 false 时走原有 brokered shell + 语言 Shim 链路。
     * @default false
     */
    MacOSSandboxInterception = "MacOSSandboxInterception",
    /**
     * Sandbox 2.0 文件版本管理能力（FileProvider、NetworkExtension、SandboxHelper）
     * 控制文件版本管理 UI 入口、native 组件加载、构建签名步骤
     * 独立于 ProductFeature.Sandbox（bash 命令沙箱执行）
     * @default false
     */
    SandboxFileVersionManagement = "SandboxFileVersionManagement",
    /**
     * Skill 生命周期管理工具开关
     * 启用后，模型可通过 skill_manage 工具创建、修改、删除 skill
     * @default false
     */
    SkillManage = "SkillManage",
    /**
     * 腾讯文档知识库子功能开关
     * 在知识库（KnowledgeBase）容器开关启用的前提下，独立控制腾讯文档数据源的显示
     * @default false
     */
    TencentDocsKnowledge = "TencentDocsKnowledge",
    /**
     * 企业账号的 ima 入口改用成员个人 ima 账号（C 端 OAuth）。issue #165374
     *
     * 默认企业版只开放个人版 ima 连接器；资料库页、「添加文件 → ima」、上传到 ima 和
     * ima 深链只给个人版和 IOA（IOA 的企业版 ima 走 OneID）。开启后当前企业的这些入口
     * 全部和个人版一致。非 IOA 企业的账号来源本来就是个人 `ima` / `ima-mcp`，所以开关只
     * 管入口可见性。上传类入口属于外发，额外受 `DisableShareFeature` 约束。
     *
     * 只给非 IOA 企业下发，IOA 不配置本开关。将来企业版 ima（OneID）放开到更多企业时，
     * 本开关为 true 的企业应继续用个人账号：接入方需在账号来源判断里先判本开关。
     *
     * 只由远端 `/v3/config` 按企业下发。**不要写入 Desktop 本地 product.json**：写 true
     * 会让所有企业生效。专享版 product.json 显式写 false。
     * @default false
     */
    ImaPersonalForEnterprise = "ImaPersonalForEnterprise",
    /**
     * 腾讯文档云端沙箱桥接总开关（运行时 kill switch）。
     *
     * 控制云沙箱 Office 预览 iframe 能否获得受限的 `window.mqq`（仅选区变化与快捷键
     * 直发两项）与首帧 AiEdit 标记。关闭时：不再接受新的预览注册、已有云注册被撤销、
     * 云 iframe 退回到「完全没有 mqq」的状态；本地文档与在线腾讯文档的既有权限
     * 完全不受影响。
     *
     * @default false
     */
    TencentDocsCloudSandboxBridge = "TencentDocsCloudSandboxBridge",
    /**
     * 本地 Word 文档「tencent-docx 通道」开关（默认开启，kill-switch）。
     *
     * 缺 key / 其他值均开启，仅显式下发 `false` 时关闭。开启时 daemon 在启动时预装
     * tencent-docx 独立 venv，预装就绪后把本地文档路由提示词切到 tencent-docx 通道，并给
     * agent CLI 注入 `TENCENT_DOCX_BACKEND=mcp` 与 `TENCENT_DOCX_PYTHON`（该 venv 的解释器）；
     * 未就绪时仍走原通道。判定唯一入口是 workbuddy-server `docs/tencent-docx-gate.ts`
     * （env `WORKBUDDY_TENCENT_DOCX=1/0` 本地强制开关，优先于本开关）。不要写入本地
     * product.json，否则会盖过 /v3/config 的下发结果。
     * @default true
     */
    LocalTencentDocx = "LocalTencentDocx",
    /**
     * WorkBuddy 的 ToolSearch / PTC searchTools 走 JEV Decision 精排（#184724）。
     *
     * 仅显式下发 `true` 时开启：daemon 给 agent CLI 注入
     * `CODEBUDDY_TOOL_SEARCH_RERANK_ENABLED=1`。判定入口是 workbuddy-server
     * `agent/tool-search-rerank-gate.ts`，daemon env 显式设置该变量时优先于本开关。
     * @default false
     */
    ToolSearchRerank = "ToolSearchRerank",
    /**
     * 内置 workbuddy-pptx 插件首次 seed 时默认开启。
     * 设置为 false 时跳过默认写入 enabledPlugins（kill-switch）。
     * 注意：desktop 已不再消费该 flag；保留枚举仅为兼容远端仍可能下发的旧 key。
     * @default true
     */
    TencentPptxBuiltinDefaultEnabled = "TencentPptxBuiltinDefaultEnabled",
    /**
     * 是否启用「腾讯乐享」知识库面板
     * 启用后，侧边栏"资料库" group 下显示"腾讯乐享"子项，主内容区可渲染 TencentLexiangPanel
     * @default false
     */
    TencentLexiangKnowledge = "TencentLexiangKnowledge",
    /**
     * 腾讯网盘知识库子功能开关
     * 在知识库（KnowledgeBase）容器开关启用的前提下，独立控制腾讯网盘相关入口的显示：
     * 云端文件 Tab、产物保存到我的网盘/项目资产、对话输入框网盘文件附件入口
     * @default false
     */
    TencentNetDriveKnowledge = "TencentNetDriveKnowledge",
    /**
     * 禁用"帮助与反馈"入口
     * 设置为 true 时，隐藏 Settings 左侧导航的 helpFeedback Tab，
     * 并在 SettingsModal 路由层将 helpFeedback 回退到默认面板
     * @default false
     */
    DisableHelpFeedback = "DisableHelpFeedback",
    /**
     * 隐藏灵感详情页右上角「更多（...）」菜单中的「我要反馈」项（菜单其它项如复制 ID 保留）
     * 仅 true 时隐藏；缺省展示。专享版设为 true。
     * @default false
     */
    DisableInspirationFeedback = "DisableInspirationFeedback",
    /**
     * 意见反馈弹窗「智能诊断」入口。
     * 设置为 true 时，FeedbackModal 底部展示智能诊断主按钮；缺 key / false 时仅保留普通提交。
     * @default false
     */
    FeedbackSmartDiagnosis = "FeedbackSmartDiagnosis",
    /**
     * 禁用"使用文档"入口
     * 设置为 true 时，隐藏帮助菜单（主进程原生菜单 + 渲染端自渲染菜单）中
     * 跳转到外部使用文档（https://www.codebuddy.cn/docs/workbuddy/Overview）的菜单项。
     * 用于专享版等不希望暴露公版品牌帮助文档的发行渠道。
     * @default false
     */
    DisableDocumentation = "DisableDocumentation",
    /**
     * 禁用 Claw 设置中的"元宝派"通道
     * 设置为 true 时，ClawSettingsPanel 不渲染 yuanbao 通道卡片
     * @default false
     */
    DisableYuanbaoChannel = "DisableYuanbaoChannel",
    /**
     * 禁用对话区「元宝搜索引流位」（disable 语义）。issue #88614
     *
     * 设置为 true 时，MainContentCore 不渲染「腾讯元宝提供搜索」标注与
     * 「在腾讯元宝中查看更多」按钮，也不上报 wbyb_ 系列展示/点击埋点。
     *
     * 与 DisableYuanbaoChannel 严格区分（二者业务含义不同，禁止再复用同一开关）：
     *   - DisableYuanbaoChannel：屏蔽「助理设置 / 顶栏连接」里的元宝机器人接入入口（#63784）。
     *   - DisableYuanbaoSearchEntry（本 flag）：只控制对话区搜索引流位；#88614 从上者拆出，
     *     修复「屏蔽机器人入口」误伤「搜索引流流量」的问题。
     *
     * 各版本默认：除海外版（workbuddy-ai）显式下发 true 关闭外，其余版本缺省展示。
     * 国内版本刻意不写死，保留远端 /v3/config 紧急 kill switch 能力。
     * @default false（缺省展示搜索引流位）
     */
    DisableYuanbaoSearchEntry = "DisableYuanbaoSearchEntry",
    /**
     * 内置浏览器网址栏搜索切回老引擎（搜狗）的应急开关（enable 语义，#231612）。
     *
     * 设置为 true 时国内版内置浏览器搜索使用老引擎搜狗（带渠道号），
     * 缺省 / false 均使用元宝新引擎（so.qq.com）。
     * @default false（缺省走元宝新引擎）
     */
    UseBuildinBrowserSougou = "UseBuildinBrowserSougou",
    /**
     * 内置浏览器元宝搜索 verifytoken 加密凭据（#231612）。
     *
     * 对应 `productFeaturesConfig.YuanbaoSearchVerify`，结构为 `{ key: string; iv: string }`：
     * key 为 AES-256-CFB 的 32 字节密钥、iv 为 16 字节初始向量。凭据与渠道参数 bddn 绑定、
     * 只做服务端校验，真实值仅由云端 `/v3/config` 下发，**禁止写进仓库**；
     * 未下发或格式非法时内置浏览器降级为不带 verifytoken 的搜索链接。
     *
     * @see packages/product/src/common/yuanbao-search-verify.ts
     */
    YuanbaoSearchVerify = "YuanbaoSearchVerify",
    /**
     * 禁用多模态内容生成能力（视频生成、3D 模型生成、图片视频特效等）。
     * 设为 true 时，给主 agent 的 system prompt 追加 capability_constraints 提示，
     * 告知模型当前不支持此能力，避免模型反复搜索不存在的 skill / tool。
     *
     * 注：实际的 skill 过滤通过 ProductConfiguration.disabledBuiltinSkills 配置。
     * @default false
     */
    DisableMultimodalGeneration = "DisableMultimodalGeneration",
    /**
     * 「帮助优化模型」开关的版本默认值（PRD #44599 / 需求 #59561）。
     * 设为 true 时：用户未显式配置 `enableModelOptimization` 时，
     *   - 主进程发送 `X-Private-Data: true`（默认关闭模型优化）
     *   - 设置面板的 toggle 初始位置为「关」
     * 注意：本 flag 只控制默认值，不控制 UI 入口是否展示，用户始终可以主动开/关。
     * 取代早期复用 `DisableYuanbaoChannel` 的错误依赖。
     * SaaS 企业版由账号运行时判断叠加：`enterpriseId` 非空，或套餐为
     * `ultimate` / `exclusive` 时默认关闭，不通过本 flag。
     * @default false
     */
    DefaultModelOptimizationOff = "DefaultModelOptimizationOff",
    /**
     * 「体验优化计划」企业策略强制关闭（专享版 / 私有化）。
     * 设为 true 时：无视用户此前在本地 settings 里的显式配置，主进程恒发送 `X-Private-Data: true`、
     * ASR 不归档音频，设置面板隐藏该开关。
     * SaaS 企业版（含旗舰版）由企业版账号运行时判断叠加，不通过本 flag。
     * @default false
     */
    ForceModelOptimizationOff = "ForceModelOptimizationOff",
    /**
     * 启用从操作系统读取 HTTP 代理配置
     * 设置为 true 时，自动探测 macOS scutil / Windows 注册表 / Linux gsettings
     * 中的 HTTP 代理并写入 HTTP_PROXY / NO_PROXY；
     * 默认 false，仅遵循显式的 HTTP_PROXY / http_proxy 环境变量
     * @default false
     */
    SystemProxyDetection = "SystemProxyDetection",
    /**
     * 禁用分享功能
     * 设置为 true 时，隐藏所有分享入口（任务分享、产物分享、HTML 预览分享）
     * @default false
     */
    DisableShareFeature = "DisableShareFeature",
    /**
     * 禁用分享落地页的分享入口
     * 设置为 true 时，隐藏分享落地页（share-preview）的「分享」按钮。
     * 与 DisableShareFeature 解耦：DisableShareFeature 控制任务/产物列表等普通分享入口，
     * DisableTaskShareFeature 单独控制分享落地页自身的分享按钮。
     * @default false
     */
    DisableTaskShareFeature = "DisableTaskShareFeature",
    /**
     * 是否屏蔽首页快捷入口
     * 设置为 true 时，同时隐藏新版首页的 mode-selector（SceneTabs）和
     * quick-actions chip 行（HomeComposer 内）。输入框、HomeHeader、PracticeCases 不受影响。
     * @default false
     */
    DisableHomeQuickEntries = "DisableHomeQuickEntries",
    /**
     * 是否启用企业管理控制台入口
     * 设置为 true 时，对 IOA 企业版用户在会话列表头部显示"企业管理"入口按钮
     * @default false
     */
    EnterpriseConsole = "EnterpriseConsole",
    /**
     * 是否启用「企业智能体」（管理后台下发的企业 Agent）能力。
     *
     * disable-by-explicit-false 语义：缺省视为开启（保持 SaaS / 专享版云托管现状），
     * 仅当发行渠道显式下发 `EnterpriseAgents: false` 时整块关闭——助理菜单不展示
     * 「企业智能体」分组，且不发起 agent-market / enterprise-published 相关接口请求。
     *
     * 消费方：packages/agent-ui/src/hooks/use-enterprise-agents-feature.ts
     * 关闭渠道：专享版私有化（BUILD_TYPE=self-hosted overlay），后端无该能力。
     * @default true
     */
    EnterpriseAgents = "EnterpriseAgents",
    /**
     * 是否启用欢迎页应用连接器区块（claw-welcome-header__apps-container）
     * 设置为 true 时，欢迎页展示 QQ 邮箱 / 腾讯文档 / 腾讯会议 / 腾讯乐享 /
     * ima 笔记 / 企业微信等应用入口
     * @default false
     */
    WelcomeAppsConnectors = "WelcomeAppsConnectors",
    /**
     * 是否启用技能市场分享入口（详情页分享按钮 + 已装列表 ⋯ 菜单分享项）。
     * 缺省 / false 一律隐藏入口，仅 true 放出。
     * 消费方：packages/agent-ui/src/hooks/product-features.ts::useShareSkillFeature
     * @default false
     */
    EnableShareSkill = "EnableShareSkill",
    /**
     * 是否启用「自定义 / SkillHub 技能」的分享入口。
     * 与 EnableShareSkill 取与：两者都为 true 才放出这两类技能的入口；
     * 推荐 / 运营市场（marketplace / builtin-market）不受本开关约束。
     * 消费方：packages/agent-ui/src/hooks/product-features.ts::useShareCustomSkillFeature
     * @default false
     */
    EnableShareCustomSkill = "EnableShareCustomSkill",
    /**
     * 是否启用 Context Summary Agent 压缩策略（旧 key，保留向后兼容）。
     * @deprecated 请使用 ProductFeature.EnablePreMessageCompact
     * @default false
     */
    ContextSummaryAgent = "ContextSummaryAgent",
    /**
     * 是否启用 pre-message 自动压缩策略。
     * 新 key 存在时优先生效；旧 ContextSummaryAgent 仅在该 key 缺失时作为兼容 fallback。
     * WorkBuddy 的 USER_COMMAND (/compact) 在 compact router 中仍走 PreMessageCompactStrategy；
     * CBC 手动 /compact 由 compact agent 入口处理，不依赖该开关。
     * @default false
     */
    EnablePreMessageCompact = "enablePreMessageCompact",
    /** 缓存过期时提前压缩。独立于常规阈值压缩，仅显式 true 启用。CBC 默认开启，WorkBuddy 默认关闭。 */
    EnableCacheExpiryCompact = "enableCacheExpiryCompact",
    /**
     * Allow the main agent to request context compaction through the Compact tool.
     * The request is adjudicated by the runtime after the current tool batch finishes.
     *
     * 缺省关闭，只认显式 `true`。由远端 `/v3/config` 的
     * `productFeatures.enableModelRequestedCompact` 下发开启。
     * 不要写入 `build/patches/cli-saas` 或 `build/patches/workbuddy-desktop` 的 product.json：
     * 随包写死后，远端缺 key 时开关仍按包内值生效；daemon 合并又是本地盖过远端，包内 `false` 会挡住 `/v3/config` 下发的 `true`。
     * @default false
     */
    EnableModelRequestedCompact = "enableModelRequestedCompact",
    /**
     * 是否禁用专家管理功能
     * 设置为 true 时，跳过 WorkBuddy 专家sp/skill的注入
     * @default false
     */
    DisableExpertManagement = "DisableExpertManagement",
    /**
     * 是否启用专家云端同步能力（专家中心与专家选择弹窗的全部云端入口）。
     * 设置为 true 时，展示：
     *   - 「我的专家」工具栏「一键上传到云端」按钮
     *   - 专家卡片云同步徽标（上传 / 下载 / 更新云端）
     *   - 更多菜单中「上传到云端 / 下载到本机 / 删除云端专家」项
     *   - 删除弹窗「同时删除云端记录」勾选
     *   - 专家选择弹窗（picker）中的云同步状态标签
     * 用于不提供云端专家能力的发行版（如海外版 workbuddy-ai），需显式配 false。
     * @default false（未配置默认不启用云端专家能力）
     */
    EnableExpertCloudSync = "EnableExpertCloudSync",
    /**
     * 客户端是否消费企业「专家页」装配布局（Issue #100136）。
     *
     * 开启后客户端专家页的三个区域（顶部推荐槽 / Tab 条 / 分类 chip 栏）
     * 按 admin 装配的布局渲染；关闭时全部回落客户端本地默认布局。
     *
     * 「专享版 / 私有化」的判定依据：该形态下 `enterpriseId` 可能为空或不可靠，
     * 仅靠 `enterpriseId` 判定会把专享版误判成个人版而丢失企业配置
     * （与 skill 侧 `EnableSkillPageLayout` 同款实测结论）。故本 flag 随
     * **专享版包**注入 true，客户端判定为：
     *
     * ```
     * 消费 layout = 本 flag === true
     *            || (enterpriseId 存在 && !isTencentSSO(enterpriseId))   // 旗舰版
     * ```
     *
     * 只在 `build/patches/workbuddy-custom/product.json`（专享版）置 true，
     * **其余产品配置不写** —— 缺失即 false，判定回落到 enterpriseId 分支。
     *
     * ⚠️ 同一变量也决定 admin 侧是否展示「客户端页面装配 / 推荐位 / 分类管理」
     * 三个 Tab，两端共用同一源以避免判定漂移（对齐 skill 侧 §7.1.2 的结论）。
     *
     * @default false（缺省即关闭；仅专享版 product.json 置 true）
     */
    EnableExpertPageLayout = "EnableExpertPageLayout",
    /**
     * 企业专家团（#133983）客户端侧开关——enable 语义，默认关。
     *
     * 与服务端开关（console `expert_team.enabled`）是两个独立开关，分别灰度：
     * 客户端开关只决定是否展示企业专家团相关入口与是否声明 `caps`；服务端开关决定接口是否返回企业专家团。
     * 缺失即 false，现网包（product.json 不写这个 key）行为与改动前完全一致。
     *
     * @default false
     */
    EnableEnterpriseExpertTeam = "EnableEnterpriseExpertTeam",
    /**
     * 禁用对话框中的语音输入（ASR）入口
     * 设置为 true 时，隐藏聊天输入框中的麦克风按钮，
     * 并禁用 Cmd+D / Ctrl+D 语音输入快捷键。
     * 用于专享版（workbuddy-custom）与私有化（selfhosted）等渠道。
     * @default false
     */
    DisableVoiceInput = "DisableVoiceInput",
    /**
     * 禁用 AI 消息的语音输出（TTS / 朗读）入口
     * 设置为 true 时，隐藏消息气泡下方的朗读按钮（喇叭图标），
     * 用户无法触发文本转语音播放。
     * 与 DisableVoiceInput 配套但相互独立：ASR 与 TTS 是两个独立产品能力，
     * 可分别开启/关闭。专享版（workbuddy-custom）与私有化（selfhosted）等渠道
     * 默认全部禁用。
     * @default false
     */
    DisableVoiceOutput = "DisableVoiceOutput",
    /**
     * 语音输入流式识别切换到 hy-asr-3（`/v2/audio/asr`），并携带当前会话最近几轮问答作为识别上下文（#178257）。
     * 远端灰度开关；缺失或 false 时沿用 clientcap v2 流式识别。hy-asr-3 握手失败时同一次识别自动回落 v2。
     * @default false
     */
    EnableHyAsr3VoiceInput = "EnableHyAsr3VoiceInput",
    /**
     * 是否跳过自定义模型的 supportsToolCall 检测
     * 设置为 true 时，即使模型 supportsToolCall===false 也不移除请求体中的 tools/tool_choice 字段，
     * 由网关或模型服务自行处理工具调用兼容性
     * @default false
     */
    SkipToolCallSupportCheck = "SkipToolCallSupportCheck",
    /**
     * 是否启用「企业成员个人自定义模型」策略管控（远端灰度开关）。
     * 启用后，登录的企业账号（account.enterpriseId 非空）会查询
     * GET /v2/enterprises/:enterpriseId/member-custom-model-policy/user-check，
     * 当后端返回 allowed=false 时，由 EnterpriseCustomModelPolicyFilterProvider
     * 把所有由 ~/.codebuddy/models.json 与 <workspace>/.codebuddy/models.json
     * 引入的本地自定义模型（tags 含 'custom' 且 id 带 'custom-local:' 前缀）
     * 从 ctx.current.models 中过滤掉。
     * 关闭时整条链路完全旁路，service 不发请求、provider 不修改 models。
     * @default false
     */
    EnableEnterpriseCustomModelPolicy = "EnableEnterpriseCustomModelPolicy",
    /**
     * 是否启用「企业 Skill 上传策略」管控（远端灰度开关）。
     * 启用后，登录的企业账号（account.enterpriseId 非空）会查询
     * GET /v2/enterprises/:enterpriseId/skill-upload-policy/user-check，
     * 当后端返回 allowed=false 时，由 chat-ui Skills 面板隐藏顶部
     * 「+ 导入 Skill」按钮（不渲染 <Add ... />，DOM 中无残留）；
     * 已安装的 Skill 列表 / 启停 / 删除等其它能力不受影响。
     * 关闭时整条链路完全旁路，service 不发请求、UI 正常显示按钮。
     * @default false
     */
    EnableEnterpriseSkillUploadPolicy = "EnableEnterpriseSkillUploadPolicy",
    /**
     * 是否开启 WebFetch 远程 API 能力
     * 设置为 true 时，WebFetch 工具会通过远程 API 抓取网页内容（race 策略）
     * 设置为 false 时，仅使用本地抓取
     * @default true
     */
    WebFetchRemoteApi = "WebFetchRemoteApi",
    /**
     * 是否启用「企业 License 过期检查」管控（远端灰度开关）。
     * 启用后，登录的企业账号（account.enterpriseId 非空）会每 5 分钟查询一次
     * GET /console/enterprises/:enterpriseId/license，当 200 响应里的
     * licenseStatus 为 'expired' 或 'overdue' 时，desktop main 进程将
     * licenseUsable$ 置为 false → 通过 RPC channel `license:onChange` 推给 renderer
     * → ChatInput 的 send 按钮置灰 + tooltip。账号继续维持登录态，不再 logout。
     * 'normal' / 'probation' 视为可用，其余值（缺失 / 空串 / 未知值）以及任何
     * HTTP / 解析 / 网络异常一律 fail-open。
     *
     * - 仅 workbuddy-desktop 消费（vscode/cli/web 不读）
     * - 仅企业账号生效；个人/匿名账号短路不发请求
     * - 关闭时整条 LicenseOverviewService 链路旁路（不轮询、不发请求，licenseUsable$
     *   维持初值 usable=true，renderer send 按钮始终可点）
     *
     * 参见：docs/superpowers/specs/2026-06-10-license-disable-send-button-design.md
     * @default false
     */
    EnableEnterpriseLicenseCheck = "EnableEnterpriseLicenseCheck",
    /**
     * 是否启用「企业 Claw 渠道管控」（远端灰度开关）。
     * 启用后，登录的企业账号（account.enterpriseId 非空）会每 5 分钟查询一次
     * GET /v2/enterprises/:enterpriseId/claw/control，按 200 响应里的
     * masterEnabled / channels 字段计算「最终判定」并通过 RPC channel
     * `clawControl:onChange` 推给 renderer：总开关关闭隐藏左侧入口/助理设置/顶栏连接，
     * 被关渠道隐藏入口并强制断开已有绑定。字段缺失 / 非企业 / 任何
     * HTTP / 解析 / 网络异常一律 fail-open（masterEnabled=true、channels 为空=不限制）。
     *
     * - 仅 workbuddy-desktop 消费（vscode/cli/web 不读，Web facade stub 恒 fail-open）
     * - 仅企业账号生效；个人/匿名账号短路不发请求
     * - 关闭时整条 ClawControlService 链路旁路（不轮询、不发请求，clawControl$
     *   维持 fail-open 初值 → renderer 所有渠道入口照常展示、不强制断开）
     *
     * 参见 issue #53161。
     * @default false
     */
    EnableClawChannelControl = "EnableClawChannelControl",
    /**
     * 是否启用 AI 代码入库率统计能力
     *
     * 该能力仅面向企业版、私有化部署、专享版（VPC）客户；SaaS 版默认不启用。
     * 最终生效依赖：
     *   1) 部署层：后端 DeploymentEnv 必须是 enterprise / exclusive / i18n-exclusive
     *   2) 产品配置：product.json productFeatures.CodeAdoptionRate = true
     * 只有两层都启用时，端侧才会采集 AI 代码变更、commit diff 并上报入库率事件。
     *
     * 参见：
     *   - 实施方案 https://iwiki.woa.com/p/4020266859
     *   - 任务拆分 https://iwiki.woa.com/p/4020267027 (T1)
     * @default false
     */
    CodeAdoptionRate = "CodeAdoptionRate",
    /**
     * 是否启用用户 Prompt 情绪摩擦分析及指标上报。
     *
     * 只有 productFeatures.ChatPromptFrictionAnalysis 显式配置为 true 时才启用。
     * 关闭时不调用 Recall API，也不上报 chat_prompt_friction_analysis 事件。
     * @default false
     */
    ChatPromptFrictionAnalysis = "ChatPromptFrictionAnalysis",
    /**
     * 是否启用侧边栏「助理」（Claw）入口
     * 设置为 false 时，隐藏侧边栏的助理 tab，同时隐藏「设置 → 功能 → 助理」菜单及其全部配置
     * （远程渠道、上下文管理等）与对应搜索项；不影响「设置 → 设备连接」。
     * @default true
     */
    Claw = "Claw",
    /**
     * 是否启用侧边栏「自动化」入口
     * 设置为 false 时，隐藏侧边栏的自动化 tab
     * @default true
     */
    Automation = "Automation",
    /**
     * 是否隐藏 Web 左侧栏（含「更多」）的「定时任务」入口。
     * 设置为 false 恢复原有入口显隐逻辑，不影响路由或定时任务功能。
     * @default true
     */
    HideWebSidebarAutomationEntry = "HideWebSidebarAutomationEntry",
    /**
     * 是否启用「更多」菜单中的「灵感」（由探索改名而来）入口
     * 设置为 false 时，隐藏更多菜单中的灵感选项
     * @default true
     */
    Discover = "Discover",
    AgentMail = "AgentMail",
    /**
     * 日历 MCP（本地任务入口）总开关。**默认关闭**，且桌面内置市场不再预装
     * builtin-calendar。本地任务不上这个插件。
     *
     * 打开后桌面端 PluginMcpProvider 才投影 builtin-calendar，且仍只对企业账号投影。
     * 频道助理 / 个人助理走 console 的 cloud_agent.calendar_mcp_enabled + origin
     * 白名单，不受此键控制。
     *
     * 键名不用 Calendar：日历 UI 已经通过扩展注册表上架，将来很可能要一个
     * UI 级的 Calendar 开关，两者不是一回事。
     * @default false
     */
    CalendarMcp = "CalendarMcp",
    /**
     * IOA IM 通道白名单资格
     *
     * 由 Unleash 按 DepartmentId 维度下发。为 true 时，IOA 用户/IOA 机器上的
     * 个人账号可在"查看"菜单中看到"允许非腾讯系 IM 通道"开关。
     * 开关默认关闭，用户手动开启后才解除非腾讯系 IM（飞书/钉钉/Slack 等）的限制。
     *
     * @default false
     */
    IOAImWhitelistEligible = "IOAImWhitelistEligible",
    /**
     * iOA 移动端远程连接限制豁免白名单
     *
     * 由 Unleash 按 UserId 定向下发。为 true 时，个人账号在 iOA 进程运行期间
     * 也不拦截「允许移动设备远程连接」，由 daemon 与 UI 两处共同豁免。
     * 缺失 / false 均按未命中处理。
     *
     * @default false
     */
    IOAMobileConnectionExempted = "IOAMobileConnectionExempted",
    /**
     * 首页实践案例功能开关
     * 控制首页是否展示实践案例入口（如 C++ 教程、Python 爬虫等）
     *
     * @default false
     */
    HomePracticeCases = "HomePracticeCases",
    /**
     * 隐藏内置预置 skill（issue #56021）。
     *
     * 设置为 true 时，新建任务输入 "/" 唤起的命令面板会过滤掉随包分发的内置预置
     * skill —— 当前包括：
     *   - ardot 设计助手（`ardot-design-assistant`）
     *   - weixinpay 微信支付（插件 skill `weixinpay-*` / 命令 `*:weixinpay:*`）
     *
     * 用于不提供上述能力的发行版（如专享版 workbuddy-custom）。缺省 / false 时
     * 行为不变，"/" 列表照常展示这些 skill。具体名称黑名单维护在
     * `@genie/agent-ui` 的 `utils/builtin-skill-visibility.ts`。
     * @default false
     */
    HidePresetBuiltinSkills = "HidePresetBuiltinSkills",
    /**
     * 隐藏更新就绪 Toast 上的「更新日志」按钮（issue #50176）。
     *
     * 设置为 true 时，左下角更新就绪 Toast（UpdateToast 的 ready 状态）只渲染
     * 「关闭」+「重启升级」两个按钮，不再展示「更新日志」入口。点击该入口会跳到
     * 通用 changelog 页（含 codebuddy / workbuddy 品牌字样），与专享版品牌冲突。
     *
     * 用于不希望暴露通用品牌名的发行版（如专享版 workbuddy-custom）。缺省 / false
     * 时行为不变，Toast 仍照常展示「更新日志」按钮。
     * @default false
     */
    DisableUpdateChangelog = "DisableUpdateChangelog",
    /**
     * 更新就绪 Toast 的「更新日志」入口是否跳转国际站页面。
     *
     * 设置为 true 时跳转至 workbuddy.ai 的英文 Changelog；缺省 / false 时继续
     * 使用 codebuddy.cn 的国内 Changelog。仅海外 WorkBuddy AI 构建开启。
     * @default false
     */
    InternationalChangelog = "InternationalChangelog",
    /**
     * 是否在语言切换菜单中展示巴西葡萄牙语入口。
     *
     * 语言资源与已保存偏好的兼容逻辑不受影响；缺省 / false 时仅隐藏切换入口。
     * 当前仅海外 WorkBuddy AI 构建开启。
     * @default false
     */
    EnablePortugueseLocale = "EnablePortugueseLocale",
    /**
     * 是否在语言切换菜单中展示繁体中文入口。
     *
     * 语言资源与已保存偏好的兼容逻辑不受影响；缺省 / false 时仅隐藏切换入口。
     * 当前仅海外 WorkBuddy AI 构建开启。
     * @default false
     */
    EnableTraditionalChineseLocale = "EnableTraditionalChineseLocale",
    /**
     * 是否在语言切换菜单中展示印尼语入口。
     *
     * 语言资源与已保存偏好的兼容逻辑不受影响；缺省 / false 时仅隐藏切换入口。
     * 当前仅海外 WorkBuddy AI 构建开启。
     * @default false
     */
    EnableIndonesianLocale = "EnableIndonesianLocale",
    /**
     * 是否在语言切换菜单中展示日语入口。
     *
     * 语言资源与已保存偏好的兼容逻辑不受影响；缺省 / false 时仅隐藏切换入口。
     * 当前仅海外 WorkBuddy AI 构建开启。
     * @default false
     */
    EnableJapaneseLocale = "EnableJapaneseLocale",
    /**
     * 是否在语言切换菜单中展示韩语入口。
     *
     * 语言资源与已保存偏好的兼容逻辑不受影响；缺省 / false 时仅隐藏切换入口。
     * 当前仅海外 WorkBuddy AI 构建开启。
     * @default false
     */
    EnableKoreanLocale = "EnableKoreanLocale",
    /**
     * 是否在语言切换菜单中展示法语入口。
     *
     * 语言资源与已保存偏好的兼容逻辑不受影响；缺省 / false 时仅隐藏切换入口。
     * 当前仅海外 WorkBuddy AI 构建开启。
     * @default false
     */
    EnableFrenchLocale = "EnableFrenchLocale",
    /** 四语切换入口由产品配置分别控制；缺省关闭，已保存偏好仍可恢复。 */
    EnableEuropeanSpanishLocale = "EnableEuropeanSpanishLocale",
    EnableVietnameseLocale = "EnableVietnameseLocale",
    EnableThaiLocale = "EnableThaiLocale",
    EnableArabicLocale = "EnableArabicLocale",
    /**
     * 是否启用项目本地任务功能
     * 启用后，WorkBuddy 支持基于项目维度的本地任务管理
     * @default false
     */
    ProjectLocalTask = "ProjectLocalTask",
    /** 鸿蒙 PC 碰一碰分享 / 接收的远程下线开关。 @default true */
    EnableHarmonyAdaptation = "EnableHarmonyAdaptation",
    /**
     * 知识空间（Space）资料库入口开关（enable 语义，默认关闭）。
     *
     * SaaS WorkBuddy Desktop 在 product.json 显式开启。
     * Web（CloudAgentAdapter）缺 key 时默认开启，部署或远端显式 false 仍关闭。
     * 私有化、VPC 不配置此字段 → 默认关闭 → 整块能力不渲染。
     *
     * 关闭时：
     *   - 侧栏 Space 入口不渲染
     *   - `/space` route 页不加载 SpacePanel iframe
     *   - route keepAlive warmup 入口不会被触发
     * @default false
     */
    Space = "Space",
    /**
     * 是否启用项目列表「置顶」UI（enable 语义，默认关闭）。
     *
     * 启用后，项目首页卡片的 ⋯ 菜单出现「置顶 / 取消置顶」项，置顶项在列表中带角标并恒排最前。
     * 后端 pin/unpin API 与排序（pinned_at 优先）始终生效，本 flag 仅控制前端入口是否展示，
     * 便于灰度放量。缺省 / false → 不渲染任何置顶入口与角标。
     * @default false
     */
    EnableProjectPin = "EnableProjectPin",
    /**
     * 「委派给助理」入口是否对当前用户可见（enable 语义，默认关闭）。#64671
     *
     * 助理本体（530 版本）先在司内 IOA 环境放量，外网还没上线，
     * 所有把 todo 委派给助理的入口都要跟着做发行版门控，避免外网用户
     * 触达到「派给我的助理」→ 后端 403 / 静默无响应这类破损体验。
     *
     * 覆盖入口（同一开关统一控制）：
     *   1. 计划创建 drawer 底部「指派给我的助理」开关
     *   2. 待办详情右上角 header 的委派入口 TodoDelegateHeaderEntry
     *   3. 评论 @候选里的「{我}的助理」项
     *
     * 仅 IOA 发行版 patch（build/patches/workbuddy-desktop/product.ioa.json）
     * 显式配置 `TodoAssistantDelegate: true`；其他发行版缺省 → false → 整块入口不渲染。
     * 未来外网放量时改 product.json 即可，无需回改代码走完整发布。
     *
     * @default false
     */
    TodoAssistantDelegate = "TodoAssistantDelegate",
    /**
     * 「复制本轮统计」能力（enable 语义，默认关闭）。CLI 与界面共用同一个 key。
     *
     * 开启后：
     *   1. CLI / Harness 在每轮结束时把生命周期阶段、工具调用和模型请求的原始记录
     *      随终态通知下发，并写在 `acp-terminal-state` 的 `providerData.turnStats` 上；
     *   2. conversation-engine 会话里 assistant 回复底栏「…」菜单出现「复制本轮统计」。
     *
     * 仅桌面内网版 patch（build/patches/workbuddy-desktop/product.ioa.json）显式配置 `TurnStatsCopy: true`。
     * cli-saas 与其他发行版不写这个 key。正式包缺省即为关闭，不输出、不写历史，菜单项不出现。
     * 本地 `pnpm wb`（`NODE_ENV=development` 或 `WORKBUDDY_NODE_ENV=development`）缺 key 时默认开启；显式 `false` 仍然关闭。
     *
     * @default false
     */
    TurnStatsCopy = "TurnStatsCopy",
    /**
     * 是否禁用「SkillHub」入口（技能市场 discover 区的 SkillHub Tab）
     * 设置为 true 时，浏览态与搜索态均不渲染 SkillHub Tab 入口。
     * SkillHub 下多为中文资产，海外场景（如 workbuddy-ai）暂未适配，需要先屏蔽入口。
     * @default false（默认展示）
     */
    DisableSkillHub = "DisableSkillHub",
    /**
     * 是否启用 Skill 云端同步能力（「我安装的」页全部云端入口）。
     * 设置为 true 时，展示：
     *   - 用户自定义分组「一键上传到云端」按钮
     *   - 单卡「上传到云端 / 更新 / 下载 / 安装本地」云同步按钮
     *   - 批量管理工具栏「上传到云端」按钮
     *   - 卡片「云端可用」标签
     *   - 卸载时「同时删除云端记录」相关弹窗流程
     * 用于不提供云端 Skill 能力的发行版（如海外版 workbuddy-ai），需显式配 false。
     * @default false（未配置默认不启用云端 Skill 能力）
     */
    EnableSkillCloudSync = "EnableSkillCloudSync",
    /**
     * 是否禁用「存储扩容/升级」入口（disable 语义）。#73830 #73721
     *
     * 设置为 true 时：
     *   1. 隐藏资产库容量条的「升级/扩容」按钮；
     *   2. 上传超出剩余容量、或单文件超出免费上限时，不再展示指向升级/购买页的
     *      「前往升级」CTA，改为仅提示容量/大小已达上限。
     *
     * 用于暂不支持存储扩容的发行版（如海外版 workbuddy-ai）。
     * 缺省 / false 时行为不变（展示升级入口，跳国内升级/购买页）。
     * @default false
     */
    DisableStorageUpgradeEntry = "DisableStorageUpgradeEntry",
    /**
     * 即将上线的插件市场页总开关（enable 语义，默认关闭）。#149419
     *
     * 显式 `true`：新插件市场页可用。
     * 缺省 / `false`：新插件市场页不可用。
     *
     * 页面尚未开发。本开关不控制技能页「套件」Tab，也不控制现有 `/plugins` 页。
     *
     * @default false
     */
    PluginMarketplace = "PluginMarketplace",
    /**
     * 是否禁用「技能套件」内置插件市场（workbuddy-builtin）分类 Tab 入口（disable 语义）。#75105
     * 设置为 true 时，skill 界面 plugins 区域不渲染 workbuddy-builtin 市场分类 Tab
     * （连同默认选中态、跨市场搜索聚合一并排除）。
     * workbuddy-builtin 下无对外展示资产，海外场景（如 workbuddy-ai）需要屏蔽该空入口。
     * @default false（默认展示）
     */
    DisableBuiltinPluginMarketplace = "DisableBuiltinPluginMarketplace",
    /**
     * 是否禁用「技能市场精选技能」段（disable 语义）。#98936
     * 设置为 true 时，技能市场 discover 区不渲染精选技能段（标题 + 技能卡片 + 换一换）。
     * 用于无需展示精选技能推荐的私有化/专享版部署。
     * @default false（默认展示）
     */
    DisableFeaturedSkills = "DisableFeaturedSkills",
    /**
     * 是否禁用「专家中心精选场景」段（disable 语义）。#98936
     * 设置为 true 时，专家中心不渲染精选场景段（标题 + 场景卡片）。
     * 用于无需展示精选场景的私有化/专享版部署。
     * @default false（默认展示）
     */
    DisableFeaturedScenarios = "DisableFeaturedScenarios",
    /**
     * 是否禁用「OPC·一人公司」虚拟分类 Tab（disable 语义）。
     * 设置为 true 时，专家中心分类行、专家选择器、招聘专家弹窗均不注入 `00-OPC` 分类，
     * 深链 `categoryId=00-OPC` 按「分类不存在」处理。
     * 用于不提供 OPC 专家的专享版部署。
     * @default false（默认展示）
     */
    DisableOpcCategory = "DisableOpcCategory",
    /**
     * 自定义菜单（`client-menu-webview`）应用内导航的部署声明位。#78305
     *
     * 历史：专享版 / 私有化开启后，client-menu guest 内 http(s) 留在 webview，
     * 避免 SSO 多跳被 `shell.openExternal` 打断。
     *
     * 现行：Buddy schema 动态页也依赖 iframe 内重定向；Desktop 运行时只要
     * partition=`client-menu-webview` 即按 InApp 处理，不再用本开关否决内跳。
     * 本 flag 仍保留在产品配置中，供部署文档 / 远端配置兼容。
     *
     * @default false（配置位语义保留；运行时不再 gate client-menu 内跳）
     */
    EnableClientMenuInAppNavigation = "EnableClientMenuInAppNavigation",
    /**
     * 是否消费企业「技能页」装配布局（Issue #98902）。
     *
     * 「专享版 / 私有化」的判定依据：该形态下 `enterpriseId` 可能为空或不可靠，
     * 仅靠 `enterpriseId` 判定会把专享版误判成个人版而丢失企业配置
     * （client-menu store 有同款实测注释：旗舰版 enterpriseId 亦可能为空）。
     * 故本 flag 随**专享版包**注入 true，客户端判定为：
     *
     * ```
     * 消费 layout = 本 flag === true
     *            || (enterpriseId 存在 && !isTencentSSO(enterpriseId))   // 旗舰版
     * ```
     *
     * 只在 `build/patches/workbuddy-custom/product.json`（专享版）置 true，
     * **其余产品配置不写**——缺失即 false，判定回落到 enterpriseId 分支。
     *
     * ⚠️ 同一变量也决定 admin 侧是否展示「客户端页面装配 / 推荐位 / 分类管理」三个 Tab，
     * 两端共用同一源以避免判定漂移（client.md §7.1.2）。
     *
     * @default false（缺省即关闭；仅专享版 product.json 置 true）
     */
    EnableSkillPageLayout = "EnableSkillPageLayout",
    /**
     * 专享版「专家·技能·连接器」面板只使用企业 console 数据源（#213061）。
     *
     * 开启后，技能分类 / 技能列表 / 专家列表等链路不再在 console 聚合口失败时
     * 回退到 operation-platform 老接口；专享版环境不部署该服务，回退注定打不通，
     * 只会多一次请求、报错日志与首屏延迟。失败按各链路既有口径降级为空态 / 报错 / COS。
     *
     * 与 `EnableSkillPageLayout` 同款：仅 `build/patches/workbuddy-custom/product.json`
     * 置 true，其余产品配置不写，缺失即 false（保持 SaaS 现状）。
     *
     * 远端止血：消费方统一经 `readConsoleOnlyMarketSource(productManager)` 读 daemon
     * `WorkbuddyProductManager` 的已解析配置，其合并 Step 1 以远端 `/v3/config` 为 target
     * 覆盖本地 base（见 `workbuddy-product-manager.ts` publishResolvedConfiguration），
     * 环境配置（product.ioa.json / product.selfhosted.json 等）不写此 key。故远端对专享版
     * 下发 `ConsoleOnlyMarketSource: false` 即可回滚，无需发版；判定严格 `=== true`。
     *
     * @default false
     */
    ConsoleOnlyMarketSource = "ConsoleOnlyMarketSource",
    /**
     * 是否展示完整客户端诊断工具检查项。
     * 关闭时仅展示网络检查；开启时额外展示系统资源、安全软件和环境信息检查。
     * @default false
     */
    EnableDiagnosticsFull = "EnableDiagnosticsFull",
    /**
     * 是否把远端下发的单档 Auto 在客户端本地拆成三档「分身」（快速 / 均衡 / 极致）展示（Issue #82419）。
     *
     * enable 语义：缺省 / false不拆（继续使用远端单档 Auto）；显式 true 才拆成三档。
     *
     * 背景：三档模型此前由远端 /v3/config 下发，而系统提示词模板随客户端本地打包发版，
     * 两者发版节奏不一致，导致存量老版本拿到三档后把档位名直接拼进提示词、且 icon 失配。
     * 改为远端始终只下发单档 `auto`，由消费此开关的客户端在产品配置或输入模型列表收口处就地拆成三档，
     * 使「三档定义 + 提示词模板 + icon 映射」随同一个客户端包发版，根除版本错配。
     *
     * 生效范围完全由配置控制，客户端不做任何版本/ 账号硬编码判定：
     * - 国内主品牌 `build/patches/workbuddy-desktop/product.json` 显式配 `true` → 个人 / 未登录默认开启；
     * - 企业账号由远端 `/v3/config` 按 `enterpriseId` 下发 `false` 覆盖 → 保持单档 Auto；
     * - 海外版 / 专享版 / 私有化等不配此开关 → 缺省 `false` → 不拆分。
     * @default false
     */
    EnableAutoModelTiers = "EnableAutoModelTiers",
    /**
     * 是否开启原生性能采集（perf-metrics，Windows 进程树私有物理内存水位采样）。
     *
     * enable 语义：仅显式 `true` 时启用，缺失 / false 一律关闭。
     * 主进程拉到 product 配置后据此启动/停止原生采样（见 workbuddy-desktop
     * `src/main/integrations/perf-metrics`）。
     * 运行参数（采样间隔分钟数）在 `productFeaturesConfig[PerfMetrics].sampleIntervalMin`，
     * 缺失时回落默认 1 分钟。
     * @default false
     */
    PerfMetrics = "PerfMetrics",
    /**
     * 是否为端云会话产物传输启用 EO 边缘加速。
     * @default false
     */
    EoSyncAcceleration = "EoSyncAcceleration",
    /** 端云请求 trace。只在显式开启时上报 edge_sync.request。 */
    EdgeSyncTraceReport = "EdgeSyncTraceReport",
    /** 端云请求结果和耗时，独立于 Trace 采样，默认关闭。 */
    EdgeSyncRequestMetrics = "EdgeSyncRequestMetrics",
    /**
     * WorkBuddy 核心链路网络容灾产品级硬门控。
     *
     * 该值必须来自随包 product.json。远端配置只能关闭 route/operation，
     * 不能把随包的 false 重新打开。
     * 运行参数在 `productFeaturesConfig.NetworkFailover`：WorkBuddy
     * `trustedOrigins` 含入口 `www.workbuddy.cn` / `copilot.tencent.com` 与备站
     * `wb.tencentbuddy.com`。请求落在哪个入口就从哪个入口切备站再走 IP。
     * 覆盖登录、Config、Chat、分享与资料库上传。HTTP-DNS 默认走腾讯云 HTTPS Token。
     * 随包打开后，只有远端 `/v3/config` 明确下发 `NetworkFailover: false` 或
     * `mode: disabled` 才会关闭；缺 key 或空 overlay 保持开启。远端不能把随包 false 打开。
     * @default false
     */
    NetworkFailover = "NetworkFailover",
    /**
     * 单用户限频（6004）后的付费复制线路配置。
     * 结构化参数在 `productFeaturesConfig[ModelRateLimitCap].lines`：
     * `allowPaidSwitch: true` 为免费额度文案 + 消耗积分按钮，`false` / 缺省为非免费文案且不展示该按钮。
     * 客户端缺省只兜底 hy3→hy3-x、hy4→hy4-x（均为允许切付费）；其他模型由远端配置追加，不要写死模型 id。
     * @see Issue #96599
     */
    ModelRateLimitCap = "ModelRateLimitCap",
    /**
     * 模型 Preview 试用期常驻 Banner 的结构化规则配置。
     * 配置位于 `productFeaturesConfig[ModelTrialBanner].banners`，缺失即关闭。
     */
    ModelTrialBanner = "ModelTrialBanner",
    /**
     * 客户端左上角品牌名称定制（issue #131882）。
     *
     * 仅 SaaS 旗舰中被单独放开的企业由 copilot `/v3/config` 按企业下发 `true`，名称在
     * `productFeaturesConfig[CustomClientBrandEnabled] = { nameZh, nameEn, enterpriseId }`；
     * 未开通时两项都缺失。只影响 WorkBuddy 桌面端侧栏左上角品牌名，版本号不受影响。
     *
     * ⚠️ 完全由服务端按企业判定：随包 product.json / 环境配置**不得**写这个 key。
     * 客户端读合并后的 productFeatures（刷新失败时随远端配置一起保留），本地误写开关时
     * 只要没有远端下发的名称也不会生效。
     *
     * @default false
     */
    CustomClientBrandEnabled = "CustomClientBrandEnabled",
    /**
     * Agent CLI 出站 A2A（Agent2Agent）能力总开关（issue #99451）。
     *
     * 关闭时（默认）：不暴露 A2AAgentSearch/A2ASendMessage/A2AGetTask/A2ACancelTask
     * 工具、拒绝任何在途调用继续执行——双层执行（暴露层 + 执行层），不是仅隐藏工具
     * 描述的软开关。开启还需同时满足 `CODEBUDDY_REMOTE_AGENTS_URL` 环境变量非空
     * （发现源改为 CLI 侧懒加载读取该 URL，不再依赖 initialize control_request 里
     * 的字段），两者 AND 关系，见 `a2a-gate.ts`。
     *
     * 支持异步任务限界轮询（带指数退避/断路器与实时进度中继）与取消；不区分调用方，
     * 任何通过 ACP 或 stream-json 接入 agent-cli 的宿主均可使用，并非 CloudAgent 专属。
     * 不支持远端 Agent 反向调用（仅出站）。
     *
     * @default false（保守 kill-switch，等云端明确下发才打开）
     */
    A2AOutbound = "A2AOutbound",
    /**
     * 是否在系统设置中显示「启动强制自动更新」开关（Issue #99875）。
     *
     * 默认 false —— 大多数用户不需要看到这个开关，功能默认强制开启即可。
     * 特殊场景（企业版 / 灰度测试 / 客户投诉后临时排查）远程下发 true 让用户可关。
     *
     * 与 `StartupForceAutoUpdateDefault` 配对使用：
     * - Show 开关控制 UI 是否呈现给用户；
     * - Default 开关控制"用户未手动设置时"的最终生效值。
     * @default false
     */
    ShowStartupForceAutoUpdateSetting = "ShowStartupForceAutoUpdateSetting",
    /**
     * 「启动强制自动更新」的运营默认值（Issue #99875）。
     *
     * 取值优先级链（自高到低）：
     *   1. settings.json 里用户手动设置的 `startupForceAutoUpdate`
     *   2. 本 productFeature（远程实时下发）
     *   3. settings.json 里缓存的上次远程运营默认值 `startupForceAutoUpdateSystemDefault`
     *   4. product.json base 的 `updates.startupForceAutoUpdate`
     *   5. hardcoded 首次实装兜底 = true
     *
     * 拿到远程新值时会写入 settings.json 缓存供下次冷启动断网使用。
     * @default true — 首次实装且远程未下发时兜底开启
     */
    StartupForceAutoUpdateDefault = "StartupForceAutoUpdateDefault",
    /**
     * 是否上报本地推理产物（生成/修改的 pdf/ppt/excel/html/csv/图片、sandbox 产物）。
     * Issue #84891 场景 2。采集/去重/上传全部落 daemon（workbuddy-server），零侵入 CLI/UI。
     * 放量/灰度/白名单由配置平台下发本 toggle 实现，客户端不做灰度判定。
     * @default false（缺省关闭，opt-in）
     */
    ReportArtifacts = "ReportArtifacts",
    /**
     * 是否上报 UI 对话中 @ 的本地资源文件（@文件 / path 引用 / 截图附件）。
     * Issue #84891 场景 1。云端资源（腾讯文档 / 乐享）不上报。
     * 放量/灰度/白名单由配置平台下发本 toggle 实现，客户端不做灰度判定。
     * @default false（缺省关闭，opt-in）
     */
    ReportAttachments = "ReportAttachments",
    /**
     * Resource 上报（产物 + 附件 + 工具读取）插件化实现的总开关（Issue #180049）。
     * daemon 侧 `ReportArtifacts`/`ReportAttachments` 覆盖原实现，保留不删；
     * 插件新实现读本 toggle，用于与原实现并行灰度、无缝切换。
     * 放量/灰度/白名单由配置平台下发本 toggle 实现，客户端不做灰度判定。
     * @default false（缺省关闭，opt-in）
     */
    ReportResource = "ReportResource",
    /**
     * 是否隐藏「助理」二级侧边栏中的「企业智能体」分组（disable 语义）。
     *
     * 设置为 true 时，即便当前账号是企业用户，助理侧边栏也不渲染企业智能体分组
     * （分组标题 / 骨架 / 空态 / 加载失败态一并隐藏），同时不再拉取企业智能体下发列表。
     * 企业智能体依赖国内管理后台（企业智能体控制台）下发，海外发行版（workbuddy-ai）
     * 无对应管理端，需要屏蔽该入口，只保留国内企业版可见。
     *
     * 缺省 / false 时行为不变（国内企业版照常展示）。
     * @default false（默认展示）
     */
    DisableEnterpriseAgents = "DisableEnterpriseAgents",
    /**
     * 企业智能体入口灰度开关，控制「发现 → 企业智能体」独立菜单与「助理（旧）」侧边栏内的企业智能体列表互斥。
     *
     * 读取 `/v3/config` 下发的 `productFeatures.HideAssistantEnterpriseAgents === true`：
     * - true：展示「发现 → 企业智能体」入口，同时下掉「助理（旧）」侧边栏内的企业智能体列表；
     * - 缺省 / false：隐藏「发现」入口，「助理（旧）」侧边栏维持现状（不影响既有企业智能体会话与深链承载）。
     *
     * 全环境（生产 / staging / test* / custom:*）统一按该灰度条件判定，不按环境写死。
     *
     * **刻意不写进 base `product.json`**：避免本地基线覆盖远端 `/v3/config` 下发值。
     * 消费方：packages/agent-ui/src/hooks/use-hide-assistant-enterprise-agents-feature.ts
     * @default false（默认不展示「发现」入口，助理侧边栏维持现状）
     */
    HideAssistantEnterpriseAgents = "HideAssistantEnterpriseAgents",
    /**
     * 右侧栏本地文件预览体积上限（按品类差异化，单位 MB）。
     *
     * 对应 `productFeaturesConfig.OfficePreviewSizeLimits`，结构为
     * `{ doc?: number; sheet?: number; slide?: number; pdf?: number; md?: number; html?: number }`。
     * key 名保留 `Office*` 以复用既有 daemon 下发链路与宿主注入点，语义已泛化为
     * 「右侧栏预览品类阈值」（cnb#123060 产品表「右侧栏文件大小限制」列）。
     *
     * 只服务右侧栏（产物面板 / 文件树 / 我的文件预览浮层 / HTML 点击改道 / 自动打开）；
     * Office 独立窗是另一套口径，不消费本配置。
     *
     * 客户端通过 `resolvePreviewSizeLimit` 读取并转为字节数；未下发时回落代码默认值
     * （doc/sheet 100MB、slide 500MB、pdf 500MB、html 50MB、md 30MB；txt 50MB、
     * 图片 50MB、音频 200MB、视频 1G 暂不支持下发，直接取代码默认值）。
     * 老客户端只消费自己认识的 key，多余字段被忽略，行为不变。
     *
     * @see packages/context-viewer-components/src/media-preview/utils/preview-size-limit.ts
     */
    OfficePreviewSizeLimits = "OfficePreviewSizeLimits",
    /**
     * TuringShield 设备 Token 采集总开关（Issue #111936）。
     *
     * disable 语义：只有显式 `false` 才关闭，缺失 / `true` 一律开启。与 PerfMetrics
     * 那类 opt-in 开关相反 —— 设备 Token 是线上已在采集的风控信号，若某份 product
     * 配置漏了这个 key 就静默丢信号且无人察觉，所以这里的开关只用来「关」。
     *
     * 关闭后主进程不加载 native binding、不取 Token，请求也不再带
     * `X-Device-Token` / `X-Device-Token-Error`，走的是既有的「未配置」降级路径。
     *
     * **刻意不写进 base `product.json`**：daemon 侧合并顺序是
     * `{ ...remoteProductFeatures, ...product.productFeatures }`（见
     * `packages/workbuddy-server/src/config/core-service.ts` 的 getProductConfiguration），
     * base 覆盖 remote —— base 里写死 `true` 会让远端 `/v3/config` 下发的 `false`
     * 永远不生效，止血开关变成静默空操作。缺省即开，正是靠这里的 `!== false`。
     *
     * 生效路径：打包配置（若某个产品要硬关，才在它自己的 patch 里写 `false`）在
     * 启动早期读，是唯一能在原生库加载前拦住的时机；远端下发值经
     * `PRODUCT_CONFIGURATION_CHANGED` 生效，停掉后续 Token 拉取（已链入进程的
     * 静态库无法卸载）。
     *
     * @default true
     */
    TuringDeviceToken = "TuringDeviceToken",
    /**
     * 统一资产管理总开关（#92015，对齐 feature/unified-asset-mgmt 分支）。
     * 打开即完整执法（拦截 / 执行 / 删除 / 付费），关闭时完全保持既有
     * Expert/Skill/Connector 行为。消费方为 `@genie/unified-asset` 的
     * `isUnifiedAssetEnabled`（CLI 侧 Skill Guard Hooks 与 server 侧门控共用）。
     * @default false
     */
    UnifiedAsset = "UnifiedAsset",
    /**
     * 技能订阅门控（付费技能 pre-call 拦截）。
     * check 链路已 fail-close，门控默认生效（缺省开）是更安全方向。
     * 当前无云端开关设计，仅登记 key 预留口子——后续接灰度开关时经
     * productFeatures 下发（消费方 skill-subscription-gate.isEnabled）。
     * @default true
     */
    SkillSubscriptionGate = "SkillSubscriptionGate",
    /**
     * 是否启用侧栏空间能力改版（#98333 / #76451 / #124094 一整块）。
     *
     * **单一开关，刻意不按需求拆分**：三个需求共用同一套底座（平铺行模型 `FlatRow` +
     * `@dnd-kit` 拖拽 + FLIP 动效），拆成多个开关会让每个消费点都要写
     * 「AND 上游开关」的兼容分支，有效组合达 18 种，维护与测试成本远超分批放量的收益。
     * 整块改造 ⇒ 整块放量 / 整块回滚。
     *
     * 启用后：
     * - 列表渲染改由 `deriveFlatRows()` 产出的一维行数组驱动（折叠分组不再产出子行，
     *   顺带消除 `resetGroupVisibleCount` 的「折叠丢失展开进度」妥协）
     * - 新建 / 编辑空间弹窗支持关联多个本地文件夹、设「主要」、上限 16 个（#98333）
     * - 任务 `···` 菜单第 4 项变为「移动到空间」+ 二级菜单；任务可拖到空间行 / 置顶区（#76451）
     * - 空间可置顶（置顶区任务 + 空间混排，标题改「置顶」）、「空间」分区改手动拖拽序（#124094）
     * - 虚拟滚动（只渲染可视区行，置顶区维持非虚拟化）
     *
     * 关闭 / 缺省：整块回落现状 —— 三层嵌套渲染、单输入框「新建工作空间」弹窗、
     * 「保存到工作空间」单项、标题「置顶任务」、空间不可拖、全量 DOM + `show-more` 护栏。
     *
     * **刻意不写进 base `product.json`**：daemon 合并顺序是
     * `{ ...remoteProductFeatures, ...product.productFeatures }`
     * （`workbuddy-server/src/config/core-service.ts`），base 覆盖 remote ——
     * base 里写死会让远端 `/v3/config` 的 kill switch 永久失效。
     *
     * 方案文档：`docs/workbuddy/tasklist/sidebar-ui-refactor-plan.md`（D16）
     *
     * @default false
     */
    EnableSidebarSpaceRevamp = "EnableSidebarSpaceRevamp",
    /**
     * 是否在侧栏分区标题后展示计数（「置顶 (5)」「任务 (16)」「空间 (20)」）。
     *
     * 独立开关，与 `EnableSidebarSpaceRevamp` 无关，侧栏新旧两条渲染路径均受控。
     * 关闭 / 缺省：分区标题只显示分区名，不显示数字与括号。
     *
     * 后续红点需求另行设计，不复用本开关。
     *
     * **刻意不写进 base `product.json`**：避免远端配置失效。
     *
     * @default false
     */
    ShowSidebarSectionCount = "ShowSidebarSectionCount",
    /**
     * 侧栏「全部任务」展示全量（1026 设计更新，方案 `spaces-design/08b-all-tasks-full-list.md`）。
     *
     * 开启后：「最近」→「全部任务」并包含已加入分组的任务（任务同时出现在全部任务与所属分组下）、
     * 「分组」→「任务分组」、卡片菜单「移动到分组」→「分组」（当前分组打勾 / 不选择分组）、
     * 从全部任务加入分组的提示改为「已添加至分组」。
     *
     * **子开关**：缺 key 默认开启，但仅在 `EnableSidebarSpaceRevamp` 同时开启时生效；
     * 显式配置为 false 可单独回退本次改动，总开关关闭时仍走旧侧栏。
     *
     * **刻意不写进 base `product.json`**：避免覆盖远端的显式 false，保证回滚有效。
     *
     * @default true
     */
    EnableSidebarAllTasksFullList = "EnableSidebarAllTasksFullList",
    /**
     * 统一红点中心（#135361）总开关：Dock 角标 + 侧栏红点体系。
     *
     * 开启 / 缺省：Dock 推送红点树 root 总数；任务行未读点为红色；「最近 / 置顶 / 分组 / 具体空间 /
     * 资料库 / 更多」等父级入口按红点树显示红点；收起分组不再聚合「未读 / 失败 / 待确认」图标。
     * 显式 false（kill switch）：整体回落改造前形态 —— 不推 Dock 角标、任务行未读仍为绿点、
     * 父级入口不显示红点、收起分组恢复聚合状态图标。daemon 计数与对账接口照常运行。
     *
     * **刻意不写进 base `product.json`**：避免覆盖远端显式 false，保证回滚有效。
     *
     * @default true
     */
    EnableUnifiedBadge = "EnableUnifiedBadge",
    /**
     * 是否隐藏 Office 独立窗标题栏「AI 对话」按钮内的官方品牌图标。
     *
     * 该图标是 WorkBuddy 吉祥物轮廓，专享版自定义品牌后属于残留的官方标识。
     * 开启后仅去掉图标，按钮与「AI 对话」文案保留。
     *
     * 只作用于这一个图标，不影响登录页 / 聊天页品牌 logo（那些由
     * `HideCustomBrandingLogos` 控制）。
     *
     * @default false
     */
    HideOfficeChatBrandIcon = "HideOfficeChatBrandIcon",
    /**
     * 单轮对话积分消耗上限提醒（#85604）。随版本默认开启，后台仅用于紧急关闭：
     * 缺 key / 配置未就绪均视为开启，只有显式下发 `false` 才关闭（CLI 不提醒、设置项与卡片入口隐藏）。
     * 想让用户默认不被打扰时下发 `productFeaturesConfig.TurnCreditAlert.<edition>.defaultThreshold: null`，
     * 而非关闭本开关（关闭会连带让用户自定义的阈值失效）。
     *
     * 开启后，单个 turn 内累计积分（主模型 + 子代理 + 生成类工具）超过生效阈值时，
     * 在下一个工具执行前通过 permission 审批暂停，由用户选择继续或中断。
     * 仅对宿主通过 prompt `_meta['codebuddy.ai/turnCreditAlert']` 声明能力的会话生效
     * （当前只有 WorkBuddy 新对话引擎本地会话），其他宿主与旧架构完全不受影响。
     *
     * productFeaturesConfig.TurnCreditAlert 结构见 `TurnCreditAlertCloudConfig`：
     * ```json
     * {
     *   "personal": { "defaultThreshold": 400, "min": 100, "max": 5000 },
     *   "ioa": { "defaultThreshold": 2000, "min": 500, "max": 20000 },
     *   "allowUserOverride": true
     * }
     * ```
     * 缺省字段回落到 `TURN_CREDIT_ALERT_BUILTIN_BOUNDS`；`defaultThreshold` 显式为 `null` / `0`
     * 表示默认不限制（用户未自定义时不提醒，自定义值仍受 min/max 约束）。
     * @default true
     */
    TurnCreditAlert = "TurnCreditAlert",
    /**
     * 显示「布局 Demo」内置插件（侧栏「更多」上方的入口及其登记的视图）。
     *
     * 插件清单以 `when: config.state.features.EnableLayoutDemo` 读取本开关；
     * 关闭或缺省时入口与视图都不投影，插件包仍随国内包分发。
     *
     * @default false
     */
    EnableLayoutDemo = "EnableLayoutDemo",
    /**
     * 视频号链接结构化识别与站内播放。
     * 开启后，输入框粘贴视频号分享链接会识别为「视频号 icon + 标题」胶囊，
     * 点击历史消息中的胶囊在右侧产物栏打开（仅 Desktop webview 可内嵌，其余端外部打开）。
     * 默认开启：远端缺 key 视为开启，仅作紧急关闭用，显式下发 false 时关闭。
     * @default true
     */
    WechatChannelsLink = "WechatChannelsLink",
    /**
     * 远程通道（企微 / 微信助理 / QQ 等）的消息是否改投云端个人助理。
     * 缺省 / true 时，daemon 在 Claw 汇合点为新绑定创建云端个人助理会话；
     * 显式 false 时照旧创建本机 Claw 会话。用户已删除默认助理时同样回落本机。
     * @default true
     */
    ClawCloudPersonalAssistant = "ClawCloudPersonalAssistant",
    /**
     * 统一树组件（`@genie/wb-components` Tree）远端灰度与紧急回滚开关（#157488）。
     *
     * 同时控制详情面板 `FileTree`（懒加载模式）与资料库 / ima 选择器 `KbFileTree`：
     * - 缺省 / `true`：走基于 wb `Tree` 的 Next 渲染路径（始终虚拟化）；
     * - 显式 `false`：回退各自的 Legacy 渲染路径。
     *
     * 与 `TuringDeviceToken` 同理，**不要写进随包 `product.json`**：
     * 缺省即开，远端 `/v3/config` 下发 `UnifiedTreeRenderer: false` 即可热回滚。
     * @default true
     */
    UnifiedTreeRenderer = "UnifiedTreeRenderer",
    /**
     * Fetch WeChat Channels recognized text for the current turn on built-in models.
     * Taken offline by #192106: missing configuration defaults to disabled; only an
     * explicit remote `true` enables it. The daemon reads this key from ProductManager,
     * where `/v3/config` is merged after the bundled product.json, so a bundled `false`
     * can still be re-enabled remotely.
     * @default false
     */
    WechatChannelsContent = "WechatChannelsContent",
    /**
     * 产物进资料库一期（#160913，仅本地任务 + PC 桌面端）。
     *
     * 开启后：
     * - 新建 / 编辑分组弹窗可关联资料库文件夹（与本地文件夹二选一）
     * - 设置「存储」出现「产物默认存储位置」（资料库 / 本地；未设置时 C 端资料库、B 端本地）及引导
     *
     * 上传本身不由 daemon 做：2026-11-18 方案调整后改为模型自己调上传 tool，daemon 只提供
     * 落点与已上传清单（见 `docs/workbuddy/app-architecture/conversation-engine/spaces-design/12-library-folders.md` §7）。
     *
     * 关闭 / 缺省：完全保持现状。已上传的文件不动；已建的资料库关联保留但不生效。
     *
     * **刻意不写进 base `product.json`**：daemon 合并顺序是
     * `{ ...remoteProductFeatures, ...product.productFeatures }`，base 覆盖 remote 会让
     * Unleash 放量失效。专享版在 `workbuddy-custom/product.json` 显式关闭。
     *
     * @default false
     */
    EnableArtifactToLibrary = "EnableArtifactToLibrary",
    /**
     * 产物进资料库（#160913）· 一次性引导通知的投放开关，**独立于** `EnableArtifactToLibrary`。
     *
     * 为什么要单独一个开关，而不是在代码里硬编码版本窗口（如只在 `[5.13.0, 5.15.0)` 弹）：
     * 这是一次性的「变更告知」，必须能停投，否则一年后新注册的用户仍会收到
     * 「新的产物可跨设备查看啦」。硬编码版本要预先猜保留几个版本、且到期必须发版才能摘，
     * 挂 Unleash 则由运营决定停投时机，关掉当场全员不弹，代码下个大版本随手清理。
     *
     * ⚠️ 端侧消费时必须与 `EnableArtifactToLibrary` 取**交集**（见 `useArtifactToLibraryNoticeFeature`）：
     * 两个开关各自放量会出现「收到通知但没有功能」——通知放到 50%、功能才放 10%，
     * 四成用户点「前往设置」会发现根本没有这一项。不靠运营手动对齐两边百分比。
     *
     * 同样**不写进 base `product.json`**，理由同 `EnableArtifactToLibrary`。
     *
     * @default false
     */
    EnableArtifactToLibraryNotice = "EnableArtifactToLibraryNotice",
    /**
     * 海外版 PC 端产物 / 任务分享的社交渠道展示与排序配置（Issue #214698）。
     *
     * 对应 `productFeaturesConfig.OverseasShareChannels`，结构为
     * `{ channels?: string[] }`（同时兼容直接下发 `string[]`）。
     *
     * - 未下发或解析失败时回退代码默认值 `['twitter', 'facebook', 'telegram', 'reddit', 'linkedin', 'slack']`（默认下架 discord）；
     * - 显式下发空数组 `[]` 时隐藏所有海外社媒渠道。
     *
     * @see packages/product/src/common/overseas-share-channels.ts
     */
    OverseasShareChannels = "OverseasShareChannels",
    /**
     * agent-cli 直连腾讯云 MaaS（TokenHub / Token Plan）时是否注入 `x-source-*` 分账请求头（#125729）。
     *
     * 默认关闭（opt-in）：未配置或显式为 `false` 时不注入四个 `x-source-*` 字段；
     * 经产品网关的模型请求仍由服务端按路由结果注入，不受本开关影响。
     * 端侧经 `AbTestService.feature(ProductFeature.MaasSourceHeaders, { enabled: false })` 读取
     * 远端 `/v3/config` 下发值或产品配置。
     *
     * **刻意不写进 `product.json`**：daemon 合并顺序下本地基线会盖过远端 `/v3/config`
     * 下发值，影响后续按需开启与止血；缺省即关闭。
     *
     * @default false
     */
    MaasSourceHeaders = "MaasSourceHeaders",
    /**
     * 会话结束全量日志上报（Issue #209050）总开关。
     *
     * 打开后 daemon 会在每轮对话进入终态后静默 `debounce` 时长，再把整个日志目录
     * 压缩成单个 zip、以固定 COS Key 覆盖上传；另有独立的周期兜底，覆盖未登录
     * （不产生对话）的场景。
     *
     * 只认 `=== true`：缺省关闭。阈值与时间参数全部写死在
     * `workbuddy-server/src/telemetry/log-upload/log-upload-constants.ts`，不开放配置 ——
     * 本开关只用于灰度放量与止血，改阈值走发版。
     *
     * **刻意不写进 base `product.json`**：daemon 合并顺序是
     * `{ ...remoteProductFeatures, ...product.productFeatures }`（见
     * `packages/workbuddy-server/src/config/core-service.ts`），base 覆盖 remote，
     * 写死 `true` 会让远端下发的 `false` 永远不生效，止血开关变静默空操作。
     *
     * @default false
     */
    LogUpload = "LogUpload",
    /**
     * Workforce（数字员工）能力详情入口（Issue #228812）。
     *
     * 读取 `/v3/config` 下发的 `productFeatures.ShowWFCapabilitySettings === true`
     * （来自 Unleash）；默认 `false` 隐藏入口。
     *
     * **刻意不写进任何 base `product.json`**：本地基线会盖过远端下发值，
     * 写死会影响后续按需开启与止血；缺省即关闭。
     *
     * @default false
     */
    ShowWFCapabilitySettings = "ShowWFCapabilitySettings",
    /**
     * 桌面客户端截屏录屏保护（企业控制台「截屏录屏管理」，issue #198535）。
     *
     * 只由远端 `/v3/config` 按成员下发：`true` 表示当前成员在桌面端需要开启保护，主进程对
     * 全部窗口调用 `setContentProtection(true)`；`false` 或缺 key 表示关闭。服务端按端下发多个
     * key，桌面客户端只读本 key。key 名需要与移动端对齐，各处只引用本常量，改名时只改这里。
     * **不要写入 Desktop 本地 product.json**：本地基线优先于远端下发，写死会覆盖控制台配置。
     * @default false
     */
    ScreenCaptureProtectionWorkBuddyDesktop = "ScreenCaptureProtectionWorkBuddyDesktop"
}
/**
 * 功能配置开关
 */
export declare enum FeatureToggle {
    /**
     * 是否支持 https 代理
     */
    SupportHttpsAgentProxy = "SupportHttpsAgentProxy",
    /**
     * 点击文件修改卡片时是否展示diff
     */
    ShowFileDiffOnClick = "ShowFileDiffOnClick",
    /**
     * 是否启用用户消息顶部对齐功能
     * 启用后，发送用户消息时会通过设置 minHeight 将用户消息推到视口顶部
     * @default true
     */
    EnableUserMessageTopAlignment = "EnableUserMessageTopAlignment",
    /**
     * 是否启用排队 Banner 功能
     * 启用后，模型排队时展示排队状态 Banner
     * @default true
     */
    QueueBanner = "QueueBanner"
}
