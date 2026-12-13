/**
 * @genie/cbc-daemon — CodeBuddy Code Daemon 运行时。
 *
 * 目录布局镜像 agent-cli：`src/node/daemon/**` 与拆分前保持一致，git 历史通过 `git mv` 继承。
 * agent-cli 侧对 `../daemon/*` 相对 import 改为主入口 `@genie/cbc-daemon`；本包内部对
 * agent-cli 的引用一律走 `@genie/agent-cli/node/<子路径>` 精确 subpath（走 src 源码），
 * 与 cbc-workflow / cbc-tui / cbc-cron 一致。
 *
 * 与 `@genie/agent-cli` 之间允许循环依赖：本包顶层不允许直接消费 agent-cli 运行时值。
 */
export * from './daemon/daemon-protocol.js';
export * from './daemon/index.js';
