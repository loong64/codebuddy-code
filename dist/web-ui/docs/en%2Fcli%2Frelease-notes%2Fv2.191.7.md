# 🚀 CodeBuddy Code v2.191.7 Release

## 📦 Version Information

| Component | Version |
|------|------|
| CodeBuddy Code CLI | v2.191.7 |
| Agent SDK JS | v0.3.319 |
| Agent SDK Python | v0.3.318 |

## 🔧 Improvements

- **Retrieve Image/Video Generation by Task**: ImageGen / VideoGen now accept an optional `task_id` to query only that task and download the artifacts to disk without generating or incurring charges; failed generations or unavailable models no longer trigger model retries and clearly instruct the user to be informed
- **Sandbox Empty Trash Confirmation**: With the sandbox enabled on desktop, commands that empty the system trash require user confirmation by default and can be remembered for the current session; Auto mode keeps automatic approval and Full Access mode skips the confirmation
- **Rust CLI Hybrid Code Mode Tool Signatures**: The `exec` description now shows call signatures of available tools directly to reduce extra lookups, while deferred tools still resolve on demand
- **Terminal /model Panel Memory**: Context window tier selection is now persisted per model immediately, remaining in effect after reopening the panel or restarting

## 🐛 Bug Fixes

- **stream-json Quota Continue Marker**: Fix the missing `quota_exceed_continue` marker so callers receive it in stage usage, final state and cold replay
- **Standalone CLI Runtime Security Policy**: Fix requests being blocked with 401 from the runtime security policy when using `CODEBUDDY_API_KEY`; the policy now only consumes enterprise-managed config injected by the host
- **Local Custom Model Title Generation**: Fix AI title and other auxiliary requests being rejected by upstream when a custom model does not support disabling reasoning
- **Rust CLI Tool Mode Prompt**: Fix system prompts not matching available tool entry points by re-selecting usage guidance when resuming a session
- **Long Session Memory Growth**: Fix memory growth caused by historical requests repeatedly holding model tool definitions after many turns
- **Cold Restore for Large Sessions**: Remove the default 128 MiB active history hard limit in execution cold restore to avoid budget-exceeded errors when sending messages in large-history sessions
- **WeCom Bot**: Fix losing context and duplicate streaming text after switching agents, support starting a new conversation for the current chat, and apply inbound access policies consistently
- **Mobile Web UI Dark Bottom Bar**: Fix the solid black bar at the bottom in dark mode on devices supporting immersive viewports and fill the layout viewport
- **Context Usage Statistics**: Correct five-category usage accounting: system-injected blocks count toward system prompt, tools and MCP count only model-visible definitions, and conversation messages count only the current window after compaction or clearing
