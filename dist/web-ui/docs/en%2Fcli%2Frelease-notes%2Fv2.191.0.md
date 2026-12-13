# 🚀 CodeBuddy Code v2.191.0 Release

## 📦 Version Information

| Component | Version |
|------|------|
| CodeBuddy Code CLI | v2.191.0 |
| Agent SDK JS | v0.3.312 |
| Agent SDK Python | v0.3.311 |

## ✨ New Features

### Model Configuration Can Override Plugins

Model configuration can now enable or disable installed plugins and pass parameters for Harness / served sessions.

- The new configuration takes effect in the next turn after switching models.
- Switching to a model without this configuration restores the user's plugin state without rewriting user settings.

### Idempotent Resubmission with ACP Prompt Keys

Local sessions support resubmitting input through ACP v2 prompt keys.

- After a disconnect or process restart, already-recorded input returns the original message ID.
- The same submission is executed only once, avoiding duplicate execution.

### Rate-Limit Errors Carry Authorization Details

Rate-limit and free-quota-exhausted errors now pass the new display type, reset time, and quota information from the server to clients, so the UI can show authorization guidance directly.

## 🔧 Improvements

- **Subagents Can Inherit the Main Session Model**: Set `"inherit"` in the subagent configuration or the Agent tool parameters to force a subagent to inherit the current model of the main session, taking effect in sync with `/model` switches.
- **Tool Search Reranking**: A new judgment model reranks candidates, covering up to 128 candidates; the rest keep their original order, and failures fall back to the original search results.
- **Better Library Save Order**: New artifacts are saved to the primary associated library first; if that location is not writable, other associated locations are tried in order, and "My Library" is used only when none are writable. Overwriting existing nodes still keeps the original location.
- **Clearer Slow Network Drive Search**: Grep and Glob detect when the search root is on a network drive (WFS / CephFS / NFS / SMB), and timeout hints point this out and suggest narrowing the path. Command scanning on slow-drive workspaces now guarantees that `session/new` returns.
- **Faster File Operations on Windows**: With file virtualization enabled, Read for small text files, Edit / Write, and file writes all wait less; small-file literal Grep and directory-prefix Glob queries are also faster.
- **Faster Glob / Grep Wildcard Filtering**: Compiled wildcards are reused when filtering large result sets.
- **Free Models No Longer Default to Paid Models for Reviews**: When using a free model, auto-mode review and security review no longer call a paid model by default; paid models keep the previous default.
- **TUI Interaction Changes**: A single Esc no longer stops a running task; press it again within 3 seconds. Double Esc while idle still rewinds. Pressing Enter on a partial slash command fills it into the input first.
- **New Files Skip the Trash on Cross-Turn Deletion**: Files and directories confirmed as created in the current session skip the trash when deleted in a later turn, while cross-turn backups and permission checks are preserved.
- **Clearer Error Messages**: When a session cannot start or a turn cannot run, the error now distinguishes "model unavailable" from "agent unavailable" and prompts you to select a model or check the configuration.

## 🐛 Bug Fixes

- **Restoring Historical Sessions**: Fixed expert-team restoration errors, legacy sessions that could not continue due to invalid transcript records, and some restored sessions that stayed in "thinking", hung after file edits, or could not be forked.
- **Binary File Overwrite**: Fixed Write reusing a misdetected encoding when overwriting a binary file; new content is written as UTF-8, while real GBK and UTF-16/32 files keep their original encoding.
- **PowerShell Office Automation**: Fixed chained or static PowerShell calls targeting Office on Windows being incorrectly blocked by the security policy; they now prompt for confirmation.
- **Web UI Interaction Issues**: Fixed blocked global shortcuts inside the input box, group rename support for the ungrouped bucket, missing agent names in instance management, avatar state for background jobs, and lost images when pasting copied rich messages.
- **Web UI Session Connection**: Fixed sessions staying at "connecting" when opening or switching My Clone and Agent sessions.
- **Web UI State Display**: Fixed incorrect ownership warnings when switching agent sessions, and fixed the turn showing "thought / completed" too early while still running.
- **Agent Turn State**: Fixed turns being marked completed early and the session list losing its running state; auto-compaction and retries now keep the running indicator until the turn actually ends.
- **File Rollback Scope**: Fixed rollback restoring paths outside the workspace because backup records were not filtered by workspace and additional directories.
- **Goal Mode Long Sessions**: Fixed compaction and stop-hook concurrency preventing goal-mode sessions from continuing after exceeding the context limit.
- **Long-Running Task Resources**: Fixed event-loop blocking and steadily growing memory during long tasks, and reduced CPU usage during streaming output.
- **Repeated Active Compaction**: Fixed the model repeatedly calling the compaction tool after being blocked by the auto-compaction setting; an independent active-compaction switch is now available.
- **Plugin Installation**: Fixed plugin installations repeatedly failing with an internal error when a stale plugin cache lock remained; retrying after upgrading works without manual cleanup.
- **Telemetry Metrics**: Fixed four conversation metrics in the engineering dashboard always being zero.

