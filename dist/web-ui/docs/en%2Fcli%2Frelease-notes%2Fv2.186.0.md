# 🚀 CodeBuddy Code v2.186.0 Release

## 📦 Version Information

| Component | Version |
|------|------|
| CodeBuddy Code CLI | v2.186.0 |
| Agent SDK JS | v0.3.306 |
| Agent SDK Python | v0.3.305 |

## ✨ New Features

### macOS sandbox file protection

In macOS sessions enabled by gradual rollout, WorkBuddy protects deletion of native programs according to file policy. When file backup is enabled, the content before modification is saved, so files deleted by mistake can be recovered.

### Unified model panel layout with keyboard effort adjustment

The `/model` panel now unifies the headers of the model, rate, and thinking effort columns. Rates are shown as a two-decimal multiplier, the full description moves into the info card below, and the model list is prioritized on narrow screens. After opening the panel, use the left and right arrow keys to adjust the thinking effort of the highlighted model and press Enter to confirm; the pending level for each model is restored after the panel is closed or the app restarts. Contrast on light terminals has also been improved, and models that do not support thinking are clearly marked as non-adjustable.

### Library uploads can overwrite existing files

When uploading to the library, you can now choose to overwrite an existing node and see an "Updated" confirmation on success. When the category does not match, the server-side reason is shown directly, instead of only being able to create a new copy.

### Safer file operations on Windows

Windows advanced virtualization now uses the new sandbox: each session has its own file view, shared by file tools and the Shell, and reads, edits, writes, and deletions are all decided by the session file rules. When native isolation is unavailable, execution for the turn is blocked so the original files are not modified directly. End-of-turn settlement writes changes to disk automatically according to allow rules; for changes that match ask rules, you can enable AI-assisted approval for a one-time batch risk assessment, or confirm them manually one by one; changes whose original file state cannot be confirmed can be discarded.

### Plugin default config files load per the spec

The MCP config file in a plugin's root directory is now read from `mcp.json` first (falling back to `.mcp.json` when absent), and supports `$schema`, the streamable-http type, and plugin directory placeholders in arguments, environment variables, and the working directory. Plugins written to the spec work out of the box.

### Permission checks before document operations

Before the Agent reads or writes local documents through built-in document scripts and SheetAgent, it checks permissions against the task sandbox rules and reuses the task approval dialog; if the user declines or the authorization channel is unavailable, the call stops. Read permission is checked before local files are displayed, and write permission is re-checked before modification and saving, so earlier denials cannot be bypassed.

### Collapsible sidebar groups in the Web UI

Sidebar groups (including "Ungrouped") can be collapsed and expanded with one click; the collapsed state is remembered, and all groups are expanded by default.

### Workbench quick actions menu

A new "Quick Actions" menu in the right-side workbench header groups 7 common actions, and its key hints follow your custom shortcuts in real time.

## 🔧 Improvements

- **Faster first open of cloud sessions**: Cloud sandbox initialization no longer waits for unrelated configuration, saving about 1 second on the first-open handshake; the returned model catalog is the same as before.
- **Batch deletion can "always allow for this session"**: after confirming once, no further prompts appear for the rest of the run, while file protection rules still apply independently.
- **No more colleague report spam**: Agent Home reports only when a delivery completes, a review concludes, work is blocked or fails, your decision is needed, or a batch wraps up; process updates and conclusions from the same batch are merged into a single message.
- **Better readability on light terminals**: true color support is now detected correctly, so the dark theme is no longer degraded to a harsh pale lemon yellow on light-background terminals; key hints in the footer and panels are also easier to read on light backgrounds.
- **Dark theme permission colors aligned**: the amber yellow for auto permission mode now uses the same value as mainstream dark terminals; color-blind themes are unchanged.

## 🐛 Bug Fixes

- **`codebuddy agents` starts normally**: it no longer crashes on an empty session before a session is created; in-progress tool rows (including A2A polling relay rows) are visible again instead of being hidden entirely.
- **Skills with the same name no longer overwrite each other**: user-level skills and skills with the same name in expert plugins can coexist, and the plugin copy no longer disappears after a session mounts or configuration reloads.
- **Compaction is consistent and predictable**: manual, automatic, and plugin-triggered compaction all use the final result; when a Hook blocks it, the original session is kept and the reason is explained; after compaction, the automatic continuation is no longer treated as a user question, so the reply language does not switch unexpectedly; a canceled compaction can be started again.
- **No more hang after stopping**: new messages during the cancellation window are written to history correctly, canceled requests are no longer misreported as gateway errors, and you can keep chatting after the turn ends.
- **Reading position is preserved**: when a colleague message or external message arrives, or history replay finishes, a view you are scrolling up through is no longer forced back to the bottom.
- **Session history stays complete with worktrees**: after moving in and out of a worktree mid-session, history, subagent records, and tool output still belong together, and everything recovers normally after the worktree is deleted.
- **ACP question tool stays available**: after a client reconnect or a session being briefly taken over, question cards (options + custom answer) no longer disappear for the rest of the session.
- **Cleaner terminal output on Windows**: command output no longer leaves stray visible characters from CSI erase sequences.
- **No more 400 errors with custom models**: self-configured services with strict field validation no longer reject requests when replaying history messages and tool results; built-in models and private deployments are unaffected.
- **More reliable subagent retries**: when preparation before resumption takes longer, it is no longer judged as failed prematurely, and retries no longer spin idle and consume model calls.
- **Review and reminder fixes**: a new review round after rework is now saved correctly, and tasks left unclaimed for a long time after rejection now trigger a reminder.
- **Friendlier background agent exit message**: internal errors are no longer shown in English, history is kept, and you get entries to continue the session or restart.
- **Input box no longer jumps**: the input box stays pinned to the bottom of the screen during output and turn changes, and expired hint messages no longer leave empty lines behind.
- **Status bar updates immediately after switching models**: no longer waits for the next message or cost event to refresh.
- **Web UI turn state fixes**: finished turns are no longer shown as running again by a late tool event, and new turns after stopping are unaffected by delayed responses.
- **Auditable downloads in the Web UI**: text, Markdown, and HTML downloads from previews all go through the workspace download endpoint, so they can be approved and audited by the gateway.
- **More reliable default model**: when no model is explicitly selected, only models available to the current enterprise are chosen, so auxiliary tasks are not rejected by the server.
- **Plugin pill icons are kept**: plugin icons still appear during session replay, and icon information is not sent to the model.
- **Server-side compaction display fix**: internal summaries are no longer displayed as regular conversation content.
- **Cleaner environment for user commands**: user commands run in Bash, the sandbox shell, and PowerShell no longer inherit private switches from the agent process; login state, enterprise policies, and turn limits follow the user's terminal behavior.
- **WeChat search results shown by permission**: restricted models no longer receive entire WeChat messages, and permitted models only get a redacted, non-clickable copy.
- **Keep chatting after automatic compaction is blocked**: when compaction cannot continue, the turn ends with a reason and new messages can be sent normally.

🤖 Generated with [CodeBuddy Code]
