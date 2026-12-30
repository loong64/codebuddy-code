# 远程控制（Remote Control）

> **Beta**：远程控制功能目前处于 Beta 阶段，功能和接口可能会在后续版本中发生变化。欢迎试用并反馈问题。

通过 Remote Control，您可以从手机、平板或任意浏览器远程访问本地运行的 CodeBuddy Code 会话。会话始终在您的本机执行，Web 界面只是一个远程窗口。

## 小程序控制云研发机上的 CBC

这条链路与下文的浏览器 Gateway 不同。先在云机登录 CodeBuddy Code，运行 `codebuddy daemon start`，用 `codebuddy daemon status` 确认常驻。只打开终端的远程控制开关不会启动这个通道。云机和 daemon 必须在线，本地 PC 和 IDE 可以关闭。

- **装配形态**：`codebuddy daemon start` 的 daemon 主进程，以及直接启动的 `codebuddy`（交互 TUI）和 `codebuddy --serve` 都会装配 Channel SDK；print（`-p`/`--print`）、stream-json、`--acp`、`--a2a`、`--sandbox`、管理子命令、后台 bg worker、teammate 与 WorkBuddy 宿主不注册（WorkBuddy 使用自己的端云同步链路）。同一台机器有多个存活进程时通过连接锁互斥：自动连接让位给已有连接，daemon 的自动连接优先于直接启动的 cbc，用户显式开启才抢占。可用 `CODEBUDDY_CHANNEL_SDK_DISABLE=1` 在启动前完全不注册此通道。
- **默认关闭、显式开启**：在远程控制页面打开「小程序远程控制」开关，或执行 `/remote-control channel-sdk start` 开启（`/remote-control channel-sdk stop` 关闭）。开关意图保存在 `~/.codebuddy/channels/channel-sdk/preferences.json` 的 `autoConnect`（缺省/损坏/读取失败一律视为关闭），开启后下次 daemon 启动或重新登录会自动恢复。`channel-sdk` 是内置渠道，不能在远程控制页面删除。

### 怎么找到云机

1. daemon（或直接启动的 cbc 进程）以当前登录身份、持久化的原始 `{hostId}` 和名称 `cbc@{hostname}` 向网关根路径 `POST /edge-cloud-cb/credentials`。初次连接和续期均走 CB 接口，不加 `/v2`。SDK 按下发的连接地址主动建立 WebSocket，订阅 `executor:{deviceId}`。无需向手机开放云机端口。
2. 小程序从同账号的在线设备目录取全量，用 SDK 的 `onDeviceStatus` 更新上下线。在用户选中的设备上调用 `remote/describe` 确认能力。**先拿到 deviceId 才能查询能力**；该方法不返回设备列表。线上设备目录和微信传输由接入方提供。
3. 用 SDK 订阅 `convmsg:{userId}` 后再发请求。SDK 处理用户后缀、签名、分片与回包关联，回执走 `replyChannel`，不要把过程通知当成回执。按来源设备和 `params.sessionId` 区分不同云机和会话。

### 请求和回执

使用 `sdk.request` 的业务载荷，不是把原生 ACP JSON-RPC 帧直发到云机。下面示例中的 `sdk` 已用同账号的另一设备建立连接，`commandId` 由调用方为每次业务操作生成：

```ts
const channel = 'executor:' + deviceId;
sdk.recv('convmsg:' + userId, (event, meta) => render(event, meta));
const { payload: info } = await sdk.request(channel, { method: 'remote/describe', params: {} });
const { payload: created } = await sdk.request(channel, { method: 'session/new', commandId, params: { cwd } });
if (created.success) {
    await sdk.request(channel, {
        method: 'session/prompt', commandId: nextCommandId,
        params: { sessionId: created.sessionId, prompt: [{ type: 'text', text: '总结这个项目' }] },
    });
}
```

- `requestId`、`replyChannel` 由 SDK 放在外层；来源取 SDK 的 `senderDeviceId`。不同操作不要复用 `commandId`；重试同一操作应保留它。桥在同一连接内按设备去重：执行中的请求共享结果，变更类命令回执保留 5 分钟；只读查询（`session/list`、`models/list`、`modes/list`、`session/permission` 等）完成后立即移除执行记录。大回执重试可能只返回摘要和 `refreshRequired: true`，此时重查状态，不要重做变更。跨 daemon 重启或 SDK 整体重建不保证去重。
- 回执为 `{ success: true, ... }` 或 `{ success: false, error: { code, message } }`；旧审批接口也可能仅返回 `{ success: false }`。`session/prompt` 成功表示已提交，结束看 `session/update` 中的 `session_end_turn` 与 `stopReason`。`session/cancel` 停当前轮，不删除历史。
- 推荐使用 `{ method, params?, commandId?, sessionId?, requestId?, replyChannel? }`：`method` 与 `params` 为对象（缺省为 `{}`），`params` 不能是 `null` 或数组。也兼容扁平的 `{ type, commandId, sessionId, ... }`，`type` 与 `method` 不要混用；`sessionId` 若提供必须是非空字符串（空字符串会按非法字段处理）。信封不合法时可能直接无回执，调用方应按超时处理并检查请求构造。
- 兼容别名：`session.create`、`session.list`、`session.load`、`prompt.submit`、`session.stop`、`session.set_mode`、`session.set_model`、`remote.getCapabilities`。未映射的 `_codebuddy.ai/*` 不对外开放。`remote/describe` 固定返回 48 个方法和 10 类通知。

### 首页无会话（新任务）能力

首页/新任务还没有 `sessionId`，以下只读请求可以直接发，**不会创建空会话、不会调用 `session/new` 或 `session/load`**：

| 方法 | 无 `sessionId` 返回 |
| --- | --- |
| `models/list` | `{ success: true, models: { availableModels, currentModelId } }`，来自本机模型目录（已过滤 `disabled` 模型）；模型目录为空时返回 `models_unavailable` |
| `modes/list`、`session/permission` | `{ success: true, modes: { availableModes: [default, plan], currentModeId }, permissionModes: { availableModes, currentModeId }, modeId, productModeId }`，读取本机默认权限设置（缺省 `default`） |
| `commands/list` | `{ success: true, commands }`，返回不依赖会话的全局斜杠命令与技能列表 |

带 `sessionId` 时这三个方法按需静默加载目标会话并返回会话配置快照（`session_not_found` 表示会话不存在，不会新建）。写操作（`session/set_config_option`、`session/set_mode`、`session/set_permission`、`session/set_model` 等）必须带有效 `sessionId`，否则返回 `missing_session`；`commands/list` 带 `sessionId` 时要求已绑定会话，否则返回 `session_not_bound`。

> 模型目录说明：通道的 `models/list` 读取本机产品/模型配置和上次成功缓存，不直接依赖云端 Models API。daemon 日志出现 `ModelsProductProvider API returned empty or invalid data` 表示云端模型目录接口返回空，会退避重试并回退上次缓存/本机配置；只有本机目录也为空时无会话 `models/list` 才返回 `models_unavailable`。

### 方法一览

下表的「ACP」表示在 daemon 内调用对应的 ACP 能力，外层仍使用上述回执。`session/resume` 使用当前 SDK 的恢复能力。列表、关闭等由通道适配，不代表所有原生 ACP 宿主都已注册同名接口。除注明外，会话操作都带 `sessionId`。

| 方法 | 实现 | 参数与结果 |
| --- | --- | --- |
| `remote/describe` | 通道 | 无参 → `protocol, deviceId, deviceName, methods, events` |
| `device/workspaces` | 通道 | 无参 → `workspaces`，启动目录及最近会话目录去重，不是整机目录扫描 |
| `session/new` | ACP | 可选云机上已有的绝对目录 `cwd` → `sessionId, models, modes, configOptions`；省略时用启动目录 |
| `session/list` | 通道 | 无参 → `sessions[]`，跨项目最近 100 条可恢复会话摘要，含 `sessionId, title, updatedAt, cwd?, pinned, unread`，不含正文；置顶会话在前、其余按 `updatedAt` 降序。轻量读取会话文件头尾并缓存摘要（按文件 mtime 失效，列表缓存约 3 秒），不反序列化完整历史 |
| `session/load` | ACP | 可选 `cwd` → 配置快照，并通过通知回放历史（长文本拆成多条同 `messageId` 的小 chunk，回放 `usage_update` 带 `_meta.usage` 且不受静默加载抑制）；不存在时返回 `session_not_found`，不创建空副本。未传 `cwd` 的跨项目会话按会话文件头解析持久化目录。大会话可传 `offset`（首次 0）改为小预算 `history[]` 分页回执（不推正文回放通知）。被 `set_*`、续聊等隐式调用的静默加载不生成历史回放 |
| `session/resume` | ACP | 恢复已有会话，返回配置快照，不重复推历史；跨项目目录解析与 `session/load` 一致，写入者仲裁兼容挂接端 |
| `session/retry_history` | 通道 | 重试显式回放（失败后使用新 `commandId`）；传 `offset` 或只读跟随时返回分页快照 |
| `session/prompt` | ACP | `prompt` 为字符串或文本、内联图片、资源链接块数组。无会话号时新建，带号时按需静默加载 → `sessionId` |
| `session/steer` | ACP | `sessionId + prompt`（支持文本、图片、资源块，可选 `clientUserMessageId`）→ 把消息插入正在执行的当前轮（`steered: true, clientUserMessageId`）。未传 `clientUserMessageId` 时服务端自动生成；消息真正注入模型后通过 `session/update` 的 `user_message_chunk` 回推（`_meta['codebuddy.ai/messageId']` 与 `clientUserMessageId` 一致，方便端侧去重上屏）。当前轮空闲/收尾/压缩/取消中或并发竞争过期时返回 `not_steerable`，调用方按需降级为 `session/prompt` 或排队 |
| `session/cancel` | ACP | 停止已绑定会话或取消正在加载的续聊，清理待处理项 |
| `session/close` | 通道 | 释放本设备空闲绑定或退出跟随，不删除会话 |
| `models/list`、`modes/list`、`session/permission` | 通道 | 带 `sessionId` 时返回会话的模型、远端模式（`default`=标准、`plan`=计划）、权限配置项、`modes.currentModeId`（模式 id）、`modeId`（权限模式）与 `productModeId`；`configOptions.mode` 仍列权限模式，`configOptions.toolMode` 列 `cli/ptc`（PTC 通过 toolMode 配置项切换）。不带 `sessionId` 时直接返回本机目录（见「首页无会话能力」） |
| `session/set_config_option` | ACP | `configId, value` → 新快照。只接受 `mode, model, thought_level, context_window, toolMode`；`mode` 需为合法权限模式，`toolMode` 只允许 `cli` / `ptc`，其余返回 `invalid_params` |
| `session/set_mode`、`session/set_permission` | ACP / 别名 | `modeId` 或 `permissionMode` → `data.mode` |
| `session/set_model` | CBC 扩展 | `modelId` → `data.model`；优先使用配置项中的完整模型 ID |
| `session/pending` | 通道 | 已绑定会话 → `running, items[]`；重连后重新查询，按 `toolCallId` 对账 |
| `permission.resolve` | 通道 | `toolCallId` 和卡片的 `optionId`，或 `decision: allow / deny / cancel`；不能代答提问 |
| `question/respond` | 通道 | `toolCallId, answers`，按题目 id 传单选字符串或多选字符串数组，例如 `{ q_0: '蓝色' }`；`skip: true` 跳过 |
| `session/queue` | 通道 | `items[]` 含用户可编辑消息的 `id, preview, createdAt`，不展示系统任务 |
| `session/queue/mutate` | 通道 | `action`：`enqueue + prompt`、`edit + itemId + prompt`、`remove + itemId`、`reorder + orderedIds`（全部 id）、`send_now + itemId`（兼容别名 `steer`，插入当前轮且不取消，默认以 `itemId` 作为 `clientUserMessageId` 并在注入后回推 `user_message_chunk`）、`interrupt + itemId`（中断当前轮后作为新一轮发送）。回最新列表，已派发时含 `dispatched`（`send_now`/`steer` 另含 `clientUserMessageId`） |
| `session/file_changes` | 通道 | 可按 `turnId, path` 过滤 → `entries[]` 含工具调用、变更路径、操作及统计；只读成功工具保存的快照，累计约 24 KiB 预算，超出返回 `result_too_large` |
| `session/file_diff` | 通道 | 必填清单里的 `path`，可选 `turnId` → 对应的 `entries[].patch`；旧记录没保存补丁时不从当前文件推算 |
| `session/image` | 通道 | `messageId, index?, offset?, maxBytes?`（从 0 开始）→ `mimeType, data`，只读本会话已保存的图片，原件上限 3 MiB；默认直返 base64 ≤ 384 KiB，大图用 `offset`/`maxBytes`（≤ 256 KiB）按 `nextOffset` 分片拼接 |
| `subagent/read` | 通道 | 不传子节点时返回 `subagents`；传其中的 `subagentId` → 最近 100 条内的助手文本和 `truncated`，受 1 MiB 历史窗口与约 24 KiB 单次回复预算限制 |
| `session/feedback`、`session/feedback/submit` | 通道 | 查询或提交 `rating: good / fine / bad` → `feedback`。本机按会话保存并上报用户操作事件，不是云端反馈查询接口 |
| `session/fork` | 核心分支 | `atMessageId?`/`targetRequestId?` 或整段分支 → 新分支 `sessionId, sourceSessionId`；不自动切换绑定 |
| `session/rewind_preview`、`session/rewind` | 通道 | 预览检查点/回退目标，或按 `reason=resend_edit/checkpoint_revert`、可选 `files` 执行回退 → `applied, actualForkPointId?, files?` |
| `session/pin`、`session/rename`、`session/delete` | 通道 | 置顶/取消置顶、改名、删除非占用会话；删除绑定或跟随中的会话返回 `session_in_use` |
| `session/take_over` | 通道 + ACP takeWriter | 强制接管被其他端占用的会话 → 配置快照与 `owner/previousOwner`，并向通知频道推 `session/owner_changed` |
| `session/credit_breakdown` | 扩展 | 可选 `turnId` → 整段或指定轮次的成员积分/Token 明细，只读 |
| `prompt/enhance` | 扩展 | `text, model?` → 一次性模型增强提示词，不写会话、不带工具 |
| `commands/list` | 扩展 | 不带 `sessionId` → 全局斜杠命令与技能列表；带 `sessionId` 需已绑定会话（否则 `session_not_bound`），返回与 `available_commands_update` 同源的会话命令列表 |
| `files/search`、`files/content`、`files/resolve_paths` | 扩展 | 工作区文件搜索、文本读取、引用解析；realpath 限制在工作区内，拒绝越界、符号链接逃逸与二进制，`files/content` 默认 16 KiB / 上限 24 KiB（大文件按行范围分段读取，单文件超过 8 MiB 返回 `result_too_large`），搜索词 ≤ 256 字符、`limit` 1–50 |
| `high_credit/respond` | 扩展 | `toolCallId` 与 `decision`/`optionId` 应答 `highCredit` 审批卡；普通审批仍走 `permission.resolve` |
| `session/goal`、`session/team`、`session/subagent_states` | 只读快照 | 目标、团队、子代理运行态；不暴露提示词正文、工具输入输出或原始错误 |
| `session/viewing`、`session/left` | 静默控制帧 | 无回包；按设备维护约 60 秒查看心跳，收到查看清除该会话未读，离开后完成后产生未读与任务通知 |

`session/set_mode` 以权限模式为主：`default`（Always Ask / 默认权限）只切权限模式，**不修改 `toolMode`**（不会把 PTC 覆盖回标准）；`plan`（兼容 `Plan/计划`）把权限模式切到 `plan` 且保留 `toolMode`；同时兼容权限模式 `acceptEdits`、`auto`、`bypassPermissions`、`fullAccess`。为兼容产品模式调用方，显式别名 `cli/standard/craft/普通/标准/标准模式` 仍会设置 `toolMode=cli` 并在处于 plan 时恢复进入 plan 前的非 plan 权限。PTC 通过 `session/set_config_option`（`configId=toolMode, value=ptc`）切换。

`session/set_permission` 和 `session/set_config_option`（`configId=mode`）只处理权限模式：`default`、`acceptEdits`、`plan`、`auto`、`dontAsk`、`bypassPermissions`、`fullAccess`，兼容大小写/下划线别名与中文名（如 `full_access`、`完全访问`、`alwaysAsk`）。为兼容小程序已发布的「完全访问」旧值，远端收到的 `dontAsk` 统一归一化为 `fullAccess`，不会落成会拒绝工具审批的免打扰模式。其他值返回 `invalid_params`，不加载目标会话、不更改原权限。`modes.availableModes` 返回 `default`（标准）与 `plan`（计划）；`modes.currentModeId` 权限为 plan 时优先 plan，否则为 default；`modeId`/`configOptions.mode` 保持权限模式语义，PTC 走 `configOptions.toolMode`。

每台设备独立绑定一个写会话。其他设备写同一会话会收到 `writer_occupied`；跟随活动的小程序写入端用 `session/load + followOnly: true`，回执含 `history, running, nextOffset?`。每页历史项预算约 24 KiB，超长消息先按约 12 KiB 拆成同 `messageId` 的小 chunk（`chunkSeq` 跨页递增）；有下一页时传 `offset: nextOffset`。大会话写入端也可直接 `session/load` 传 `offset` 分页拉取，避免整段历史一次性通过 channel-sdk 传输。后续实时更新从用户频道收。跟随时不能修改，但可做只读查询与 `session/pin`/`session/rename`。写入端空闲后可显式 `session/load + takeWriter: true` 接管，或直接 `session/take_over` 强制接管（会向 `convmsg` 推 `session/owner_changed` 并可踢掉旧写入连接）。两种标志不要同时传。通道最多保留 8 个设备连接，闲置约 15 分钟且无任务的连接会回收。

查看与未读：客户端打开会话时发送静默帧 `session/viewing`（约每 60 秒续期），离开用 `session/left`。同账号有任一设备查看时，完成后不置未读也不推 `session/task_notify`；无人查看时完成后置未读并推 `unread_changed(false/true)` 与 `session/task_notify`。`session/load` 成功回放或收到查看帧会清除未读。

队列的 `interrupt` 动作会取消当前轮并等待结算与取消屏障后再提交目标项为新一轮；若中断失败会尽量恢复队列并返回 `interrupt_failed`。`send_now`（别名 `steer`）则是尝试插入当前轮（不触发 `cancel`），两者语义不同；插入成功且真正注入模型后，服务端会以 `clientUserMessageId`（未传时默认用队列 `itemId`）回推 `user_message_chunk`，客户端可据此去重并展示用户消息。分支与回退属于写操作，只读跟随端不能直接调用；`session/fork` / `session/rewind` 对象须已绑定且空闲。

队列属于当前运行会话，不是持久化信箱。空闲时入队直接派发，忙时最多 100 条，等当前轮结束消费。`queue_changed` 时刷新后重试；`not_steerable` 表示当前轮不接受立即插入。宿主接管派发时返回 `queue_unavailable`。切换会话前先等当前轮结束。

### 通知与恢复

| 通知 | 小程序处理方式 |
| --- | --- |
| `session/update` | 读取 `params.update`，按消息 ID 与 `chunkSeq` 合并分片。工具只含身份、展示状态和有限位置；配置变化看 `config_option_update`、`current_mode_update` |
| `session/request_permission` | 展示 `toolCall, options, expiresAt`；带 `questions` 时走提问回执。10 分钟未答、投递失败或关闭均不会自动允许 |
| `session/pending` | 用 `items` 刷新卡片，`reason` 标明请求、处理、取消或超时 |
| `session/list_changed` | 收到新建、标题、置顶、删除或回合变化后重查 `session/list` |
| `session/queue_update` | 重查 `session/queue`，不要靠通知次数推算顺序 |
| `session/history_status` | `loading → complete / failed`；失败时用新的命令号重试历史，避免把半段回放当完整结果 |
| `device/workspaces_changed` | 工作目录或通道新建会话时刷新 `device/workspaces`，按 `deviceId` 归属设备 |
| `unread_changed` | `{sessionId, unread}`；查看、加载或删除清除未读，非查看状态完成一轮置未读 |
| `session/owner_changed` | `{sessionId, owner: {deviceId} \| null, previousOwner?, reason}`；接管或释放绑定后更新写入端归属 |
| `session/task_notify` | `{sessionId, title, status, stopReason}`；非查看状态完成任务时推送，用于完成后订阅提醒 |

通知是刷新提示，不是可重放的全量日志。小程序回到前台或断线恢复时先刷新设备、会话和工作区，按需加载历史并重查待处理项与队列。验证真实小程序时还要检查线上设备目录、微信 SDK 传输和云机登录态。

### 限制与预算

| 项目 | 限制 / 策略 |
| --- | --- |
| 设备连接 | 最多 8 个设备连接；闲置约 15 分钟且无任务的连接回收 |
| 会话列表 | 最近 100 条可恢复会话摘要（置顶优先） |
| 队列 | 忙时最多 100 条，随当前轮结束消费，不是持久化信箱 |
| 历史分页 | 每页约 24 KiB；超长文本按约 12 KiB 拆分为同 `messageId` 分片 |
| 图片 | 原件 ≤ 3 MiB；默认直返 base64 ≤ 384 KiB，分片 `maxBytes` ≤ 256 KiB |
| `session/file_changes` / `subagent/read` | 单次回复约 24 KiB 预算；`subagent/read` 取最近 100 条、1 MiB 历史窗口 |
| `files/content` | 默认 16 KiB / 上限 24 KiB；扫描文件 ≤ 8 MiB；`files/search` 关键词 ≤ 256 字符、`limit` 1–50 |
| 审批 / 提问等待 | 10 分钟未答按超时处理，不自动允许 |
| 查看心跳 | `session/viewing` 约 60 秒续期；多个设备任一查看时不置未读 |
| 命令去重 | 同设备 + `commandId` 去重；变更类回执保留 5 分钟，只读查询完成后移除 |

### 错误码

回执失败统一为 `{ success: false, error: { code, message } }`，常见 `code`：

| 分类 | 错误码 | 说明 |
| --- | --- | --- |
| 参数与协议 | `invalid_params`、`unsupported_command` | 参数缺失/格式或取值非法（无效模式、非法 `sessionId`/`offset`/`configId` 等）；方法不在 48 个白名单内 |
| 会话 | `missing_session`、`session_not_found`、`session_not_bound` | 缺少必填 `sessionId`；会话不存在（不创建空副本）；会话未加载/未绑定到本设备 |
| 并发与占用 | `session_busy`、`writer_occupied`、`writer_unavailable`、`read_only`、`device_limit`、`busy`、`disconnected`、`cancelled`、`timeout`、`session_aborted` | 会话忙/另一请求绑定中；被其他设备占用或写入端不可用；只读跟随端写操作；设备超限；命令积压；连接断开；加载被取消；操作超时；轮次中止 |
| 模型与模式 | `models_unavailable` | 无会话 `models/list` 时本机模型目录为空；模式非法值返回 `invalid_params` |
| 队列 | `queue_changed`、`queue_full`、`queue_unavailable`、`not_steerable`、`interrupt_failed`、`interrupt_unavailable` | 队列已变化（刷新重试）；达到 100 条上限；宿主接管派发不支持队列；当前轮不接受立即插入；中断当前轮失败/不可中断（尽量恢复原队列） |
| 历史/分支/回退 | `fork_failed`、`target_not_found`、`diff_unavailable`、`state_unavailable`、`storage_unavailable`、`sandbox_unavailable`、`metadata_unavailable`、`commit_gc`、`restore_failed` | 分支、回退预览或文件回退失败；`metadata_unavailable`/`sandbox_unavailable` 通常表示本机没有对应检查点或备份服务 |
| 资源与文件 | `path_outside_workspace`、`binary_file`、`not_found`、`read_failed`、`result_too_large`、`files_failed`、`workspace_unavailable`、`image_unavailable` | 越界/符号链接逃逸、二进制文件、文件不存在或读取失败、超出大小/分页预算、工作区/图片不可用 |
| 交互与反馈 | `not_pending`、`empty_prompt`、`empty_input`、`enhance_failed`、`feedback_not_saved`、`list_failed`、`command_failed`、`session_in_use` | 审批/提问已不存在；空提示词/空输入；增强、反馈、列表或命令调用失败；删除仍被绑定或跟随的会话 |

### 配置、日志与排查

| 环境变量 / 文件 | 说明 |
| --- | --- |
| `CODEBUDDY_CHANNEL_SDK_DISABLE=1`（或 `true`） | daemon 启动时不注册 `channel-sdk` 渠道（需重启 daemon） |
| `CODEBUDDY_CHANNEL_SDK_BASE_URL` | 覆盖通道凭证接口的 origin（默认取远程控制 baseUrl 的 origin），用于隔离/联调环境 |
| `CODEBUDDY_CHANNEL_SDK_TRACE=1` | 记录每条进入桥的通道命令 `ok` 日志及模式/配置摘要；不设时只打印失败命令与耗时 ≥ 1 秒的命令 |
| `CODEBUDDY_SESSION_KIND=daemon` | 内部启动类型标记；daemon 主进程恒装配。直接启动的 cbc（交互 TUI / `--serve`）也会装配；print/stream-json/`--acp`/`--a2a`/`--sandbox`/bg worker/teammate 不装配 |
| `~/.codebuddy/channels/channel-sdk/preferences.json` | 保存「小程序远程控制」开关意图（`autoConnect`，默认 false，权限 0600）；远程控制页面开关或 `/remote-control channel-sdk start` / `stop` 会更新它 |

`codebuddy daemon start` / `restart` 会在终端输出带密码的 Web UI 地址、`Password` 与 settings 路径（与 `--serve` 一致）；鉴权关闭（`gateway.auth: none` 或 `CODEBUDDY_GATEWAY_AUTH=none`）时不输出。daemon 子进程日志只记录密码所在位置，不写明文。

排查清单：

1. **确认形态与开关**：`codebuddy daemon status` 确认 daemon 在线（或直接运行交互 `codebuddy` / `codebuddy --serve`）；远程控制页面「小程序远程控制」为开启（或偏好 `autoConnect: true`）。print/stream-json/`--acp`/`--a2a`/`--sandbox`/bg worker/teammate 不会注册通道；同机多进程同时开启时只有连接锁持有者在线。
2. **确认请求是否到达 daemon**：日志位于 `~/.codebuddy/logs/<日期>/agent-cli__*.log`，按 `[pid=...]` 过滤。设置 `CODEBUDDY_CHANNEL_SDK_TRACE=1` 后，进入桥的每个命令都会打印 `<method> ok session=...` 或 `<method> failed session=... code=...`（默认只打印失败和耗时 ≥ 1 秒的命令）。若完全没有该命令日志，优先检查：客户端是否真的发出；是否订阅 `executor:{deviceId}`；信封是否合法（`method`/`type` 不混用、`params` 必须是对象、`sessionId` 非空字符串、`replyChannel` 匹配 `reply:<requestId>#<userId>` 或 `reply:<senderDeviceId>#<userId>`、`senderDeviceId` 存在）。不合法信封可能在进入桥前就被丢弃或回 `invalid_params`，不会打印 `ok` 日志。`session/left`、`session/viewing`、`device.active` 为静默控制帧，本身无回执且默认不打 `ok` 日志。
3. **确认回执与通知**：回执走 `replyChannel`（日志出现 `reply failed` 表示发布失败）；过程通知走 `convmsg:{userId}`，不要用通知当作命令回执。`session/prompt` 返回成功只代表已提交，终态看 `session_end_turn` 的 `stopReason`。`session/history_status` 失败时用新的 `commandId` 重试 `session/retry_history`。
4. **无会话模型/模式读取失败**：先看无 `sessionId` 的 `models/list` 返回。若是 `models_unavailable`，检查本机模型配置（如 `~/.codebuddy/models.json` 与产品模型配置）；若 daemon 日志反复出现 `[ModelsProductProvider] API returned empty or invalid data`，是云端模型目录接口返回空，daemon 会按 300 秒退避并回退上次成功缓存/本机配置，可按网络、登录态和该接口响应单独排查。无会话的 `modes/list`、`session/permission` 不依赖云端，返回本机模式与权限目录。
5. **通道连接状态**：日志中 `ACP bridge opened` 与 `Channel SDK connected, deviceId=...` 表示已建连并订阅执行通道；出现 `connect failed` / `rebuilding connection` 时按退避自动重连，持续失败检查登录态、网关可达性及是否被 `CODEBUDDY_CHANNEL_SDK_DISABLE` 关闭。

## 概述

Remote Control 在本地启动一个 Gateway 服务，通过 Cloudflare Tunnel 或局域网暴露一个 Web UI，让您可以从任何设备连接到正在运行的 CodeBuddy Code 会话。

使用 Remote Control，您可以：

- **远程使用完整的本地环境**：文件系统、MCP 服务器、工具配置全部保持可用
- **通过 Web UI 与 Agent 交互**：在浏览器中发送消息、查看对话、监控工具执行
- **从多设备接入**：手机扫码即可连接，支持局域网和公网访问
- **通过终端管理会话**：在终端和 Web 端同时工作，对话保持同步

## 前置条件

- 已安装并登录 CodeBuddy Code（运行 `codebuddy` 后使用 `/login` 登录）
- 若需要公网访问，需安装 [cloudflared](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/downloads/)（可选）

## 启动远程控制

在 CodeBuddy Code 会话中使用 `/gateway` 命令启动远程控制服务：

```
/gateway
```

启动成功后，终端会显示连接信息：

```
Gateway started

  ├─ Status   connected
  ├─ Mode     tunnel
  ├─ Local    http://127.0.0.1:8321
  ├─ Tunnel   https://xxx-xxx-xxx.trycloudflare.com
  ├─ Web UI   https://xxx-xxx-xxx.trycloudflare.com/?password=<token>
  └─ Webhook  https://xxx-xxx-xxx.trycloudflare.com/gateway/webhook/:platform

  Scan to open Web UI:

  [QR Code]
```

### 连接方式

Gateway 启动后，有以下几种方式从其他设备连接：

- **扫描二维码**：用手机扫描终端中显示的二维码，直接打开 Web UI
- **复制 Web UI 链接**：将带有认证 token 的 URL 在任意浏览器中打开
- **局域网访问**：同一网络中的设备可直接访问 Local 地址（如 `http://10.x.x.x:8321`）

### 子命令

| 命令 | 说明 |
|:-----|:-----|
| `/gateway` | 启动 Gateway（默认带 Tunnel） |
| `/gateway status` | 查看当前 Gateway 状态 |
| `/gateway stop` | 停止 Gateway |
| `/gateway token` | 重新生成认证 token |
| `/gateway tunnel` | 启动带 Tunnel 的 Gateway |

## 网络模式

Gateway 支持两种网络模式，适应不同的使用场景：

### Tunnel 模式（默认）

通过 Cloudflare Quick Tunnel 自动分配一个临时公网域名（`*.trycloudflare.com`），无需任何额外配置即可从公网访问。

适用场景：
- 从外部网络（如手机移动网络）远程访问
- 不想配置端口转发或 VPN

需要安装 `cloudflared`：

```bash
# macOS
brew install cloudflared

# Debian/Ubuntu
curl -L https://pkg.cloudflare.com/cloudflared-stable-linux-amd64.deb -o cloudflared.deb
sudo dpkg -i cloudflared.deb

# Windows
winget install Cloudflare.cloudflared
```

### 局域网模式

当 `cloudflared` 未安装或 Tunnel 启动失败时，Gateway 自动回退到局域网模式。此模式下，仅同一网络中的设备可以访问。

- 默认监听端口：`8321`
- 监听地址：默认 `127.0.0.1`（仅本机），可通过 `--host 0.0.0.0` 监听所有网络接口

## 安全机制

### 认证

Gateway 启动时会自动生成一个随机密码（token），访问 Web UI 和 API 均需要通过认证。支持以下认证方式：

| 方式 | 说明 |
|:-----|:-----|
| URL 参数 | `?password=<token>`，适合快速分享链接 |
| Cookie | 登录后自动设置，后续访问无需重复认证 |
| Bearer Token | `Authorization: Bearer <token>`，适合 API 调用 |

密码可通过 `/gateway token` 命令重新生成。重新生成后，之前的密码立即失效。

### 登录限流

为防止暴力破解，认证中间件内置了登录限流机制：

- 每分钟最多允许 2 次失败尝试
- 每小时额外允许 12 次失败尝试
- 超出限制后将暂时拒绝登录请求

### 权限

通过远程控制执行的任务自动以 `bypassPermissions` 模式运行，即工具执行不需要逐一审批。这是因为远程场景下无法进行交互式审批。请确保仅将访问链接分享给受信任的人。

### CORS 策略

Gateway 默认允许以下来源的跨域请求：

- 服务自身监听端口的本地回环来源（`localhost`、`127.0.0.1`、`[::1]` + 实际端口）
- Tunnel 分配的公网地址
- 通过 `gateway.corsOrigins` 配置的额外来源

> 注意：**其他端口**的 `localhost` 页面不再自动放行（避免本机任意端口上的页面跨源调用执行进程 / 文件读写接口），需在 `gateway.corsOrigins` 或 `CODEBUDDY_CODE_CORS_ORIGINS` 中显式声明。

支持三种配置模式：

- **精确匹配**：`https://example.com`
- **子域通配**：`https://*.example.com`（匹配所有子域，包括多级子域如 `a.b.example.com`）
- **全部允许**：`*`

## Web UI

Web UI 提供了完整的 CodeBuddy Code 交互界面，包括：

- **对话界面**：发送消息、查看 Agent 回复、监控工具调用
- **消息复制与时间**：用户消息右下方显示时间和复制按钮；助手正文在生成结束或停止后，在左下方显示复制按钮和时间。复制保留完整正文及 Markdown 格式，悬浮时间可查看完整日期；无可靠时间的历史消息不显示时间
- **长文本折叠**：已发送的用户文本超过 12 行时默认收起，点击“显示更多”或“收起”切换；折叠时仍可复制全文，图片和附件独立展示
- **终端面板**：内置 Web 终端，直接在浏览器中操作远程终端
- **实例管理**：查看和管理多个 CodeBuddy Code 实例
- **主题切换**：支持亮色/暗色主题
- **多语言**：支持中英文界面切换

Web UI 基于 ACP（Agent Client Protocol）与本地 Agent 通信，保证了与终端交互完全一致的体验。

在 Web UI 的「远程控制」面板中，可以为企业微信机器人开启「接收频道内容」（默认关闭）。开启后，只有使用企业微信的 @ 功能提及该机器人的频道帖子或评论才会启动新的 Agent 轮次。发起人可以直接在原帖下回答待处理的提问或权限确认，无需再次 @ 机器人。

## 配置

### Settings 配置

在 `~/.codebuddy/settings.json` 中可以配置 Gateway 相关选项：

```json
{
  "gateway": {
    "auth": "password",
    "password": "your-custom-password",
    "corsOrigins": ["https://your-domain.com", "https://*.example.com"],
    "maxConnections": 5,
    "tokenTtlMs": 86400000
  }
}
```

| 配置键 | 说明 | 默认值 |
|:------|:-----|:------|
| `auth` | 认证模式，`"password"` 或 `"none"`。`--serve` 未显式配置时默认 `"password"` | `"password"`（`--serve`） |
| `password` | 自定义密码。为空时首次启动自动生成 | 自动生成 |
| `corsOrigins` | 额外允许的 CORS 来源列表。支持精确 origin、`*.domain` 子域通配和 `*` 全开 | `[]` |
| `maxConnections` | ACP 最大并发连接数 | `5` |
| `tokenTtlMs` | ACP Session Token 有效期（毫秒） | `86400000`（24 小时） |

### 环境变量

| 环境变量 | 说明 |
|:---------|:-----|
| `CODEBUDDY_CODE_CORS_ORIGINS` | 额外的 CORS 允许来源（逗号分隔）。支持精确 origin、`*.domain` 子域通配和 `*` 全开。如 `https://*.example.com,https://specific.com` |
| `CODEBUDDY_CHANNEL_SDK_DISABLE` | 设为 `1` / `true` 时 daemon 不注册小程序远控通道 `channel-sdk` |
| `CODEBUDDY_CHANNEL_SDK_BASE_URL` | 覆盖通道凭证接口的 origin（默认取远程控制 baseUrl 的 origin） |
| `CODEBUDDY_CHANNEL_SDK_TRACE` | 设为 `1` 时记录每条通道命令的成功日志与模式/配置摘要，便于排查 |

## 实例管理

当您在多个项目目录中运行 CodeBuddy Code 时，每个实例会自动注册到本地实例注册表（`~/.codebuddy/instances.json`）。Web UI 的实例管理面板可以查看所有活跃的实例，并在它们之间切换。

实例信息包括：

- 工作目录
- 本地/Tunnel 地址
- 操作系统和架构
- 启动时间和运行状态

## 第三方平台集成（Webhook）

Gateway 提供了 Webhook 端点，支持接入企业通讯平台机器人：

```
{gateway-url}/gateway/webhook/:platform
```

支持的平台适配器：

| 平台 | 标识 |
|:-----|:-----|
| 企业微信 | `wecom` |
| 钉钉 | `dingtalk` |
| 飞书 | `feishu` |
| 通用 | `generic` |

配置企业机器人的 Webhook 回调地址为上述端点后，即可通过企业通讯平台向 CodeBuddy Code 发送消息并接收回复。

## 连接与安全

- Gateway 仅在本地启动 HTTP 服务，不会在您的机器上打开入站端口
- 公网访问通过 Cloudflare Tunnel 的出站连接实现
- 所有 Tunnel 流量通过 Cloudflare 的 TLS 加密传输
- 使用固定端口启动时，Quick Tunnel 域名可跨 CLI 重启保持不变（参见[保持 Tunnel 域名稳定](#保持-tunnel-域名稳定)）

## 限制

- **每个会话一个 Gateway**：每个 CodeBuddy Code 实例同时只支持一个 Gateway 服务
- **终端需保持运行**：Gateway 作为本地进程运行。关闭终端或停止 CodeBuddy Code 进程后，远程连接会断开。使用 `/gateway` 重新启动
- **Quick Tunnel 域名临时性**：Quick Tunnel 域名在 cloudflared 进程存活期间保持不变。使用固定端口启动可以跨 CLI 重启复用 cloudflared 进程（参见[保持 Tunnel 域名稳定](#保持-tunnel-域名稳定)）。如果 cloudflared 进程退出（如机器重启），域名将重新分配。如需永久固定域名，可使用 Named Tunnel（需要 Cloudflare 账号）
- **局域网模式限制**：未安装 `cloudflared` 时仅限同一网络内的设备访问

## 保持 Tunnel 域名稳定

Quick Tunnel 默认每次启动 cloudflared 都会分配一个新的随机域名。通过指定固定端口，可以让域名在多次 CLI 重启之间保持不变。

### 使用固定端口

使用 `--port` 参数指定固定端口启动 CLI：

```bash
codebuddy --port 8321
```

这样每次启动都使用相同端口，`/gateway` 会自动复用上一次的 cloudflared 进程和域名。

> 如果不指定 `--port`，系统会随机分配端口，每次端口不同导致无法匹配已有的 cloudflared 进程。

### 停止 Tunnel

执行 `/gateway stop` 会终止 cloudflared 进程并清理状态。下次启动将分配新域名。

如果只是退出 CLI（Ctrl+C 或 `/exit`），cloudflared 进程会继续运行，等待下次 CLI 启动时复用。

## 相关文档

- [设置配置](settings.md)：配置 Gateway 相关选项
- [Hooks](hooks.md)：配置工具执行前后的自定义命令
- [权限管理](iam.md)：了解权限模式和规则
