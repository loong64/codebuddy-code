/**
 * @genie/cbc-worktree — CodeBuddy Code worktree 运行时（worktree / session / tmux / cwd）。
 *
 * 目录布局镜像 agent-cli：`src/node/worktree/**` 与拆分前保持一致，git 历史通过 `git mv` 继承。
 * agent-cli 侧 `src/node/worktree/index.ts` 已删除，原来所有 `../worktree/xxx` 相对 import
 * 改为主入口 `@genie/cbc-worktree` 引用；agent-cli 主 barrel 通过
 * `export * from '@genie/cbc-worktree'` 反向消费本入口。
 *
 * 与 `@genie/agent-cli` 之间允许循环依赖：本包内实现需要 `import { X } from '@genie/agent-cli/node/<子路径>'`
 * 拿到 agent-cli 源码 live binding。运行时安全前提是本包顶层无立即消费 agent-cli 运行时值的语句
 * （详见根 CODEBUDDY.md）。
 */
export * from './worktree/index.js';
