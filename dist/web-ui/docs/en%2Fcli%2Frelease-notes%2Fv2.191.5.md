# 🚀 CodeBuddy Code v2.191.5 Release

## 📦 Version Information

| Component | Version |
|------|------|
| CodeBuddy Code CLI | v2.191.5 |
| Agent SDK JS | v0.3.317 |
| Agent SDK Python | v0.3.316 |

## 🔧 Improvements

- **stream-json Hidden Prompts and Capability Announcement**: The `stream-json` input supports `isMeta` hidden prompts, automatically hidden in live confirmations and history replay, rejects slash commands, and returns a capability flag in the initialize response for host version gating
- **Terminal Turn-Complete Notifications and OSC Status Sync**: Support turn-complete notification channels for more terminals (Rex, WezTerm, SSH), send terminal notifications immediately when a main-session turn completes or fails, and integrate the OSC 7501 program status protocol and tab title status indicators; fix misleading success reporting when the system notification channel is unavailable
- **Windows File Virtualization Performance**: With file virtualization enabled, file tools prefer sandbox-center native IPC, reducing file read/write latency and removing concurrent serialization bottlenecks within a session
- **Windows Bulk Delete Approval**: Bulk delete now uses the native sandbox and Center for unified counting and approval, reducing duplicate path queries and allowing re-approval only when deletion facts are complete and the process tree has exited

## 🐛 Bug Fixes

- **Reference Image Editing Aspect Ratio**: Fix reference image editing sometimes generating square images when no aspect ratio is specified
- **Local Spreadsheet Reopening**: Fix local spreadsheets remaining unreadable after being released; concurrent reads of the same workbook share a single reopen operation
- **WeCom Bot Attachments**: Fix occasional interception or dropping of user files, quoted messages, and multi-word @ mentioned attachments; add explicit download failure hints and support rewriting file URLs to intranet proxy addresses via the inbound raw message Hook
- **Session Cold Resume**: When the transcript file is missing but runtime bindings still exist, cold resume recreates an empty session and continues exchanging messages instead of failing; symlinks and deletion tombstones remain safely rejected
- **Hook Working Directory**: Fix command hooks not running in the session workspace, which caused relative-path scripts to not be found
- **Agent Home Tool Authorization**: Fix tool execution in Agent Home being silently blocked by extra rules without an authorization prompt
- **Long-session Checkpoint List**: Fix long blocking and memory spikes from computing full file diff stats when listing checkpoints in very long sessions
- **Built-in Fallback Models**: Fix the built-in fallback model list still containing retired models; resolve to an available model by default when no model is specified
- **ACP Sessions**: Fix stale identity, mode, or connector state duplicating the latest context after `/compact`; fix `/new` or `/clear` hanging when messages are still sent with the old session id, and return the new session id to use
- **Hook Allow/Deny Conflict**: Fix a later allow result overriding a deny when multiple PreToolUse hooks return both allow and deny
- **User-Agent Version**: Fix the product version in model request User-Agent mistakenly using the built-in CLI version in plugin mode
- **Web Search Feature Gate**: Fix web search still being callable in a session after the remote product configuration disables it
- **TUI Rewind After Compaction**: Fix missing rewind history after compaction; you can still rewind to questions and file changes from before compaction
- **Windows PowerShell Timeout**: Fix PowerShell foreground commands timing out and unexpectedly stopping dev services; when background running is allowed, the original process continues and returns a task ID
- **Background Spreadsheet Subagent Editing**: Fix background spreadsheet subagents being unable to continue editing after the main turn ends
