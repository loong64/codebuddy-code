import type { Session } from '../../vendor/cbc-core/node/index.js';
/**
 * Web UI 派发的后台智能体，主会话的提问可以先挂起，等页面接上再弹卡。
 *
 * 首句由 worker 以 print 形态自驱，页面要等用户切过来才建 ACP 连接；切走时连接也会断。
 * 按「此刻有没有连接」判定的话，提问工具会被摘掉、或被当成非交互直接拒绝，结果取决于
 * 页面赶没赶上回合开始。挂起的提问留在会话的中断队列里，页面接上后照常收到问题卡。
 *
 * 只认派发方显式声明的 Web UI 产品面（`CODEBUDDY_JOB_SURFACE=web-ui`）：终端起的后台
 * job、第三方宿主派发的 headless job 没有人会回来作答，仍按非交互处理。子代理与队友
 * 会话不在此列，保持原判据。
 */
export declare function canDeferAskUntilWebUiAttaches(session: Session | undefined): boolean;
