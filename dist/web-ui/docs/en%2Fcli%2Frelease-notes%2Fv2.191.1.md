# 🚀 CodeBuddy Code v2.191.1 Release

## 📦 Version Information

| Component | Version |
|------|------|
| CodeBuddy Code CLI | v2.191.1 |
| Agent SDK JS | v0.3.313 |
| Agent SDK Python | v0.3.312 |

## ✨ New Features

### Per-Turn Credit Usage Alert

When the host declares the required capability, a single-turn task that reaches the credit usage threshold pauses before continuing, letting you choose whether to continue or stop, so credits are never consumed without your awareness.

### Unpublish Public Page Links

Public Page standalone subdomain links can now be unpublished, making it more straightforward to take pages offline.

## 🔧 Improvements

- **Faster ACP Connection Readiness**: Plugin and extension scanning during cold start no longer blocks the initialization handshake, significantly speeding up connection readiness.
- **Faster Search on Windows**: Grep and Glob startup and single-file search latency are significantly reduced in the single-file executable package.
- **Lower Memory for Large File Reads**: The Read tool now scans by byte chunks for offset / limit requests and keeps only the lines within the requested window, greatly reducing memory usage on line-dense large files.
- **More Stable First-Turn Response**: Waiting for the session start Hook during the first turn now has a timeout guard, so a slow Hook no longer blocks the first response for a long time.
- **Login Device Management**: The standalone CLI now persists a device identifier and injects request headers, and revokes the server session on all explicit sign-out paths. Long-running modes register the device idempotently after login and keep it alive on the server schedule, cleaning up the local record on sign-out; unmanaged short-lived commands still send nothing.
- **Runtime Security Follows Enterprise Policy**: When a detection suggests a lighter action, the original action is kept; it only degrades when the detection suggests a stronger one. Warnings are no longer blocked outright.
- **Localized Security Messages in English Clients**: For English clients, runtime security rule names, warnings, block reasons, and tool result explanations are now in English. Chinese remains the default when no language is set.
- **Better Image Search Guidance for Web Search**: The image search parameter documentation now clarifies that it works with `lite` mode, and image search is recommended over direct image generation when illustrations or reference material are needed.

## 🐛 Bug Fixes

- **More Reliable Session Continuation**: When sending a message in an in-memory session, a failed duplicate-request check no longer rejects the whole message, and the real failure reason is logged for troubleshooting (checks still reject when history was compacted).
- **Remote Host List**: Fixed continuous loading on slow networks and working-directory mix-ups when switching quickly. Hosts can now be filtered by name, address, and connection status, and the sidebar can be closed in narrow windows.
- **Windows Security Allowlist False Positives**: Fixed ordinary commands such as `echo csc` and `command -v msbuild` being mistaken for calls to blocked binaries. Only the program actually executed in command position is checked now, and real calls are still blocked.
- **Expert Team Restore**: Fixed expert team members losing their original tool-call association after edit-and-resend, history compaction, or cold restore, so lifecycle events and usage statistics are reported correctly again.
- **Context Status and Cache**: Fixed repeated cache writes and abnormally increased usage caused by context status prompt changes in long conversations.
- **Background Worker Idle Reclaim**: ACP session initialization and long polling no longer hold the reclaim gate. Finished or idle workers are still reclaimed after the grace period, while real model turns remain protected.
- **Stop Stuck When Asking**: Fixed a case where clicking stop after a question was shown but before it started waiting for an answer left the turn unable to finish.
- **Library Upload Deduplication**: Uploads are deduplicated by account, enterprise, device, and file path within the current background environment. Uploads from the same device can reuse online nodes across sessions, while same-path files from different devices no longer overwrite each other.
- **MCP Resource Writes in Sandbox**: Fixed binary resources being saved to the host directory in sandbox sessions. The returned path can now be read directly inside the current sandbox.
- **Plugin MCP Error Redaction**: Fixed plugin MCP failures potentially exposing sensitive parameters through exception details, while normal business error results returned by tools remain unchanged.
- **Web UI Runtime State and Messages**: Fixed inserted messages disappearing after refresh or switching while the agent is running, tasks still showing as running after completion, and stale stop notices from the previous turn. Also fixed read-only preview of long sessions being unable to show earlier messages and duplicated tool displays, and improved WebSocket and ACP notification reconnection. Fixed a channel, scheduled task, and Agent Home shared forwarding issue where adjacent turns could miss replies.
