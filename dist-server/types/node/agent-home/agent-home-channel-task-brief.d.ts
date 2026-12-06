/**
 * The exact task context a worker needs after a dispatch wake.
 *
 * A wake ticket only carries the one-line task event ("task board: lead
 * dispatched t1"). Without this brief the worker can find the board but cannot
 * see the task body or file evidence, so images attached to the original
 * channel message silently disappear from the assignment.
 */
import type { AgentHomeChannelTask } from './agent-home-channel-tasks';
/** Compact task text used by both room history and the dispatch wake ticket. */
export declare function formatChannelTaskAssignmentBrief(tasks: readonly AgentHomeChannelTask[]): string;
/** Absolute paths / refs from task `file` refs; this is what an image attachment becomes. */
export declare function formatChannelTaskFileRefs(task: AgentHomeChannelTask): string;
