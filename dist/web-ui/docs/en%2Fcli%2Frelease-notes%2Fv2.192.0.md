# 🚀 CodeBuddy Code v2.192.0 Release

## 📦 Version Information

| Component | Version |
|------|------|
| CodeBuddy Code CLI | v2.192.0 |
| Agent SDK JS | v0.3.322 |
| Agent SDK Python | v0.3.321 |

## ✨ New Features

### Discover `.agents/skills` Directories by Default

The CLI now discovers skills by default from `.agents/skills` in the current trusted workspace and `~/.agents/skills` in your home directory, so you can reuse skill directories from other tools without copying files:

- Follows the same symlink and directory trust rules as `.codebuddy/skills`; project-level directories still require workspace trust
- When names collide, priority follows: project `.codebuddy/skills` → project `.agents/skills` → personal `~/.codebuddy/skills` → personal `~/.agents/skills`
- Embedded hosts can control scanning and watching of shared skills via the `skills.dotAgentsEnabled` option or the `harness.setDotAgentsSkillsEnabled(enabled)` runtime method

## 🔧 Improvements

- **Sandbox File Virtualization and Automatic Temp File Cleanup**: On macOS with native sandbox injection enabled, session file virtualization can be turned on so Shell deletions inside the sandbox wait for settlement confirmation; if the sandbox or proxy is unavailable before a command starts, commands allowed to fall back run locally under the original approval rules. Both Windows and macOS can enable AI automatic temp file cleanup in the advanced virtualization sandbox, which identifies and cleans one-off temp files and caches after task completion while protecting deliverables, dependency files, and user-requested files
- **Configurable Sub-Agent Budget for Session Fork**: Added `CBC_FORK_MAX_SUBAGENT_NODES` (default 64) and `CBC_FORK_MAX_SUBAGENT_EDGES` (default 512) environment variables to adjust fork limits; setting `CBC_FORK_SUBAGENT_OVERFLOW=root-only` forks only the main conversation when limits are exceeded (keeping the main conversation and tool results without copying sub-agent sessions), with default behavior unchanged
- **WeCom Channel Search and Remote Control Experience**: WeCom channel batch search now enforces request budgets and concurrency limits to avoid excessive resource usage during broad searches; the Remote Control page pauses status polling when its tab is hidden and refreshes immediately when returning to the foreground

## 🐛 Bug Fixes

- **Web UI Connection and Reading Experience**: Fixed real-time bus connection issues under reverse proxies and custom subpaths, conflicting disconnections and futile retries when falling back to SSE, multi-tab concurrent access kicking each other out and stale credentials failing to recover automatically, and an issue where scrolling up to read older messages in an avatar conversation jumped back to the bottom
- **Auto-Recovery from Stalls During Tool Argument Streaming**: Fixed an issue where a stall after transitional text and during the tool-call argument phase aborted the task with a "network connection error"; such stalls now keep the output text and reasoning draft, discard unfinished tool calls, reclaim unexecuted tool placeholder cards, and block late argument chunks before retrying automatically
- **`/compact` Error on Empty Sessions**: Fixed an error when running `/compact` in an empty session or after clearing context; it now skips directly when there is nothing to compress
- **Sub-Agent Detail Page Stuck Loading**: Fixed an issue where team sub-agents were executing but their detail page stayed in the loading state without showing progress, by using a consistent identity for the lifecycle and progress frames of the same execution
- **Multi-Agent Collaboration Conflicts**: Fixed task claim conflicts and concurrent file overwrites among sub-agents: prevents claiming tasks already in progress or owned, isolates read-file tracking per session, and warns non-blockingly when another agent rewrites a file recently written by an active sub-agent
- **Tool Directory Line Breaks**: Fixed delayed-loading tool catalogs splitting a single tool into multiple lines when its description contains newlines
- **Session Stuck Thinking After Stream End**: Fixed an issue where the session stayed in the thinking state for a long time after the model finish signal arrived without a trailing usage frame while the upstream kept sending heartbeats; a separate 10-second timeout now wraps up the stream as a normal completion and keeps the full reply
