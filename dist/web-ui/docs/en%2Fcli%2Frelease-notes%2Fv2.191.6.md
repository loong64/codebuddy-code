# 🚀 CodeBuddy Code v2.191.6 Release

## 📦 Version Information

| Component | Version |
|------|------|
| CodeBuddy Code CLI | v2.191.6 |
| Agent SDK JS | v0.3.318 |
| Agent SDK Python | v0.3.317 |

## 🔧 Improvements

- **History Preserved After Compaction**: After compaction, the screen is no longer cleared and history messages remain in place (up to 2,000 groups / 16 MiB); restoring checkpoints across compaction points is optimized with on-demand lazy loading and bounded scanning to reduce wait time

## 🐛 Bug Fixes

- **Plan Mode Entry Condition**: Fix an issue where the CLI could enter Plan mode on its own when handling complex tasks or drafting plans; it now enters only when you explicitly request the switch
