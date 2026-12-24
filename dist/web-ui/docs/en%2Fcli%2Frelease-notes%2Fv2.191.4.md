# 🚀 CodeBuddy Code v2.191.4 Release

## 📦 Version Information

| Component | Version |
|------|------|
| CodeBuddy Code CLI | v2.191.4 |
| Agent SDK JS | v0.3.316 |
| Agent SDK Python | v0.3.315 |

## ✨ New Features

- **Local Image Attachments**: Support reading local image attachments from the session workspace and additional directories, with on-demand compression before sending to the model

## 🔧 Improvements

- **Enterprise Custom Connector Policy**: Standalone CLI no longer loads user-level MCP configurations prohibited by enterprise policy, and policy updates take effect automatically without a restart; writes of restricted configurations are explicitly rejected; when the policy service is temporarily unavailable or during offline cold start, the most recent result is reused and automatically retried
- **PTC Mode Tool Guidance**: Guide Bash calls to provide readable action descriptions, clarify async tool discovery call usage and search mode parameters, reducing retries caused by incomplete parameters
- **Multi-image Session Processing Performance**: Optimize historical tool image handling in multi-image sessions, eliminating latency and temporary memory overhead from repeatedly decoding historical images before each turn
- **Multi-MCP Tool Discovery Performance**: Optimize tool discovery and call responsiveness with multiple MCP services, reducing event loop stalls and CPU usage
- **Tool Not Found Error Message**: When the model repeatedly calls a tool not in the current toolset and retries are exhausted, show a clear error message "Required tool not found, please check tool configuration" instead of the generic service error
- **Windows Command Execution Preference**: Prefer Bash for general commands on Windows while still allowing PowerShell when needed

## 🐛 Bug Fixes

- **No Output After Tool Calls**: Fixed tasks ending silently with no output when the model only returns reasoning content after a tool call
- **Unable to Continue After Interruption**: Fixed subsequent requests in the same session being rejected by the model service after interrupting a task during model reasoning
- **Session History Unavailable Prompt**: When a persistent session's history file is occupied or read-only, sending a message now clearly prompts "Session history unavailable"; background snapshot write failures no longer exit the process
- **Context Usage After Clearing Session**: Fixed old context usage and categories still showing after reopening a session following `/clear`
- **Task Progress Preserved After Compaction**: Unify the model summary format for manual and automatic compaction, fix losing task progress and constraints when a summary references collapsible headings; fix duplicate old system prompts after compaction and attached context losing association with the original prompt after `/fork` / `/branch`
- **Emergency Auto-Compaction Stability**: Fixed background tasks racing during emergency compaction and getting stuck after a compaction conflict failure
- **WorkBuddy Stall Handling**: Fixed sessions staying in "Thinking" after starting output when only heartbeats arrive, and tasks being interrupted with a network error when the upstream stream stalls during reasoning or tool parameter streaming; output is preserved or retried automatically on stalls
- **Web UI Completion and Menus**: Fixed missing backend Skills and commands in slash/Skill completion after restoring an old session or opening a new window, agent context menus being clipped in small windows, and the Web UI still showing running after a TUI turn ends
- **Sandbox Hook Confirmation**: Fixed PreToolUse hook returning ask not showing a confirmation and the tool being executed directly when the sandbox is enabled and the session is not in autonomous mode
- **PTC Questions and Tool Confirmation**: Fixed submitted single/multi-choice answers being shown as "Skipped" in PTC mode; restored the high-credit confirmation dialog before executing high-credit tools
- **Windows Session Issues**: Fixed session continuation failures caused by inflated session file sizes under transparent encryption or security protection, fork failures caused by drive letter case mismatch, and message sending failures in Q&A mode under advanced virtualization
- **Linux Trash Rollback**: Fixed other files in the same turn sometimes failing to roll back after deleting directory symlinks with a custom trash or across partitions
- **UserPromptSubmit Hook Input**: Fixed hooks receiving only the last text block and losing newlines for multi-block or multi-line user messages
- **Terminal /model Panel**: Fixed shortcut keys and narrow-screen display, supporting `[` / `]` to switch context window tiers
- **JSON Tool Output Preservation**: Fixed subsequent model requests failing or losing data when a tool returns ordinary JSON containing business fields
- **macOS DLP Interception Audit**: Fixed DLP interceptions not being recorded in the audit center and clearly indicated that request content matched data loss prevention rules
- **Duplicate Skill Names Across Plugins**: Fixed terminal completion and the `/skills` panel showing only one entry when different plugins provide skills with the same name
- **ACP v2 Message Confirmation**: Fixed prompts not being confirmed and long tasks possibly interrupted when user message echo is missing or fails to generate
- **PTC Image Reading and Search Results**: Fixed PTC image reading prompt parameters not matching model-supported parameters and abnormal display of submitted answers
