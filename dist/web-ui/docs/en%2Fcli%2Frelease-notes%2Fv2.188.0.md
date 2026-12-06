# 🚀 CodeBuddy Code v2.188.0 Release

## 📦 Version Information

| Component | Version |
|------|------|
| CodeBuddy Code CLI | v2.188.0 |
| Agent SDK JS | v0.3.308 |
| Agent SDK Python | v0.3.307 |

## ✨ New Features

### Switch between context window tiers

When a model offers several context window tiers, the model button now shows the current tier and you can switch from the bottom bar of the model dropdown, each model's settings popover, and the context usage detail card. Your choice is remembered and restored after creating a new conversation, switching models, or restarting the service; models with a single tier stay read-only.

### Switch model and thinking effort mid-run

Changing the model or thinking effort while a session is running no longer waits for the current turn to finish: the new choice shows as pending, the request already in flight keeps its model, and the next model call in the same turn plus the next user message pick up the new setting. Title generation, compaction, sub-agents, and background notifications no longer consume the pending choice.

If the queued model becomes unavailable before the request is sent, the turn finishes on the original model, the next message explicitly reports the problem, and the choice is discarded instead of interrupting the run.

### Scheduled tasks that behave more like background jobs

- A new "run only in the background service" switch keeps a task running when you close the page or restart the current process. If the background service is not running, the task waits and the card offers a button to start it.
- "Run now" now works for tasks assigned to an agent: it enters that agent's task session and leaves an execution record, without shifting the next scheduled run.

### Channel task nudges and reassignment

Automatic nudges for channel tasks no longer repeat forever: the same member is woken at most 3 times with growing intervals, after which the task is marked stalled and the lead decides. Muted members are no longer nudged, and no "nudged" line is posted when nobody was actually woken.

The task board now shows each member's recent record (accepted, sent back, in hand, stalled count), and when the lead releases a stuck task it sees candidate owners and the task goes to the member with the best recent acceptance record and the lightest load.

### Shared Auto Memory across Git worktrees

Auto Memory is now shared between the main working directory, worktrees, and subdirectories of the same repository, so you no longer rebuild it in every copy. Session history and project configuration stay isolated. Memory files you already keep per worktree are left untouched and are not moved or merged.

### Web UI visual refresh

The sidebar and top bar now form one outer frame, the main area is a single rounded canvas, and the dividers between the three columns are gone. Tables in conversations keep only horizontal rules, inline code and user bubbles lose their outlines, and the input no longer shows a blue glow when focused. Sidebar entries use body weight by default and only bold when selected, type sizes collapse to six steps, colors follow the theme's semantic tokens, and there is a single accent color for running / current / enabled states. The release also fixes leftover solid lines around settings headers and code block frames in dark theme, and adds missing English and Chinese copy for tracing, metrics, and colleague Q&A cards.

## 🔧 Improvements

- **Late MCP tools usable in the same turn**: a non-deferred MCP server that connects mid-turn can be called through tool search and deferred execution right away, then goes direct on the next turn, with permissions, revocation, and argument validation intact
- **Background jobs support teams**: in server mode, Agent Teams and background sub-agents no longer degrade to synchronous runs, and teammates can register their identity and send results back
- **More accurate tool failure stats**: failures and user cancellations are no longer recorded as successes, cancellations get their own state and stay out of the failure rate, and PowerShell non-zero exits, timeouts, sandbox denials, and unknown exit codes now produce structured errors
- **Context usage details recoverable**: reopening a finished session shows the full per-category usage breakdown instead of "details unavailable"
- **Hooks can read command output**: Bash and PowerShell PostToolUse hooks can read stdout and stderr again, restoring output-based checks and result replacement
- **More precise sensitive-content allowlist**: entries can match a tool name plus argument conditions, so Lexiang file downloads are exempt and signed download links no longer trigger a confirmation
- **More restrained compaction advice**: for affected models, usage is only reported from 50% and suggestions start at 70% with the cost of delay and information loss spelled out, preferring to compact after intermediate results are saved
- **Lower idle cost in Agent Home**: delivery polling scans only pending records, so a long history no longer keeps CPU and disk busy while idle
- **Better guidance for stopping background commands**: the assistant stops background commands by task ID using tools that are actually available, instead of calling tools that were never loaded

## 🐛 Bug Fixes

- **Stuck on "thinking" after an interrupt**: stopping a session mid-tool now writes a proper cancellation boundary so replay sees the stop reason and a refresh recovers
- **Compaction losing tool results**: compacting a long conversation no longer drops tool results completed in the current step, and tool cards no longer show failures
- **Long-running goals could not keep compacting**: active `/goal` tasks are no longer limited by the emergency compaction cap
- **Messages hidden by mistake**: referencing the compaction continuation prompt or template files no longer hides messages or defers output until the turn ends
- **Tools still ran after content filtering**: filtered tool calls are no longer executed, their placeholders close normally, and you can keep chatting
- **Local sessions could not resend**: regenerating or editing a message works again after file timestamps change, and consecutive resends skip re-reading history
- **Scheduled tasks swallowing output**: after a process restart or switching away from the session, the run and its results are written back to the task session
- **Old Agent Home replies flooding in**: replies older than 24 hours are archived instead of arriving in a batch, and normal replies in a colleague's own conversation are no longer forwarded to its twin
- **Agent Home acceptance and state sync**: tasks awaiting acceptance or rework are pinned with one-click accept or reopen, downstream tasks start automatically after acceptance, and badge counts, cross-channel drafts, and lead-change refreshes are fixed
- **Duplicate Web UI writes**: deletes and creates are no longer replayed when the network drops, avoiding duplicate objects and false failures
- **Web UI stalls**: a server-started turn after stop is no longer swallowed, late results are not mis-closed, queued messages go out after a reconnect, and streaming output is coalesced to the paint cadence
- **Ask unavailable after switching agents**: questions now wait while you are away and appear when you switch back, and deleting an agent is faster
- **Approval resume with a first-turn steer**: resuming after an approval works again and no longer leaves the session permanently running
- **Cross-site login credentials**: refresh follows the account's own site and corrects the target automatically, asking you to sign in only when the credential really expired
- **Plugin persona replacing the template**: instructions declared by template name are resolved first, so safety policies, sandbox rules, and environment details are no longer lost
- **Plugin-qualified skill names**: skills can be called by real plugin name and full skill name, with explicit errors for unknown or ambiguous names
- **Custom model image retry**: text-only custom models that reject images with an error code now retry without the image, so sessions that sent images keep working
- **Thinking models behind a custom proxy**: tool continuations and multi-turn history fill in thinking fields according to model capability
- **Hooks running twice**: in server mode a single native implementation is kept, so hooks, event handlers, and input handlers no longer run twice
- **Fabricated channel messages**: the model is told clearly that a message it invented does not exist and was not delivered
- **Nested deferred tool calls**: a deferred call wrapped in another layer is unwrapped to the real tool before execution, and approvals check the real target
- **Memory growth on long-open task pages**: leaving a task page open for days no longer keeps growing memory until it crashes
- **Windows locked-file writes**: when a file is held by an editor, antivirus, or indexer, writes fall back to a staged replace, so edits are not interrupted; genuine failures still raise the original error
- **Plugin versions in worktrees**: updating a project-level plugin in a worktree no longer leaves the main repository on the old version
- **Duplicated terminal rendering**: long output or external output no longer leaves lines stuck in scrollback and rendered twice
- **Input jumping**: typing stays steady during streaming, tool completion, and multiline draft editing
- **WeCom channel tools**: posts can be searched and answered in PTC mode and in web tasks or background agents again
- **PTC cancellation recovery**: after cancelling an inner tool, resuming the session or reopening the process keeps the cancellation mark and stop reason on the card, and late responses no longer overwrite the cancellation fact
- **Distinguishable MCP error codes**: MCP tool failures are no longer reported as a generic 99999; screenshot, DOM, and workbook parsing failures now carry their own codes and reasons
- **Plain-text hook output**: hooks that return plain text now inject context in scheduled tasks and similar flows, and structured plus plain-text output from the same batch are both kept
- **Corrupt session history**: a session whose history contains unusual records can be used again instead of hanging, read failures return promptly, and background continuation is not interrupted
- **Real failure reasons**: failed runs now reach the client with the real reason instead of being rewritten as a refusal, and a device-fingerprint timeout is no longer misreported as a user cancellation
- **Manually created agents**: an agent created by typing into the sidebar's "+" now joins the directory, so scheduled tasks and WeCom bot routing can select it; unowned conversations are listed and can be converted to a full agent
- **Empty hook attachment rewrite**: when a mod rewrites a hook attachment to an empty string, the model request omits that system-reminder instead of sending the original context
- **Renaming sessions in other directories**: sessions under worktrees and other directories can be renamed again
- **Background twin exit state**: after a background twin exits unexpectedly the header shows "can continue" rather than "failed", and stuck tool calls show as interrupted
- **Esc keeps the new-agent draft**: with content in the input, Esc only closes the menu instead of the whole page; an empty input still exits
- **Resuming on mapped drives and network shares**: when a workspace is opened through a drive letter or a network share path, resuming a conversation no longer writes to a separate history
