# 🚀 CodeBuddy Code v2.187.0 Release

## 📦 Version Information

| Component | Version |
|------|------|
| CodeBuddy Code CLI | v2.187.0 |
| Agent SDK JS | v0.3.307 |
| Agent SDK Python | v0.3.306 |

## ✨ New Features

### Create a conversation branch from a local session

Local tasks can now create a new conversation branch that keeps the history before the selected turn and shares the same workspace with the source session, so you can explore another direction without disturbing the original conversation.

### Images and files in Agent Home direct messages

Colleagues can now attach images or files to messages (up to 4 attachments per message, 20MB each), and the recipient can read the copies directly. Duplicate-detection for outgoing messages now distinguishes different images with identical text, and short messages with attachments are no longer mistaken for delivery acknowledgements.

### Always-on agents

Turning on "Always on" in the right-click settings of an Agent Home agent or clone keeps its idle worker from being reclaimed after 10 minutes, so channel and clone tasks can wake it at any time without paying the cold-start cost. The default recycling policy is unchanged.

### Full WeCom channel support

The WeCom channel now supports viewing channel details and members, fetching posts and replies by ID, two-step search, expanding chat history, publishing posts and replies, adding emoji reactions, downloading and uploading attachments, and querying or setting group chat sync. The per-read limit rises from 800 to 4000 characters, and "Receive channel content" now has an explicit on/off state.

### Background jobs can talk over WeCom

Web UI agents, Agent Home colleagues and scheduled jobs can now exchange WeCom messages with users. The agent details page in Web UI shows which WeCom conversations it is handling and lets you take them back with one click; the bot card can designate a default agent for incoming replies, and any conversation not claimed by another agent goes to it. If any step fails, the message falls back to the main session, so nothing is lost.

### Brand environment variable prefix for custom editions

Custom editions can declare a brand prefix in customization.json. Once configured, brand variables are equivalent to the official ones, normalized at startup and inherited by subprocesses and terminal tools; the brand name wins on conflict.

## 🔧 Improvements

- **Stale MCP catalogs no longer block work**: when the tool catalog cache expires, the last tool list is reused while a refresh runs in the background; unresponsive device-side MCP servers now time out in 10 seconds instead of 60, with retry intervals backing off progressively
- **Faster history loading**: sessions with multiple sub-agent records are read concurrently, and files are located directly from the parent session directory
- **Simpler direct image viewing**: ViewImage no longer requires a query when you just want to look at an image, and re-viewing the same image states clearly that it is re-read every time
- **Linux compatibility**: on architectures without a sandbox binary yet, ordinary commands run natively instead of failing outright
- **Files and terminal from the channel page**: files referenced by the task board open directly and resolve relative paths from the channel directory
- **Unified image slots for custom editions**: logo, favicon and PWA icons are declared in branding.assets in customization.json, and packaging commands no longer accept the corresponding flags
- **Clearer library upload default**: the default location is now described as "My Files (default personal space)"
- **More complete quota messages**: English quota messages show used quota, the limit and the reset period

## 🐛 Bug Fixes

- **Multiple Hooks no longer overwrite each other**: when several Hooks match one event, all additionalContext values are accumulated in order
- **Guidance placement in forked sessions**: custom context received by a child session stays with its prompt in the original position instead of being attached to old parent messages
- **Attachments travel with dispatched tasks**: tasks dispatched from a channel message inherit the source attachments, and image-only messages are no longer treated as empty
- **PTC transparent proxy tools**: fixed search_plugins and similar tools being wrongly blocked due to lost identity information
- **Team tasks stop in time**: when the main session hits an unrecoverable failure such as rate limits, exhausted credits or an expired login, team members are stopped before returning the result
- **Tracing no longer bleeds across turns**: a new turn no longer reuses the previous request ID, keeping tracing and audits separate
- **Windows document encryption/DLP**: session recovery no longer misjudges history files as rewritten; regular, very long and forked sessions all restore correctly
- **More reliable compaction in long sessions**: automatic compaction no longer conflicts with an unfinished response stream, follow-up turns no longer wait forever, and the compaction divider is no longer wrongly marked as cancelled
- **Very large session history**: fixed sessions becoming unable to continue sending when history is too large, while keeping request identity validation
- **Custom model request format**: models whose IDs match built-in models no longer inherit the wrong format, and same-named Gemini models no longer carry Google-specific fields
- **Encrypted requests for confidential models in the local Harness**: confidential model requests tagged for enterprise encryption now establish a secure channel first and fail locally when the component is missing instead of sending plaintext
- **Editing and resending on Windows**: editing and resending history messages no longer fails, and an interrupted write still recovers the last accepted conversation
- **Agent Home status display**: the list shows real activity time, and a thinking conversation shows its running state
- **Ask custom input paste**: fixed overlapping text and misplaced cursor after typing and then pasting multiple lines
- **Large responses no longer starve subtasks**: streaming reads now yield the event loop, so subtasks are not ended early by false timeouts
- **Sandbox Bash timeouts**: timed-out commands can be moved to the background, and stopping can be retried after a failed attempt
- **Scheduled task ownership**: execution records assigned to a colleague no longer hang under the main conversation, and task replies are written to session history correctly
- **Tab queue ordering**: queued messages wait until the previous turn's output is fully written, and are no longer auto-sent after cancellation
- **Web Mods catalog flicker**: fixed the empty catalog flickering during background refresh
- **No more leaks from WeCom replies**: replies routed to a background job no longer enter the main session event queue, and multi-bot sessions are isolated by bot identity
