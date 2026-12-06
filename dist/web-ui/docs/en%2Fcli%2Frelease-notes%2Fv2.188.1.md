# 🚀 CodeBuddy Code v2.188.1 Release

## 📦 Version Information

| Component | Version |
|------|------|
| CodeBuddy Code CLI | v2.188.1 |
| Agent SDK JS | v0.3.309 |
| Agent SDK Python | v0.3.308 |

## 🔧 Improvements

- **View multiple images with less bandwidth**: Multiple ViewImage calls in the same turn now run concurrently instead of queueing. Images viewed earlier are kept as thumbnails in later requests, and you can reopen the original when you need details; permission rules and image budgets are unchanged.
- **WeCom bot responds only when mentioned**: After you enable "Receive channel content", only channel posts and comments that mention the bot via @ start a new Agent turn; regular channel content no longer wakes it. The initiator can still reply under the original post to answer pending questions and confirmations.
- **stream-json clients can specify a message ID**: The `steer` control request accepts `client_user_message_id`, so the inserted message keeps the same id in history, live confirmations, and resume playback — useful for reconciling messages on the client side. Callers that do not send the field behave as before.
- **Explicit protocol preset for custom models**: Models behind anonymous proxy addresses can now control thinking mode correctly and send back historical thinking.
- **More complete tool catalog descriptions**: Direct MCP tools now show their description and parameter skeleton, and the full documentation can be fetched on demand, so the assistant no longer skips required actions just because a tool name is missing from the top-level list. The display precision of other tools is no longer affected.

## 🐛 Bug Fixes

- **Automatic retry on sub-agent stream timeouts**: When the model service returns "stream idle timeout" after a long silence, the sub-agent now retries the stream automatically instead of failing and forcing the main task to start over. If retries are exhausted, the error includes the Agent ID and suggests continuing with resume, so completed steps are not wasted.
- **Changing rules during background tasks no longer fails the whole turn**: Changing sandbox rules or the permission mode while background tasks (sub-agents, background commands) are running no longer rejects the next turn or makes the same session fail repeatedly. Changes to the account or the global sandbox switch still take effect after background tasks finish.
- **Compaction continuation language and divider**: The continuation instruction after context compaction now follows the current language setting. Automatic compaction now shows the "compacting" divider and updates its state promptly on completion, cancellation, or failure.
- **No more crashes with multiple sub-agents in long-lived connections**: In `--serve` and ACP long-connection modes, the process no longer exits after sub-agents run for a long time when the async context map reaches its limit, and concurrent requests no longer leak context into each other.
- **Duplicate MCP tool names no longer break the conversation**: When MCP server or tool names contain Chinese characters or symbols, a normalized name collision no longer fails the whole turn. Only colliding tools get a short hash suffix in their model-facing name; the registered name, permission rules, hooks, and call routing stay the same.
- **Image generation results no longer blocked on download**: When a generated image is stored on a cloud storage internal endpoint, the security guard no longer mistakes it for a private address and fails the tool.
- **Glob no longer times out on large directories**: Glob now returns as soon as it has collected the requested window of results, so small queries no longer pay for a full directory walk. When results exceed the cap, they are sorted by path and marked as truncated, with paging that neither repeats nor skips entries.
- **Startup works when a Windows optical drive holds the drive letter**: When a physical or virtual optical drive occupies drive B: with no disc inserted, the process no longer exits at startup because reading the optional configuration file failed, and history sessions open normally.
- **Using the filesystem root as the workspace works again**: When the filesystem root is the workspace, creating new sessions and opening history sessions both work.
- **Code-mode Compact toggle takes effect immediately**: Toggling the Compact tool in code mode (REPL sandbox) is now reflected in already-open sandboxes immediately, and existing variables and state are preserved.
- **Built-in assistant config is no longer mixed up**: Regular CLI and service-mode sessions no longer pick up an IDE's leftover built-in assistant configuration; assistants and third-party plugins explicitly chosen by the host still apply.
- **File operation audit can be traced by request**: When a macOS file security allow rule matches, the audit record now includes the request ID so it can be correlated with the session request.
- **Network blocking audit is complete**: Network access blocked while a command exits normally inside the sandbox is now recorded in the security audit.
- **Stop button no longer disappears during foreground execution in Web UI**: When the response stream disconnects early while a foreground command is running, the page no longer treats the turn as finished: the stop button stays available and terminates the original turn and process. The server offers a resumable response stream, and refreshing the page no longer leaves stale state.
