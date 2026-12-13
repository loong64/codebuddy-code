import { createRequire as __cr } from 'node:module';const require = __cr(import.meta.url);

// lib/components/session-replay.mjs
import e from "#agent-harness-runtime";
var r = e["component-session-replay"]();
var { selectRewindMessage, createToolInputParser, projectAgentError, projectAgentFailure, projectAgentItemError, readItemUsageMeta, replayWindowStartBytes, hasEarlierReplayWindow, paginateReplayTurnHistory, hasReplayTurnCursor, boundSessionReplayFrom, streamSessionReplay, readPersistedContextUsage, createSessionUsage, indexSubagentTranscript, resolveTranscriptSiblings, AcpSessionFormatter, readReplJournalFileBounded, readSessionReplayFile, acpPromptInput, loadHarnessTeamRuntimeModules, readLocalPromptImage, stageLocalPromptImage, projectAgentItem, projectAgentEvent, CODEBUDDY_HISTORY_WINDOW_META_KEY, projectSessionReplay } = r;
export {
  AcpSessionFormatter,
  CODEBUDDY_HISTORY_WINDOW_META_KEY,
  acpPromptInput,
  boundSessionReplayFrom,
  createSessionUsage,
  createToolInputParser,
  hasEarlierReplayWindow,
  hasReplayTurnCursor,
  indexSubagentTranscript,
  loadHarnessTeamRuntimeModules,
  paginateReplayTurnHistory,
  projectAgentError,
  projectAgentEvent,
  projectAgentFailure,
  projectAgentItem,
  projectAgentItemError,
  projectSessionReplay,
  readItemUsageMeta,
  readLocalPromptImage,
  readPersistedContextUsage,
  readReplJournalFileBounded,
  readSessionReplayFile,
  replayWindowStartBytes,
  resolveTranscriptSiblings,
  selectRewindMessage,
  stageLocalPromptImage,
  streamSessionReplay
};
