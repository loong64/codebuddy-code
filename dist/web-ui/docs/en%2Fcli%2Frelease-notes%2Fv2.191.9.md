# 🚀 CodeBuddy Code v2.191.9 Release

## 📦 Version Information

| Component | Version |
|------|------|
| CodeBuddy Code CLI | v2.191.9 |
| Agent SDK JS | v0.3.321 |
| Agent SDK Python | v0.3.320 |

## 🐛 Bug Fixes

- **Web UI History Copy for Image-Text Messages**: Fix copying an image-text message from session history in the Web UI where pasting kept only the text and dropped the images
- **WeCom Bot Chinese Attachment Filename Garbled**: Fix Chinese attachment filenames being garbled when the WeCom bot receives files, and preserve the filename and correct extension from the message body
