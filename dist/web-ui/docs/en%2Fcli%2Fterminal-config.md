# Optimize Your Terminal Setup

> CodeBuddy Code works best when your terminal is properly configured. Follow these guidelines to optimize your experience.

## 🎨 Themes and Appearance

CodeBuddy Code cannot control the theme of your terminal. That's handled by your terminal application. You can match CodeBuddy Code's theme to your terminal any time via the `/config` command.

For additional customization of the CodeBuddy Code interface itself, you can configure a [custom status line](statusline.md) to display contextual information like the current model, working directory, or git branch at the bottom of your terminal.

## ⌨️ Line Breaks

You have several options for entering line breaks into CodeBuddy Code:

* **Ctrl+J**: Cross-platform shortcut, press Ctrl+J to insert a newline when entering multi-line input
* **Quick escape**: Type `\` followed by Enter to create a newline
* **Shift+Enter**: Automatically configured via the `/terminal-setup` command (recommended)

### Set up Shift+Enter (Recommended):

Run `/terminal-setup` within CodeBuddy Code to automatically configure Shift+Enter.

Supported terminals:
* **macOS**: iTerm2, Terminal.app
* **IDE**: VSCode, Cursor, Windsurf, Zed, CodeBuddy Code
* **JetBrains**: PyCharm, IntelliJ IDEA, WebStorm, PhpStorm, GoLand, Rider, CLion, RubyMine, AppCode, DataGrip
* **Terminal Emulators**: Ghostty, WezTerm, Kitty, Alacritty, Hyper, Tabby, Warp
* **Windows**: Windows Terminal

### Set up Option+Enter (VS Code, iTerm2 or macOS Terminal.app):

**For Mac Terminal.app:**

1. Open Settings → Profiles → Keyboard
2. Check "Use Option as Meta Key"

**For iTerm2 and VS Code terminal:**

1. Open Settings → Profiles → Keys
2. Under General, set Left/Right Option key to "Esc+"

## 🔔 Notification Setup

Never miss when CodeBuddy Code completes a task or awaits approval with proper notification configuration:

### Terminal Notification Channels and Triggers

Configure notification channels in the interactive `/config` **Notifications** section (user-level `preferredNotifChannel` in `~/.codebuddy/settings.json`; writing to project-level `.codebuddy/settings.json` is not supported):

* **`Auto` (default)**: automatically selects the protocol by terminal type:
  * **iTerm2**: OSC 9
  * **Rex**: OSC 777 + a separate BEL (triggers both a system notification and the terminal bell/activity badge)
  * **Ghostty / WezTerm / Windows Terminal / VS Code / Cursor / Windsurf / SSH sessions**: OSC 777
  * **Kitty**: OSC 99
  * **Other unknown terminals**: BEL (`\a`)
* **Manual selection**: `iTerm2 (OSC 9)`, `iTerm2 w/ Bell`, `Kitty (OSC 99)`, `Ghostty (OSC 777)`, `OSC 777 w/ Bell`, `Terminal Bell (\a)`, `Disabled`.
  * If you connect over SSH and your local terminal is **iTerm2**, manually select `iTerm2 (OSC 9)` or `iTerm2 w/ Bell` on the **remote** side.
  * To trigger the terminal bell/unread badge in addition to system notifications, select `OSC 777 w/ Bell` or `iTerm2 w/ Bell`.

Triggers:
* **Permission approval dialog**: notify immediately.
* **Turn complete (completed / failed)**: off by default (enable on demand) — set **Notify on turn complete** to `true` in `/config` or configure `notifyOnTurnComplete: true` in user-level `~/.codebuddy/settings.json`; also controls Agent View job completion notifications; cancelled/interrupted turns, subagents, compact summaries, and auxiliary sessions do not trigger it.
* **60 seconds idle**: sent when there are no background tasks and no completion/push notification has been sent in the current turn; does not duplicate the turn-complete notification within the same turn.
* **Notification title**: when the session has a valid title (custom title > AI title > first message), built-in system notifications display it as the title (iTerm2 OSC 9 and Kitty OSC 99 prepend it to the body as `Title: Body`), and fall back to the product name when there is no title; a model-initiated `PushNotification` keeps its explicitly provided title.
* **Model-initiated notifications**: sent via the `PushNotification` tool (if the channel is disabled or no TTY is currently available, the tool truthfully returns the skip/failure reason).

Sidebar status sync (OSC 7501) and Rex title prefix:
* In **Rex** and **Ghostty** terminals (controlled by `enableTerminalProgressBar`, enabled by default), report `working`, `blocked` (`permission` / `question`), `done`, `error`, `idle`, and `clear` states for sidebar/tab indicators showing running, awaiting approval, and completed badges.
* In **Rex** terminals (controlled by TTY and `CODEBUDDY_CODE_DISABLE_TERMINAL_TITLE`, not by `enableTerminalProgressBar`), the tab title prefix switches to `🔔` when a turn completes normally or awaits approval/input (falls back to the first user message or a bare `🔔` when there is no AI title; restores automatically when the next turn starts, the turn is cancelled, or the session switches).

SSH / tmux / focus notes:
* In **tmux 3.3+**, enable `set -g allow-passthrough on` in `~/.tmux.conf`, otherwise forwarded OSC sequences are dropped by tmux. When `TERM_PROGRAM=tmux` and `TERM` does not pass through `xterm-rex`/`xterm-ghostty`, `Auto` identifies it as `tmux` and sends a native BEL (`\a`); to pass through OSC 777, manually select `Ghostty (OSC 777)` or `OSC 777 w/ Bell`; combined channels (`OSC 777 w/ Bell` / `iTerm2 w/ Bell` / Rex) wrap only the OSC payload and keep the trailing BEL outside for tmux native bell compatibility.
* Many terminals suppress system notification banners while the window is focused; switch away or shrink the window to observe them. On macOS, enable notification permissions for the terminal app in System Settings → Notifications.

### iTerm 2 System Notifications

For iTerm 2 alerts when tasks complete:

1. Open iTerm 2 Preferences
2. Navigate to Profiles → Terminal
3. Enable "Silence bell" and Filter Alerts → "Send escape sequence-generated alerts"
4. Set your preferred notification delay

Note that these notifications are specific to iTerm 2 and not available in the default macOS Terminal.

### Custom Notification Hooks

For advanced notification handling, you can create [notification hooks](hooks.md#notification) to run your own logic.

## 📝 Handling Large Inputs

When working with extensive code or long instructions:

* **Avoid direct pasting**: CodeBuddy Code may struggle with very long pasted content
* **Use file-based workflows**: Write content to a file and ask CodeBuddy Code to read it
* **Be aware of VS Code limitations**: The VS Code terminal is particularly prone to truncating long pastes

## ⌨️ Vim Mode

CodeBuddy Code supports a subset of Vim keybindings that can be enabled with `/vim` or configured via `/config`.

The supported subset includes:

* Mode switching: `Esc` (to NORMAL), `i`/`I`, `a`/`A`, `o`/`O` (to INSERT)
* Navigation: `h`/`j`/`k`/`l`, `w`/`e`/`b`, `0`/`$`/`^`, `gg`/`G`
* Editing: `x`, `dw`/`de`/`db`/`dd`/`D`, `cw`/`ce`/`cb`/`cc`/`C`, `.` (repeat)
