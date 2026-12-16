# 🚀 CodeBuddy Code v2.191.3 Release

## 📦 Version Information

| Component | Version |
|------|------|
| CodeBuddy Code CLI | v2.191.3 |
| Agent SDK JS | v0.3.315 |
| Agent SDK Python | v0.3.314 |

## 🐛 Bug Fixes

- **Stop Repeated Output During Deep Thinking**: When deep thinking starts repeating the same short passage without producing final text, the turn stops instead of retrying automatically, avoiding wasted consumption
- **Missing Snapshots on Rewind**: Fixed checkpoint anchors drifting to hidden context messages after appending attached context messages, which caused missing artifact snapshots on session rewind and failures reading old sessions; historical mismatched snapshots are now read and self-healed automatically
- **Repeated Approval for Read-Only Tools in Plan Mode**: Fixed read-only tools injected by the IDE in Plan mode being misclassified as built-in tools and repeatedly triggering approvals; explicit permission rules still take effect as usual
