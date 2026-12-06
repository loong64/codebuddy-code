# 🚀 CodeBuddy Code v2.185.0 Release

## 📦 Version Information

| Component | Version |
|------|------|
| CodeBuddy Code CLI | v2.185.0 |
| Agent SDK JS | v0.3.305 |
| Agent SDK Python | v0.3.304 |

## ✨ New Features

### Temporarily enable plugins per session

Cloud sandboxes can now send the stream-json `set_session_plugins` control request to temporarily enable plugins that are installed but disabled by default for the current turn. The skills, slash commands, and MCP tools provided by those plugins become available and are turned off automatically when the turn ends. This takes effect only in the current process: no config files are modified, the process is not restarted, and plugins enabled by default are unaffected.

### One-click collapse of the right workbench

The Web UI adds a global shortcut to collapse / expand the right workbench, defaulting to `Cmd+Alt+B` (macOS) / `Ctrl+Alt+B` (Windows / Linux). You can also customize it in settings or trigger it from the command palette.

## 🔧 Improvements

- **More readable times in the Web UI**: timestamps in message footers, the session list, and scheduled task records now consistently carry a "Today / Yesterday / date" prefix, so you can tell which day a scheduled task ran even when it fires several times a day.
- **Cleaner TUI footer hints**: hints now put the parenthetical right after the subject, shortcut characters are bold and highlighted and adapt to light or dark terminals, and hints for the permission pill, background tasks, and more look consistent.
- **Configurable proactive compaction timing**: `CODEBUDDY_CONTEXT_STATUS_PCT` now adjusts the starting threshold for proactive compaction, letting the model compact at a more appropriate context level.
- **Smoother macOS deletion policy**: deletions that match no file rule are allowed by default; existing explicit configuration is unaffected.
- **Lower memory use for large images in long sessions**: reduces repeated processing of images and large tool results from earlier turns, lowering memory usage in long, image-heavy conversations.
- **More efficient web page summaries**: WebFetch no longer triggers model thinking when generating web page summaries, so results arrive faster.

## 🐛 Bug Fixes

- **Unwritable local directories are no longer reported as service failures**: when the session history directory cannot be created, the error states the real cause and says "local directory is not writable" instead of only a generic 500 error.
- **Corrupted configuration no longer breaks the session**: when the user-level `settings.json` has a syntax error, read-only features still work and the error includes line and column numbers.
- **No more hang after clicking "Stop"**: after stopping the current turn, the session returns to a state where you can type, and later messages are no longer blocked by the queue.
- **Model switches take effect immediately**: after resuming a historical session and switching models, subsequent requests actually use the new model instead of the old one.
- **Multiple sessions no longer interfere**: while one session waits for an answer, approval requests in other sessions display normally, and teams with the same name no longer cross-talk between sessions.
- **Conversations complete when the disk is full**: when local run records cannot be written, the conversation still finishes, and recording resumes automatically once the directory is writable again without affecting existing files.
- **Web UI experience fixes**: fixed thinking blocks collapsing or appearing twice by mistake, the viewport jumping when output finishes, question cards not being submittable after a refresh, background instances being silently replaced when switching, and a batch of similar issues.
- **Startup and permission details**: fixed occasional extra waits of about 10 seconds during interactive startup, garbled color responses on terminal startup, PowerShell wrongly blocking Python format strings, and child processes not being reaped on exit.

🤖 Generated with [CodeBuddy Code]
