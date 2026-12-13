/**
 * @genie/cbc-workflow — CodeBuddy Code Dynamic Workflow 运行时。
 *
 * 目录布局镜像 agent-cli：`src/node/workflow/**` 与拆分前保持一致，git 历史通过 `git mv` 继承。
 * agent-cli 侧 `src/node/workflow/index.ts` 已删除，原来所有 `../workflow/xxx` 相对 import
 * 改指向 `@genie/cbc-workflow/src/node/workflow/xxx` 精确 subpath；主 barrel 通过
 * `export * from '@genie/cbc-workflow'` 反向消费本入口。
 *
 * 与 `@genie/agent-cli` 之间允许循环依赖：workflow 内 spawner / registry / durability 等
 * 需要 `import { X } from '@genie/agent-cli/node/<子路径>'` 拿到 agent-cli 源码 live binding；
 * 运行时安全前提是本包顶层无立即消费 agent-cli 运行时值的语句（详见 CODEBUDDY.md）。
 */
export * from './workflow/index.js';
