# 🚀 CodeBuddy Code v2.191.8 发布

## 📦 版本信息

| 组件 | 版本 |
|------|------|
| CodeBuddy Code CLI | v2.191.8 |
| Agent SDK JS | v0.3.320 |
| Agent SDK Python | v0.3.319 |

## ✨ 新功能

### 小程序远程控制通道

云研发机上的 CBC 支持通过小程序远程控制：连接后可跨项目查看历史并续聊、切换模型与权限、审批和回答问题、管理排队消息、向运行中的轮次插入新消息、查看图片与子代理回答、提交反馈和停止任务；不同设备可分别使用会话，或只读跟随和接管同一会话。

该通道默认关闭，可在远程控制页面打开「小程序远程控制」开关，或执行 `/remote-control channel-sdk start` 开启（`/remote-control channel-sdk stop` 关闭），开启后下次 daemon 启动或重新登录会自动恢复；设置 `CODEBUDDY_CHANNEL_SDK_DISABLE=1` 可完全不注册此通道。WorkBuddy 不启用此通道。

### 会话占用提示

小程序通道正在写入的会话，从 Web UI / IDE / TUI 加载时会提示会话被占用，需先在小程序侧结束或使用接管。

## 🔧 改进优化

- **daemon 启动显示网关登录信息**：`codebuddy daemon start` / `restart`（以及 `daemon install` 首次启动）在交互终端输出带密码的 Web UI 地址、`Password` 与配置路径；非 TTY 默认不输出，确需时设置 `CODEBUDDY_DAEMON_SHOW_PASSWORD=1`

## 🐛 问题修复

- **独立 CLI 企业套件插件安装**：修复独立 CLI 启动时，企业套件包含手动创建的分类会导致必装插件无法自动安装和启用的问题
