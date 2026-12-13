# 🚀 CodeBuddy Code v2.190.0 Release

## 📦 Version Information

| Component | Version |
|------|------|
| CodeBuddy Code CLI | v2.190.0 |
| Agent SDK JS | v0.3.311 |
| Agent SDK Python | v0.3.310 |

## ✨ New Features

### New codebuddy-acp-server Entry

Provides a forwarding entry for clients that only support ACP v1 + stdio (such as JetBrains Air), connecting directly to the Agent Harness service.

- The published package bundles a Node-run Harness, so no separate installation is needed; the shared runtime ships in `harness/dist-server`.
- For `~/.jetbrains/acp.json`, point `command` to it and leave `args` empty; the default ACP version is `v1`, and `--acp-version <version>` can override it.
- When the Harness cannot be found, an actionable fix is provided; packaging bundles `harness/` by default, and `CBC_EMBED_HARNESS=0` skips it.
- Existing behavior of `codebuddy` / `cbc` is unchanged.

## 🔧 Improvements

- **Model Attribution in Real-Time Frames**: Live session update frames now carry the model ID and name, so message-level model display and feedback reporting no longer wait for history replay; subagent frames use their own model instead of falling back to the parent session model.
- **Member History Restored After Restart**: After a restart, member names, roles, and owning tool calls can be recovered from existing transcripts, and full forks skip team members that do not need copying.
- **Signed Standalone Windows Binaries**: Standalone executables now carry Authenticode signatures, reducing the risk of security software flagging them as malicious based on cloud heuristics and blocking startup.
- **Shorter Parallel File Read Waits**: In a normal local session, the next model request can be sent once all tool results finish approval and redaction, while session history is saved in order.
- **More Stable Windows Startup**: The risk of unsigned executables being blocked is reduced, making startup smoother.

## 🐛 Bug Fixes

- **False Failure on External Signal Termination**: Background tasks terminated by an external signal are no longer treated as command failures; the source, signal, and exit code are reported, and exit code 143 no longer shows as "failed" on the background task card.
- **Deserialized Session Rollback Preview**: Fixed an empty working directory when loading cross-project sessions, which caused native command changes to falsely report no artifact versions in the rollback preview and restored zero files.
- **Content Moderation Error Attribution**: Upstream HTTP 422 moderation rejections now map to a dedicated error code with clear wording instead of a generic "request failed" message.
- **Binary File Accidental Overwrite**: Fixed binary files being overwritten by whole-file rewrites after a failed read; whole-file rewrites now require reading the file first.
- **TUI Terminal History Navigation**: Fixed the completion panel hijacking arrow keys when recalling slash commands, and the completion menu now reappears only after you edit the recalled text.
- **Background Command and Ask Mode Conflict**: Fixed messages being rejected with a generic service error when sent in Ask mode while a background command is still running; background tasks are no longer stopped unexpectedly.
- **Subagent Model Selection in Custom Models**: Fixed subagents, Skills, and Commands being blocked or failing when explicitly selecting an available platform model in a local custom-model session, and added an environment variable to enable strict isolation when needed.
- **In-Process Session Screenshot Tool Order**: Fixed the screenshot preview tool appearing after Skill and ToolSearch in the model tool list.
- **File Read Approval Timing**: Fixed model requests being sent before sensitive-information approval; when encrypted access is selected, the model receives only tool results with sensitive fields replaced.

