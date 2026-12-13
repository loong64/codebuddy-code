/**
 * @genie/cbc-checkpoint — CodeBuddy Code Checkpoint / file-version / file-track 子系统。
 *
 * 目录布局镜像 agent-cli：`src/node/checkpoint/**` 与拆分前保持一致，git 历史通过 `git mv` 继承。
 * agent-cli 侧原来所有 `../checkpoint/xxx` 相对 import 改为 `@genie/cbc-checkpoint` 主入口；
 * 主 barrel 通过 `export * from '@genie/cbc-checkpoint'` 反向消费本入口。
 *
 * 与 `@genie/agent-cli` 之间允许循环依赖：checkpoint 内 service / controller 需要
 * `import { X } from '@genie/agent-cli/node/<子路径>/...'` 拿到 agent-cli 源码 live binding；
 * 运行时安全前提是本包顶层无立即消费 agent-cli 运行时值的语句。
 */
export * from './checkpoint/index.js';
