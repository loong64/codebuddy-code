# 优化终端配置

> CodeBuddy Code 在合适的终端配置下能发挥最佳性能。按照以下指南优化您的使用体验。

## 🎨 主题和外观

CodeBuddy Code 无法控制您终端的主题，这由您的终端应用程序处理。您可以随时通过 `/config` 命令将 CodeBuddy Code 的主题与终端主题匹配。

如需进一步自定义 CodeBuddy Code 界面本身，您可以配置[自定义状态行](statusline.md)在终端底部显示上下文信息，如当前模型、工作目录或 git 分支等。

## ⌨️ 换行输入

在 CodeBuddy Code 中输入换行符有以下几种方式：

* **Ctrl+J**:跨平台快捷键，在多行输入时按 Ctrl+J 即可插入换行
* **快速转义**:输入 `\` 后按 Enter 即可创建换行
* **Shift+Enter**:通过 `/terminal-setup` 命令自动配置（推荐）

### 配置 Shift+Enter（推荐）:

在 CodeBuddy Code 中运行 `/terminal-setup` 命令，自动配置 Shift+Enter 快捷键。

支持的终端：
* **macOS**: iTerm2, Terminal.app
* **IDE**: VSCode, Cursor, Windsurf, Zed, CodeBuddy
* **JetBrains**: PyCharm, IntelliJ IDEA, WebStorm, PhpStorm, GoLand, Rider, CLion, RubyMine, AppCode, DataGrip
* **终端模拟器**: Ghostty, WezTerm, Kitty, Alacritty, Hyper, Tabby, Warp
* **Windows**: Windows Terminal

### 配置 Option+Enter(VS Code、iTerm2 或 macOS Terminal.app):

**对于 Mac Terminal.app:**

1. 打开 设置 → 描述文件 → 键盘
2. 勾选"将 Option 用作 Meta 键"

**对于 iTerm2 和 VS Code 终端：**

1. 打开 Settings → Profiles → Keys
2. 在"General"下，将 Left/Right Option 键设置为"Esc+"

## 🔔 通知设置

通过合适的通知配置，让您在 CodeBuddy 完成任务或等待审批时不会错过：

### 终端通知渠道与触发时机

在交互式 `/config` 的 **Notifications**（用户级 `~/.codebuddy/settings.json` 中的 `preferredNotifChannel`，不支持写入项目级 `.codebuddy/settings.json`）中配置通知渠道：

* **`Auto`（默认）**：按终端类型自动选择协议：
  * **iTerm2**：OSC 9
  * **Rex**：OSC 777 + 独立 BEL（同时触发系统通知与终端铃铛/活动角标）
  * **Ghostty / WezTerm / Windows Terminal / VS Code / Cursor / Windsurf / SSH 会话**：OSC 777
  * **Kitty**：OSC 99
  * **其他未知终端**：BEL（`\a`）
* **手动指定**：`iTerm2 (OSC 9)`、`iTerm2 w/ Bell`、`Kitty (OSC 99)`、`Ghostty (OSC 777)`、`OSC 777 w/ Bell`、`Terminal Bell (\a)`、`Disabled`。
  * 若通过 SSH 连接且本地终端是 **iTerm2**，请在**远端**手动选择 `iTerm2 (OSC 9)` 或 `iTerm2 w/ Bell`。
  * 若希望在系统通知之外同时触发终端铃铛/未读角标，可选择 `OSC 777 w/ Bell` 或 `iTerm2 w/ Bell`。

触发时机：
* **权限审批弹窗**：立即发送通知。
* **回合结束（completed / failed）**：默认关闭（按需开启），可在 `/config` 中将 **Notify on turn complete** 设为 `true` 或在用户级 `~/.codebuddy/settings.json` 中配置 `notifyOnTurnComplete: true`；同时控制 Agent View 作业完成通知；取消/中断、subagent、压缩摘要与辅助会话不触发。
* **空闲 60 秒**：无后台任务且本轮尚未发出完成/推送通知时发送；同一轮次不会与回合结束通知重复弹出。
* **通知标题**：当会话已有有效标题（自定义标题 > AI 标题 > 首条消息）时，内置系统通知会将其作为标题展示（iTerm2 OSC 9 与 Kitty OSC 99 会拼入正文前缀 `标题: 正文`），无标题时回退为产品名；模型主动调用的 `PushNotification` 保留显式传入的标题。
* **模型主动通知**：通过 `PushNotification` 工具发送（若渠道被禁用或当前无可用 TTY，工具会如实返回跳过/失败原因）。

侧边栏状态同步（OSC 7501）与 Rex 标题前缀：
* 在 **Rex** 和 **Ghostty** 终端中（受 `enableTerminalProgressBar` 控制，默认开启），会同步上报 `working`、`blocked`（`permission` / `question`）、`done`、`error`、`idle`、`clear` 状态，供侧边栏/标签页展示运行中、待审批和完成角标。
* 在 **Rex** 终端中（受 TTY 及 `CODEBUDDY_CODE_DISABLE_TERMINAL_TITLE` 控制，不受 `enableTerminalProgressBar` 控制），回合正常完成或等待审批/输入时标签标题前缀切换为 `🔔`（无 AI 标题时回退首条用户消息或裸 `🔔`；下一轮开始、取消或切换会话时自动恢复）。

SSH / tmux / 焦点说明：
* 在 **tmux 3.3+** 中需在 `~/.tmux.conf` 开启 `set -g allow-passthrough on`，否则透传的 OSC 序列会被 tmux 丢弃。当 `TERM_PROGRAM=tmux` 且 `TERM` 未透传 `xterm-rex`/`xterm-ghostty` 时，`Auto` 会识别为 `tmux` 并发送原生 BEL（`\a`），如需透传 OSC 777 请手动选择 `Ghostty (OSC 777)` 或 `OSC 777 w/ Bell`；组合渠道（`OSC 777 w/ Bell` / `iTerm2 w/ Bell` / Rex）仅包裹 OSC 本体，保留尾随 BEL 在外层以兼容 tmux 原生响铃。
* 许多终端在窗口处于前台聚焦时会抑制系统通知横幅，需切走或缩小窗口观察；macOS 请在「系统设置 → 通知」中为对应终端 App 开启通知权限。

### iTerm 2 系统通知

为 iTerm 2 配置任务完成时的提醒：

1. 打开 iTerm 2 偏好设置
2. 导航到 Profiles → Terminal
3. 启用"Silence bell"和 Filter Alerts → “Send escape sequence-generated alerts”
4. 设置您偏好的通知延迟

注意：这些通知功能仅适用于 iTerm 2,在 macOS 默认终端中不可用。

### 自定义通知 Hook

如需高级通知处理，您可以创建[通知 Hook](hooks.md#notification)来运行自己的逻辑。

## 📝 处理大量输入

在处理大量代码或长指令时：

* **避免直接粘贴**:CodeBuddy Code 可能无法很好地处理非常长的粘贴内容
* **使用基于文件的工作流**:将内容写入文件并要求 CodeBuddy 读取它
* **注意 VS Code 的限制**:VS Code 终端特别容易截断长粘贴内容

## ⌨️ Vim 模式

CodeBuddy Code 支持部分 Vim 快捷键，可以通过 `/vim` 命令启用,或通过 `/config` 配置。

支持的功能子集包括：

* 模式切换：`Esc`（切换到 NORMAL 模式）、`i`/`I`、`a`/`A`、`o`/`O`（切换到 INSERT 模式）
* 导航：`h`/`j`/`k`/`l`、`w`/`e`/`b`、`0`/`$`/`^`、`gg`/`G`
* 编辑：`x`、`dw`/`de`/`db`/`dd`/`D`、`cw`/`ce`/`cb`/`cc`/`C`、`.`（重复）
