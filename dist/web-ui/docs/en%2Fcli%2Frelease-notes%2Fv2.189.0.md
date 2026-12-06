# 🚀 CodeBuddy Code v2.189.0 Release

## 📦 Version Information

| Component | Version |
|------|------|
| CodeBuddy Code CLI | v2.189.0 |
| Agent SDK JS | v0.3.310 |
| Agent SDK Python | v0.3.309 |

## ✨ New Features

### Session-level cost tracking

`/cost` now shows the cost of the entire session, not just the current turn. The main conversation, sub-agents, and team members each list credits, tokens, and model, plus the total conversation cost. When there are many members, secondary rows collapse automatically while the total stays complete. The `result._meta['codebuddy.ai/sessionCost']` field in `stream-json` output provides the same structured report, and the local gateway offers a read-only query endpoint.

### Configurable context window

You can now adjust the context window through config files, the `CODEBUDDY_CONTEXT_WINDOW` environment variable, the `--context-window` flag, and slash commands such as `/context-window`. Values can be `400k`, `0.5m`, `1m`, `max`, `default`, or any positive integer of at least 32K; the value is capped by the current model's remote limit and stays consistent across model switches, resume, and forks. The interactive UI also provides a settings panel and a status bar hint.

### WeCom remote control supports slash commands

In a WeCom direct chat or group, `@bot /command` now works for built-in control, session and context management, model and config commands, as well as custom commands, Skills, MCP Prompts, and workflows. Inbound access, group policies, sensitive-data redaction, and high-risk command downgrades are covered.

### Other new features

- **Job-level auth token in serve mode**: When creating, resuming, or restarting a job, you can pass `authToken`. The token is only passed through an isolated child process, never modifies the host environment, is not written to disk or echoed, and is never shown in responses; the Web UI provides a session-level personal token entry.
- **CSV form selection for library upload**: `csv_usage` supports online CSV (default) or native tables, and CSV artifacts are stored as online CSV.

## 🔧 Improvements

- **Scheduled cleanup keeps chat history**: Sessions and checkpoints past their retention period are no longer deleted automatically in the background; they are only cleaned by `codebuddy cleanup`. Logs, traces, and other auxiliary data still expire on schedule.
- **Scheduled tasks run independently in the background**: Persistent assigned tasks are scheduled by the main process and run in a detached child process. Restarting the main process no longer interrupts in-flight tasks, and a per-run duration limit with timeout termination is supported.
- **Smoother terminal interaction**: TUI panels now share consistent keyboard navigation (`→` to drill down, `←` / `Esc` to go back), slash-command completion becomes an upward panel when the conversation fills the screen, and typing or moving the cursor no longer flickers.
- **Clearer skill sources**: The skill list distinguishes plugin sources from scan roots, and scripts and references remain available after loading a skill by name.
- **Saveable background task handles**: Background Bash and PowerShell calls in PTC/REPL return a saveable `taskId` and status, so you can stop and verify them after a restart.

## 🐛 Bug Fixes

- **Large output no longer lost on Windows**: Command and REPL output is written to disk correctly and returned with a preview and file path.
- **Dangerous-command confirmation shows the command in code mode**: With the sandbox enabled and a non-Auto permission mode, commands such as `rm -rf` in a script no longer open a confirmation dialog that hides the command.
- **Startup script timeout no longer stalls sessions**: New or resumed sessions can continue the conversation after a startup hook times out.
- **More reliable sub-agent resume and continuation**: A late failure result from an earlier run no longer misclassifies a resumed run; interruption and timeout messages provide a resumable sub-agent session ID; preloading skills for a resumed sub-agent no longer interrupts the main session.
- **Clearer disk-full message**: When a session record cannot be written because the disk is full, the host can show a dedicated cleanup prompt.
- **Team members no longer lost**: Member registration stays complete when several members start at once, and all members are restored when you continue after stopping a task.
- **More stable custom-model conversations**: Fixed request-header duplication that caused API errors or missing replies, and server-side error bodies are now surfaced.
- **Code-mode security review no longer misjudges**: With model behavior review enabled, built-in tools and MCP tools called inside the sandbox no longer fail final review.
- **Large team sessions resume normally**: Resuming a large team session no longer blocks further conversation, and an oversized notification buffer produces a clear failure message.
- **More accurate remote execution status in Web UI**: Execution state, disconnect handling, and reconnect streaming are corrected for the remote gateway, Agent Home, and Agent View.
- **Dangerous-command detection no longer misreads ordinary paths**: Paths such as `/Users/libo/...` and `./lib/...` are no longer treated as deleting a system directory.
- **File rollback restores native Bash changes**: With automatic backup enabled, files changed by native Bash are shown in the rollback dialog and can be restored.
- **Model stream teardown no longer exits the process**: Fixed occasional process exits at the end of a model stream that interrupted long tasks.
- **Scheduled tasks no longer lost**: Tasks configured before a conversation session exists no longer disappear after switching sessions or restarting the background service.
- **More reliable remote host SSH authentication**: Supports `user@host:port` and full `ssh` commands, keeps the address when switching authentication methods, and probes ports and protocols more accurately.
- **Web math formulas no longer freeze**: Abnormal or very long math formula text is rendered safely without long freezes.
- **Ardot upload no longer triggers repeated approvals**: Credentials in official COS signed URLs no longer repeatedly trigger sensitive-data approval timeouts.
- **Cost accounting corrections**: `Usage by model` and member details now come from the same aggregation, with more accurate cache fields, sub-agent attribution, and zero-credit cases.
- **Session-scoped approvals no longer lost**: After the runtime is recycled or reconnected, "always allow for this session" approvals remain effective and do not prompt again.
- **Full-file rewrite protects unread changes**: Before rewriting a whole file after reading only part of it, the complete file must be read, so manual edits in unviewed sections are not overwritten.
- **Historical sensitive-data mapping fixed**: A conversation no longer fails when the plaintext and ciphertext are identical but the protection record IDs differ.
- **Smoother startup on macOS**: Slow or failed device fingerprint collection no longer blocks CLI startup or conversations.
- **Sub-agents no longer deadlock**: Fixed a race between retryable model parsing errors and background notification queue draining.
- **Prewarm logs no longer leak config**: Prewarm logs no longer record inline `--mcp-config` in plaintext, and authentication headers are not written to disk or included in diagnostic log bundles.
