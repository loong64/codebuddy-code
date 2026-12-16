# 🚀 CodeBuddy Code v2.191.2 Release

## 📦 Version Information

| Component | Version |
|------|------|
| CodeBuddy Code CLI | v2.191.2 |
| Agent SDK JS | v0.3.314 |
| Agent SDK Python | v0.3.313 |

## ✨ New Features

### Local HTTP Gateway Switch and Authentication

Added the `CODEBUDDY_ENABLE_HTTP_GATEWAY` environment variable switch: enabled by default; when set to `0`, it disables the local HTTP gateway, ACP HTTP, and WebSocket entry points and enables temporary in-memory password protection for `/internal/*`. Gateway authentication can also be forced in any mode via `CODEBUDDY_GATEWAY_AUTH=password`. The cloud sandbox `sandbox-proxy` always sets `CODEBUDDY_ENABLE_HTTP_GATEWAY=0`.

## 🔧 Improvements

- **More Complete Local Session Context**: Local sessions now provide complete context and per-turn materials via the standard Mods Hook, reusing the cache across regular requests and re-reading after cold start or compaction. Extension reference materials and context after edit-and-resend are now complete, Steer review identity and history hints are preserved, and explicitly rejected interjections are no longer silently downgraded and sent.
- **Direct Delivery of Generated Images**: After generating or editing an image successfully, the assistant is prompted to deliver the local file directly and only view the image when you explicitly ask for it.

## 🐛 Bug Fixes

- **Slow-Start MCP Tool Discovery**: Fixed local stdio / SSE MCP servers being denied when listing tools during a slow startup handshake, which connected the server but made its tools undiscoverable by ToolSearch. Tools are now listed after the handshake completes, and historical failure cooldowns are cleared before building the deferred index, so connected tools are searchable in the first turn.
- **Windows Sandbox Component Startup**: Fixed the Windows sandbox component failing to start after signing, which caused command execution failures.
- **Agent Home Read-Only Command Misclassification**: Fixed Agent Home reporting read-only commands involving sensitive configuration as modification operations, while preserving the original authorization protection.
- **Agent Question Answered by a Stand-in**: Fixed an issue where a stand-in could answer on the user's behalf when the agent asked a question on the left side of the Web UI. You can now confirm or adjust the choices directly in the conversation that raised the question.
- **Library Upload Deduplication**: The library upload tool now computes deduplication keys using runtime IDs inside the cloud sandbox, consistent with the sandbox direct upload entry, so the same file is no longer uploaded twice.
- **Web UI Reconnect Keeps Model and Effort**: Fixed the model and reasoning effort returning to defaults after reconnecting to the same session in the Web UI, so the next message is sent with the selected level.
