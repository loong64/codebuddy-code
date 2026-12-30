# 🚀 CodeBuddy Code v2.191.8 Release

## 📦 Version Information

| Component | Version |
|------|------|
| CodeBuddy Code CLI | v2.191.8 |
| Agent SDK JS | v0.3.320 |
| Agent SDK Python | v0.3.319 |

## ✨ New Features

### Mini Program Remote Control Channel

CBC on cloud dev machines now supports remote control through a mini program: after connecting, users can view history and continue chats across projects, switch models and permissions, approve and answer questions, manage queued messages, insert new messages into a running turn, view images and sub-agent responses, submit feedback, and stop tasks; different devices can use sessions separately or follow read-only and take over the same session.

This channel is disabled by default. Enable it via the "Mini Program Remote Control" switch on the Remote Control page or by running `/remote-control channel-sdk start` (`/remote-control channel-sdk stop` to disable); once enabled, it is restored automatically on the next daemon start or login. Setting `CODEBUDDY_CHANNEL_SDK_DISABLE=1` disables registration of this channel entirely. WorkBuddy does not enable this channel.

### Session Occupancy Prompt

When a session is being written by the mini program channel, loading it from the Web UI / IDE / TUI shows a prompt that the session is occupied; end it on the mini program side or take over first.

## 🔧 Improvements

- **Daemon Startup Shows Gateway Login Info**: `codebuddy daemon start` / `restart` (and the first launch of `daemon install`) print the password-protected Web UI address, `Password`, and config path in an interactive terminal; non-TTY output is suppressed by default and can be enabled with `CODEBUDDY_DAEMON_SHOW_PASSWORD=1`

## 🐛 Bug Fixes

- **Standalone CLI Enterprise Suite Plugin Installation**: Fix required plugins failing to install and enable automatically when the enterprise suite includes manually created categories on standalone CLI startup
