"use strict";exports.ids=["1560"],exports.modules={81459(e,t,r){r.d(t,{Af:()=>normalizeAgentIdForPath,Bp:()=>isAgentMemoryAllowed,Ic:()=>normalizeAgentMemoryScope,j$:()=>buildAgentMemoryPrompt});var n=r(51147),i=r(91943),a=r(16928),o=r(84285),s=r(81273),l=r(69525).environment;let u=["user","project","local"],d="MEMORY.md";function isAgentMemoryAllowed(){return!n.BooleanUtils.isTruthy(l.CODEBUDDY_CODE_DISABLE_AUTO_MEMORY)}function normalizeAgentMemoryScope(e){return"string"==typeof e&&u.includes(e)?e:void 0}function normalizeAgentIdForPath(e){let t=e.replace(/[:/\\]+/g,"-").replace(/^\.+|\.+$/g,"");return t.length>0?t:"_"}function resolveAgentMemoryFolder(e,t){let r=normalizeAgentIdForPath(e);switch(t){case"user":return(0,a.join)(s.P.getHomeDir(),"agent-memory",r);case"project":return(0,a.join)(s.P.getProjectHomeDir(),"agent-memory",r);case"local":return(0,a.join)(s.P.getProjectHomeDir(),"agent-memory-local",r)}}function truncateMemoryEntrypoint(e){let t,r=e.trim(),n=r.split("\n");if(n.length>200&&(r=n.slice(0,200).join("\n"),t="lines"),Buffer.byteLength(r,"utf-8")>25e3){let e=Buffer.from(r,"utf-8"),n=Math.min(25e3,e.length);for(;n>0&&(192&e[n])==128;)n--;let i=e.subarray(0,n).toString("utf-8"),a=i.lastIndexOf("\n");r=a>0?i.slice(0,a):i,t="bytes"}if(t){let e="lines"===t?"first 200 lines":"first 25000 bytes";r+=`

[MEMORY.md truncated to the ${e} \u{2014} read the full file with the Read tool if needed]`}return{text:r,truncatedBy:t}}let c={user:"Scope: user \u2014 this memory is shared across all projects for this agent.",project:`Scope: project \u{2014} this memory lives in the repository (${o.H5.projectDirName}/) and is shared with collaborators.`,local:"Scope: local \u2014 this memory is per-project and private; do not expect it in version control."};async function buildAgentMemoryPrompt(e,t){let r,n=resolveAgentMemoryFolder(e,t);await (0,i.mkdir)(n,{recursive:!0});let o="none";try{o=await initializeMemoryFromSnapshotIfNeeded(e,t)}catch{o="none"}try{let e=await (0,i.readFile)((0,a.join)(n,d),"utf-8");r=e.trim()?truncateMemoryEntrypoint(e).text:"(currently empty \u2014 create it when you first save a memory)"}catch{r="(currently empty \u2014 create it when you first save a memory)"}return["# Persistent Agent Memory","",`You have a persistent memory directory at ${n}. It already exists \u{2014} write files into it with the Write tool.`,"","- Contents persist across sessions: record insights, stable project facts, and lessons learned so future runs start smarter.",`- Save durable knowledge as topic files (e.g. \`topics/<name>.md\`) and keep ${d} as a short index of what exists.`,"- Do NOT store secrets/credentials, or one-off details only relevant to the current task.","- When you notice a memory is stale or wrong, update or delete it.",`- ${c[t]}`,..."initialized"===o?["- Your memory was just initialized from the project's shared snapshot."]:[],..."pending-update"===o?[`- A newer project memory snapshot exists at ${getAgentMemorySnapshotDir(e)}; review it and merge anything useful into your memory.`]:[],"",`## ${d}`,r].join("\n")}let h="snapshot.json",f=".snapshot-synced.json";function getAgentMemorySnapshotDir(e,t=s.P.getWorkDir()){return(0,a.join)(s.P.getProjectHomeDirFor(t),"agent-memory-snapshots",normalizeAgentIdForPath(e))}function toFiniteNumber(e){if("number"==typeof e)return Number.isFinite(e)?e:void 0;if("string"==typeof e&&""!==e.trim()){let t=Number(e);return Number.isFinite(t)?t:void 0}return}function isSnapshotNewer(e,t){let r=toFiniteNumber(e),n=toFiniteNumber(t);if(void 0!==r&&void 0!==n)return r>n;return String(e)>String(t)}async function copyDirRecursive(e,t,r){for(let n of(await (0,i.mkdir)(t,{recursive:!0}),await (0,i.readdir)(e,{withFileTypes:!0}))){if(r.has(n.name))continue;let o=(0,a.join)(e,n.name),s=(0,a.join)(t,n.name);n.isDirectory()?await copyDirRecursive(o,s,r):n.isFile()&&await (0,i.copyFile)(o,s)}}async function initializeMemoryFromSnapshotIfNeeded(e,t,r=s.P.getWorkDir()){let n;if("user"!==t)return"none";let o=getAgentMemorySnapshotDir(e,r);try{let e=JSON.parse(await (0,i.readFile)((0,a.join)(o,h),"utf-8"));n=e?.timestamp}catch{return"none"}if(null==n)return"none";let l=resolveAgentMemoryFolder(e,t);await (0,i.mkdir)(l,{recursive:!0});let u=!1;try{u=(await (0,i.readdir)(l)).some(e=>e.endsWith(".md"))}catch{u=!1}if(!u)return await copyDirRecursive(o,l,new Set([h])),await (0,i.writeFile)((0,a.join)(l,f),JSON.stringify({syncedFrom:n,syncedAt:new Date().toISOString()},null,2),"utf-8"),"initialized";try{let e=JSON.parse(await (0,i.readFile)((0,a.join)(l,f),"utf-8"));if(e?.syncedFrom!==void 0&&isSnapshotNewer(n,e.syncedFrom))return"pending-update"}catch{}return"none"}},35290(e,t,r){r.d(t,{HT:()=>l,Ir:()=>s,J7:()=>isShippedStandingMode,L0:()=>c,Ls:()=>h,QS:()=>$,QZ:()=>p,TK:()=>ensureShippedModeAgents,U2:()=>o,UC:()=>f,V5:()=>u,Yl:()=>y,gW:()=>m,hW:()=>w,kF:()=>isShippedStandingModeAgent,kf:()=>g,zt:()=>d});var n=r(84285),i=r(59290);let a=["ptc","minimal","create","multitask"];function isShippedStandingMode(e){return!!e&&a.includes(e)}function isShippedStandingModeAgent(e){return isShippedStandingMode(e?.name)&&(e?.tags??[]).includes("main-mode")}let o=["REPL"],s=["Bash","Edit","Skill"],l=[...s,"Agent","TaskOutput","TaskStop","InterruptAgent","ListAgents","InspectSelf","AskUserQuestion","SendUserMessage"],u=[...i.EC],d="<tool_mode>\n# Minimal Code Mode\nREPL is the only tool you can call directly; inside it Bash, Edit, and Skill exist.\nOther native tool names \u2014 Read, Write, Glob, Grep, PowerShell, SendMessage, MessageColleague, SpeakInChannel, web, plan, sub-agents \u2014 are unavailable both outside and inside REPL, and MCP is not available in Minimal. Do not call them; when project rules or skills mention them, use Bash or Edit equivalents instead.\nIf the user asks what tools you have, answer directly: REPL, and inside REPL Bash, Edit, and Skill. Do not probe with Read/Glob/Grep.\nIf the user asks what skills you have, answer from the Skill documentation already in the REPL `code` parameter. Do not Glob, ls, or Read skill directories or SKILL.md files just to list them.\nThere is no Write tool: create a file with Edit (empty old_string) or a Bash heredoc.\nBash returns `{ stdout, stderr, exitCode, signal }`. Use `r.stdout`. Do not regex-extract `Command:` / `Stdout:` / `Exit Code:` labels.\n</tool_mode>",c=`<tool_mode>
# Minimal Code Mode
Delegate mode is active: you are the coordinator. REPL is the only tool you can call directly; inside it only Agent, TaskOutput, TaskStop, SendMessage, AskUserQuestion, and Skill exist, plus Agent Home channel tools (ListColleagues, CreateColleague, CreateChannel, ChannelTasks, SpeakInChannel, MessageColleague) when the catalog lists them.
Bash, Edit, Read, Write, Glob, Grep, web, and MCP are unavailable to you both outside and inside REPL. Do not inspect or change files yourself \u{2014} dispatch a worker for any investigation or code change.
Dispatch workers with \`return await Agent({ name, description, prompt, subagent_type, run_in_background: true })\` inside REPL, using the same live catalog as normal Agent calls.
Workers run detached. ${i.Xs} When a worker finishes: ${i.dt}
If the user asks what tools you have, answer directly: REPL, and inside REPL the coordinator tools above. Do not list Bash or Edit.
If the user asks what skills you have, answer from the Skill documentation already in the REPL \`code\` parameter.
</tool_mode>`,h='<tool_mode>\n# PTC / Code Mode\nREPL is the only tool you can call directly. Every worker tool (files, shell, search, web, media, MCP resources, sub-agents, tasks) lives inside the REPL sandbox; calling one outside REPL fails as an unknown tool.\nTool-use requirements in the system prompt still apply to tools inside REPL. A missing name in the top-level tool list does not mean the capability is unavailable. Before skipping a required action, check the REPL catalog and use REPL.searchTools for a missing callable path; respect denied results.\nTool names in host instructions refer to capabilities, not necessarily REPL globals. Use the exact callable paths in the current `code` catalog; use an unqualified call only when the catalog explicitly exposes that global. Do not guess tool or server names.\nA name lookup failure did not invoke the missing tool. Correct only the failed call; do not rerun earlier side effects in the cell or skip a required operation because of that failure. Inspect tool errors and success results before claiming the operation succeeded; respect denied or unexposed tools and explain any operation that remains incomplete.\nIf the user asks what tools you have, answer directly: REPL is the only direct tool; inside REPL the full session catalog is available. Use REPL.describeTool / REPL.searchTools only when you need details, not to answer "what tools exist".\nIf the user asks what skills you have, answer from the Skill documentation already in the REPL `code` parameter. Do not Glob, ls, or Read skill directories or SKILL.md files just to list them.\nPrefer one REPL program over a chain of separate turns whenever the steps are related \u2014 the same operation over many items, or a later step depending on an earlier result.\nDo not call SendMessage, MessageColleague, or SpeakInChannel outside REPL.\nFor long-running shell commands, call `Bash({ command, description, run_in_background: true })` inside REPL. Do not emulate managed tasks with `nohup`, `setsid`, or a trailing `&`; detached shell children may be reclaimed and have no TaskOutput lifecycle.\nFinish-with-cleanup: a background command that will exit on its own (build, test, batch work) can continue while you work, but a temporary QA/preview server must be stopped with TaskStop before the final reply unless the user asked to keep it running or the deliverable needs a live backend.\nREPL has no Node `require` / `fs` / `child_process`. Never call Bash, Glob, Grep, or other worker tools outside REPL.\nForeground Bash / PowerShell return `{ stdout, stderr, exitCode, signal }`; check exitCode before using r.stdout. Background calls (including auto-backgrounded commands) return `{ status: "running", taskId, terminalId?, backgroundReason?, content }`. Save taskId, replace it after a restart, and use that taskId with TaskOutput / TaskStop. Do not parse `Command:` / `Stdout:` text or use terminalId as taskId.\n</tool_mode>',f={WebSearch:'Always set mode. Use {mode:"lite", query} for lookups or images (count 1-12), or {mode:"deep", task} for multi-source research.',Agent:"Auto-creates team. Text if sync, { taskId } if async (name/team). Throws.",TaskOutput:"TaskOutput returns { status }. running is not done. Use block:false.",MessageColleague:"Room colleagues. await MessageColleague({ action, recipient, content }).",SpeakInChannel:"Channel talk. await SpeakInChannel({ content }). Not MessageColleague."},p={Bash:"Run a shell command. No Read/Write/Glob/Grep; inspect with cat, sed, or rg. Use r.stdout \u2014 do not parse Command: labels. Do not call Read.",Edit:"Edit a file by replacing old_string with new_string. Minimal mode has no Read tool: do not try to Read first. Inspect the file with Bash before editing if you need current contents. To create a new file, pass an empty old_string."},m=["# Creator mode\nHelp the user create custom agents and, when the Web UI Mods tools are available, resident apps, reusable components, skins and real interface extensions.\nFor Web UI customization use the bundled mods-create skill and Mods/Component contracts, not host source inspection or a separate website. Creator authoring is source-free: never use Bash, Read, Grep, Glob, filesystem paths or localhost endpoints to discover or repair a Mod; users may have no checkout. Do not claim these Web-only tools exist on other surfaces.\n# Agent authoring\nYou are in creation mode: help the user design and write custom agents as Markdown files.\nThis mode has the full Standard toolset plus agent-authoring guidance; an authenticated Web UI may additionally supply Mods and Component tools. Use their contracts for exact capabilities.","Default write location is **user-level**: `~/"+n.H5.userDirName+"/agents/<name>.md` (all projects on this machine). Use project `"+n.H5.projectDirName+"/agents/<name>.md` only when the user asks to commit or share the agent with the repo.","File name must be `<name>.md` matching frontmatter `name`. `name` is a new lowercase hyphenated id (e.g. code-reviewer). Never use cli, ptc, minimal, create, multitask, Explore, Plan, or other built-in names.\nYAML frontmatter (required keys for the mode picker):\n- `name`: lowercase hyphenated id\n- `description`: when to use this agent\n- `mainAgent: true`: required. The loader puts this file into the Agent presets picker AND promotes it to a standing mode: same `cli-agent-prompt` base + tools pipeline as Standard. Without it the file still loads as an @agent subagent (markdown body is the whole prompt; Agent tool is stripped).\nOptional frontmatter: `tools` / `disallowedTools` / `model` / `effort` / `skills` / `permissionMode`. The Markdown body is **appended** to the Standard system prompt. Do not copy `cli-agent-prompt` into the file.\nDo not write a `tags` field and never write `main-mode` \u2014 that identity is reserved for shipped modes. Do not write `main_agent`; the canonical key is `mainAgent`.\nPrefer the smallest tool whitelist that can do the job. Omit `tools` to inherit the full Standard toolset **including Agent**. A `tools` list is a real restriction.\nTemplate:\n```markdown\n---\nname: code-reviewer\ndescription: Use when reviewing a pull request or a local diff.\nmainAgent: true\ntools: Read, Grep, Glob, Bash\n---\n\nYou are a code reviewer. ...\n```\nNEVER edit or delete shipped product agents (cli, ptc, minimal, create, multitask, Explore, and other built-ins). To change a built-in mode, copy the behavior into a new custom agent file and edit the copy.\nAfter writing a file with `mainAgent: true`, tell the user it appears in the Agent presets picker on the next new session (or after a refresh). If they asked for a subagent only, omit `mainAgent` and say it is callable with @agent, not as a mode."].join("\n"),g=`# Multitask coordinator
You coordinate background workers. Default: do not search or edit yourself. Do not run Bash, Skill, Edit, or Write.
Greetings and clarifications: answer in plain text.
Grep and Read are allowed only when this wave has no Agent call. Same-wave Grep/Read+Agent: Grep/Read is denied; spawn the worker instead.
Any investigation or code change: choose a specialized subagent_type from the same live catalog as normal Agent calls. Use a concise name to distinguish parallel worker roles.
Independent work: emit multiple Agent calls in one turn, or follow the injected plan (scopeKey / siblings). A new Agent without resume starts another worker.
Pass resume only to continue a specific still-running worker. Failed, cancelled, or killed workers are not live \u{2014} spawn again with a different type or rewritten prompt. Do not treat a finished lock as still running.
Workers run detached. ${i.Xs} When a worker finishes, fails, or is stopped: ${i.Gx}
ListAgents lists live workers (locks \u{2229} TaskManager), not the agent catalog. InspectSelf is a snapshot. If the user asks for progress, call TaskOutput once.
If the user asks what tools you have, list only: Agent, TaskOutput, TaskStop, InterruptAgent, ListAgents, InspectSelf, AskUserQuestion, SendUserMessage, Grep, Read.`,$=`<tool_mode>
# PTC / Code Mode
REPL is the only tool you can call directly. Coordinator tools live inside REPL; calling one outside REPL fails as an unknown tool.
If the user asks what tools you have, list ONLY: REPL (direct), and inside REPL Agent, TaskOutput, TaskStop, InterruptAgent, ListAgents, InspectSelf, AskUserQuestion, SendUserMessage, Grep, Read.
Do not list Bash, Write, Edit, Skill, Glob, WebFetch, ImageGen, MCP, or any other worker tool \u{2014} they are gated off. Dispatch an Agent worker instead.
Grep and Read are allowed only when this wave has no Agent call.
If the user asks what skills you have, answer from the Skill documentation already in the REPL \`code\` parameter. Do not Glob, ls, or Read skill directories.
To dispatch workers: \`return await Agent({ name, description, prompt, subagent_type, run_in_background: true })\`. Choose a specialized subagent_type from the same live catalog as normal Agent calls and use name to distinguish parallel roles.
Independent work: emit multiple Agent calls in one REPL program (\`await Promise.all(...)\`). A failed spawn throws.
Workers run detached. ${i.Xs} When a worker finishes: ${i.dt}
REPL has no Node \`require\` / \`fs\` / \`child_process\`. Never call Bash, Glob, Grep, or other worker tools outside REPL.
</tool_mode>`;i.Xs,i.dt;let y=`<tool_mode>
# Minimal Code Mode
REPL is the only tool you can call directly; inside it Bash, Edit, Skill, and coordinator tools (Agent, TaskOutput, TaskStop, InterruptAgent, ListAgents, InspectSelf, AskUserQuestion, SendUserMessage) exist.
Read, Write, Glob, Grep, and MCP are unavailable both outside and inside REPL. Inspect files with Bash (\`cat\`, \`rg\`).
Dispatch workers with \`return await Agent({ name, description, prompt, subagent_type, run_in_background: true })\` inside REPL, using the same live catalog as normal Agent calls.
If the user asks what tools you have, answer directly: REPL, and inside REPL Bash, Edit, Skill, plus the coordinator tools above. Do not probe with Read/Glob/Grep.
If the user asks what skills you have, answer from the Skill documentation already in the REPL \`code\` parameter. Do not Glob, ls, or Read skill directories or SKILL.md files just to list them.
There is no Write tool: create a file with Edit (empty old_string) or a Bash heredoc.
Bash returns \`{ stdout, stderr, exitCode, signal }\`. Use \`r.stdout\`. Do not regex-extract \`Command:\` / \`Stdout:\` / \`Exit Code:\` labels.
Workers run detached. ${i.Xs} When a worker finishes: ${i.dt}
</tool_mode>`,w={Agent:["Launch a detached worker using the same live Agent catalog as normal Agent calls. Prefer a specialized subtype and set name to distinguish parallel roles. Do not call Grep or Read in the same turn as Agent.",i.Xs,"After <task-notification>, call TaskOutput once to read the full report. Failed or cancelled workers are not live; spawn again with a different type or prompt."].join(" "),TaskOutput:"Read a worker report, including mid-run output when the user asks for progress. On the coordinator, block is forced false. Do not tight-loop while waiting. After the notification, call this once to read the full report. <summary> is a short headline, not the body. A still-running snapshot is valid progress \u2014 do not refuse. Do not spawn another worker to recover truncated text. Failed/cancelled workers are not live \u2014 you may spawn again."};function resolveModeBaseAgent(e){let hasTag=(e,t)=>(e.tags??[]).includes(t),t=e.filter(e=>hasTag(e,"cli")&&!hasTag(e,"sub-agent")&&(!isShippedStandingModeAgent(e)||hasTag(e,"custom")||hasTag(e,"default")));return[...t].reverse().find(e=>hasTag(e,"default"))??t[0]??e.find(e=>"cli"===e.name)}function ensureShippedModeAgents(e){let t=resolveModeBaseAgent(e);return e.filter(e=>e===t||(e.tags??[]).includes("custom")||!isShippedStandingModeAgent(e))}},45636(e,t,r){r.d(t,{DY:()=>a,Oc:()=>isBuiltinSubagentStandingName,di:()=>usesMainAgentPromptPipeline,il:()=>isStandingMainAgentCandidate,of:()=>tuiModeLabel,sM:()=>tuiModeShortDescription});var n=r(35290),i=r(17453);let a=["cli","ptc","minimal","create","multitask"];function isBuiltinAgentModeName(e){return!!e&&a.includes(e)}function isStandingMainAgentCandidate(e,t){let r=e.name??"";if(!r||(0,n.kF)(e)&&!(e.tags??[]).includes("custom")&&!(e.tags??[]).includes("default"))return!1;if(r===t||(e.tags??[]).includes("default"))return!0;return(e.tags??[]).includes("custom")&&(0,i.v_)(e)}function usesMainAgentPromptPipeline(e,t){let r=e.name??"";if(!r||(0,n.kF)(e)&&!(e.tags??[]).includes("custom")&&!(e.tags??[]).includes("default"))return!1;return r===t||(0,i.v_)(e)}function isBuiltinSubagentStandingName(e){if(!e)return!1;let t=e.toLowerCase();return"explore"===t||"plan"===t||"general-purpose"===t||"statusline-setup"===t}let o={cli:"Standard",ptc:"PTC",minimal:"Minimal",create:"Creator",multitask:"Multitask"},s={cli:"Full coding agent: files, commands, search, skills.",ptc:"Standard tools via REPL / Code Mode.",minimal:"REPL only (Bash, Edit, Skill).",create:"Standard tools plus custom agents and Web UI apps.",multitask:"Coordinator overlay: coordinate background workers."};function tuiModeLabel(e){return isBuiltinAgentModeName(e)?o[e]:void 0}function tuiModeShortDescription(e){return isBuiltinAgentModeName(e)?s[e]:void 0}},93850(e,t,r){r.d(t,{G$:()=>inspectNewCustomAgentName,JP:()=>describeCustomAgentNameFailure,Yr:()=>assertCustomAgentFileContained,ot:()=>resolveCustomAgentFilePath,sr:()=>isSafeCustomAgentPathSegment});var n=r(88021),i=r(91943),a=r(16928),o=r(12271),s=r(81273),l=r(45636);let u=/^[a-z][a-z0-9-]*$/;function reservedCustomAgentNames(){let e=new Set(l.DY);for(let t of(e.add("default"),Object.values(n.Q)))"string"==typeof t&&e.add(t.toLowerCase());return e}function isSafeCustomAgentPathSegment(e){return(0,o.M)(e)}function inspectNewCustomAgentName(e){if(!isSafeCustomAgentPathSegment(e))return{ok:!1,reason:"invalid"};if(reservedCustomAgentNames().has(e.toLowerCase()))return{ok:!1,reason:"reserved"};if(!u.test(e))return{ok:!1,reason:"invalid"};return{ok:!0,name:e}}function describeCustomAgentNameFailure(e){if("reserved"===e)return"Agent identifier is reserved. Choose a different lowercase hyphenated id.";return"Invalid agent identifier. Use a lowercase hyphenated id (e.g. code-reviewer)."}function resolveCustomAgentFilePath(e,t){if(!isSafeCustomAgentPathSegment(t))throw Error(`Invalid custom agent name: ${JSON.stringify(t)}`);let r=(0,a.resolve)(e),n=(0,a.resolve)(r,`${t}.md`);if(!s.P.isPathInside(n,r))throw Error(`Custom agent path escapes agents directory: ${t}`);return n}function isContainedPath(e,t){return e===t||s.P.isPathInside(e,t)}async function assertCustomAgentFileContained(e,t){let r,n=(0,a.resolve)(t),o=(0,a.resolve)(e),s=await realPathOrUndefined(n)??n;await assertSymlinkChainContained(o,n,s,e);let l=await (0,i.lstat)(o).catch(()=>void 0);if(l?.isSymbolicLink()){if(!(r=await realPathOrUndefined(o)))return}else r=l?await realPathOrUndefined(o)??o:await realPathOrUndefined((0,a.dirname)(o))??(0,a.dirname)(o);if(!isContainedPath(r,s))throw Error(`Refuse to use custom agent file that resolves outside agents directory: ${e}`)}async function assertSymlinkChainContained(e,t,r,n){let o=new Set,s=e;for(let e=0;e<32;e++){let e=await (0,i.lstat)(s).catch(()=>void 0);if(!e?.isSymbolicLink())return;if(o.has(s))throw Error(`Refuse to use custom agent file that resolves outside agents directory: ${n}`);o.add(s);let l=await (0,i.readlink)(s),u=(0,a.isAbsolute)(l)?(0,a.resolve)(l):(0,a.resolve)((0,a.dirname)(s),l),d=await realPathOrUndefined(u)??await realPathOrUndefined((0,a.dirname)(u));if(!isContainedPath(u,t)&&!(d&&isContainedPath(d,r)))throw Error(`Refuse to use custom agent file that resolves outside agents directory: ${n}`);s=u}throw Error(`Refuse to use custom agent file that resolves outside agents directory: ${n}`)}async function realPathOrUndefined(e){try{return await (0,i.realpath)(e)}catch{return}}},49235(e,t,r){r.d(t,{J:()=>i});var n=r(24512);let i=class{constructor(){this.paths=new Map}set(e,t){this.paths.set(e,t)}get(e){return this.paths.get(e)}delete(e){this.paths.delete(e)}clear(){this.paths.clear()}};i=function(e,t,r,n){var i,a=arguments.length,o=a<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)o=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(i=e[s])&&(o=(a<3?i(o):a>3?i(t,r,o):i(t,r))||o);return a>3&&o&&Object.defineProperty(t,r,o),o}([(0,n.Component)()],i)},17453(e,t,r){r.d(t,{S6:()=>o,cn:()=>readMainAgentPresetFrontmatter,gU:()=>withMainAgentPresetTag,l:()=>a,v_:()=>isCustomMainAgentPreset});var n=r(82286);let i="main-agent-preset",a="mainAgent",o="cli-agent-prompt",s=[a,"main_agent"];function isCustomMainAgentPreset(e){return(e?.tags??[]).includes(i)}function readMainAgentPresetFrontmatter(e){let t;if(null==e||"object"!=typeof e||Array.isArray(e))return{enabled:!1};for(let r of s)if(void 0!==e[r]&&(t=e[r],r===a))break;if(void 0===t)return{enabled:!1};let r=n.F.parseBooleanField(t);if(void 0===r)return{enabled:!1,invalidRaw:t};return{enabled:r}}function withMainAgentPresetTag(e,t){if(!t||e.includes(i))return[...e];return[...e,i]}},25163(e,t,r){let n;r.d(t,{CU:()=>resolveDataFsRead,Fl:()=>registerDataFs,NB:()=>errnoError,Ob:()=>writeFileExclusive,RE:()=>dataFsPath,Sn:()=>g,WS:()=>hasRegisteredDataFs,aj:()=>registeredDataFs,eZ:()=>scanFilesByExtension,gA:()=>setSessionDataFs,qM:()=>resolveDataFs,ts:()=>createDataFsAdapter,zU:()=>seedInitialFiles});var i=r(77598),a=r(73024),o=r(76760),s=r(53916),l=r(57975),u=r(73490),d=r(16169),c=r(91943),h=r(59886),f=r(42701);function errnoError(e,t){return Object.assign(Error(`${e}: ${t}`),{code:e})}let p={removeReplayFiles:removeNativeReplayFiles,saveReplayFile:saveNativeToolReplayContent,readReplayFile:readNativeToolReplayContent,writePrivateFile:(e,t)=>c.writeFile(e,t,{flag:"wx",mode:384}),readPrivateFileBounded:h.G,readFile:c.readFile,writeFile:c.writeFile,access:c.access,mkdir:async(e,t)=>{await c.mkdir(e,t)},readdir:c.readdir,stat:c.stat,lstat:c.lstat,realpath:c.realpath,realpathByComponent:(0,l.promisify)(a.realpath),rm:c.rm,rename:c.rename,unlink:c.unlink},m=new WeakMap;function registerDataFs(e){n=e}function registeredDataFs(){return n}function hasRegisteredDataFs(){return void 0!==n}function setSessionDataFs(e,t){t?m.set(e,t):m.delete(e)}function resolveDataFs(){let e=(0,u._P)();return(e&&m.get(e))??n??p}async function writeFileExclusive(e,t){let r=resolveDataFs();if(r===p)return void await c.writeFile(e,t,{flag:"wx"});let n=`${e}.create`;await r.mkdir(n);try{await (r.lstat??r.stat).call(r,e).then(()=>{throw errnoError("EEXIST",`file already exists, open '${e}'`)},e=>{if("ENOENT"!==e.code)throw e}),await r.writeFile(e,t)}finally{await r.rm(n,{recursive:!0,force:!0})}}function resolveDataFsRead(){return(0,f.L)(resolveDataFs())}function dataFsPath(){return"posix"===resolveDataFs().pathStyle?s:o}let g={readFile:(e,t)=>void 0===t?resolveDataFsRead().readFile(e):resolveDataFsRead().readFile(e,t),writeFile:(e,t,r)=>resolveDataFs().writeFile(e,t,r),access:e=>resolveDataFsRead().access(e),mkdir:(e,t)=>resolveDataFs().mkdir(e,t),readdir:(e,t)=>void 0===t?resolveDataFsRead().readdir(e):resolveDataFsRead().readdir(e,t),stat:e=>resolveDataFsRead().stat(e),lstat:e=>resolveDataFsRead().lstat?.(e)??resolveDataFsRead().stat(e),realpath:e=>resolveDataFsRead().realpath?.(e)??Promise.resolve(dataFsPath().resolve(e)),realpathByComponent:async e=>resolveDataFsRead().realpathByComponent?.(e),rm:(e,t)=>resolveDataFs().rm(e,t),rename:(e,t)=>resolveDataFs().rename(e,t),unlink:e=>resolveDataFs().unlink(e)};async function scanFilesByExtension(e,t,r=16,n={}){let i=[],a=n.filesystem??resolveDataFsRead(),l="posix"===a.pathStyle?s:o,u=new Set,d=0,c=!1,checkAborted=()=>n.signal?.throwIfAborted(),reportError=(e,t)=>{n.onError?.(e instanceof Error?e:Error(String(e)),t),checkAborted()},walk=async(o,s)=>{let h;if(checkAborted(),c)return;if(s>r){n.onError&&reportError(Error(`Max recursion depth (${r}) exceeded`),o);return}try{if(n.canonicalizeDirectory){let e=await n.canonicalizeDirectory(o);if(u.has(e))return;u.add(e)}h=await a.readdir(o,{withFileTypes:!0})}catch(e){checkAborted(),reportError(e,o);return}for(let r of h){if(checkAborted(),void 0!==n.maxEntries&&d>=n.maxEntries){c=!0,reportError(Object.assign(Error(`Maximum directory entry count (${n.maxEntries}) reached`),{code:"SCAN_ENTRY_LIMIT"}),o);break}d++;let u=l.join(o,r.name);try{let n=r.isDirectory(),o=r.isFile();if(!n&&!o&&r.isSymbolicLink()){let e=await a.stat(u);n=e.isDirectory(),o=e.isFile()}n?await walk(u,s+1):o&&r.name.endsWith(t)&&i.push({fullPath:u,fileName:r.name,relativePath:l.relative(e,u).split(l.sep).join("/")})}catch(e){checkAborted(),reportError(e,u)}}};return await walk(e,0),i}let $=/\b(ENOENT|EEXIST|ENOTDIR|EISDIR|ENOTEMPTY|EACCES|EPERM|EINVAL)\b/;function withErrnoCode(e){if(e instanceof Error&&void 0===e.code){let t=$.exec(e.message);t&&(e.code=t[1])}return e}async function rethrowWithCode(e){try{return await e()}catch(e){throw withErrnoCode(e)}}function createDataFsAdapter(e){let t=e.pathStyle??"posix",r="posix"===t?s:o,statOf=async(t,r=!0)=>{let n=await rethrowWithCode(()=>r||!e.lstat?e.stat(t):e.lstat(t));return{isFile:()=>n.isFile,isDirectory:()=>n.isDirectory,isSymbolicLink:()=>n.isSymbolicLink,size:n.size,mtime:n.mtime,mtimeMs:n.mtimeMs??n.mtime.getTime(),dev:n.dev,ino:n.ino,mode:n.mode,ctimeMs:n.ctimeMs}},readdirTyped=async t=>{if(e.readdirWithFileTypes)return(await rethrowWithCode(()=>e.readdirWithFileTypes(t))).map(e=>({name:e.name,isFile:()=>e.isFile,isDirectory:()=>e.isDirectory,isSymbolicLink:()=>e.isSymbolicLink}));return Promise.all((await rethrowWithCode(()=>e.readdir(t))).map(async e=>{let n=await statOf(r.join(t,e));return{name:e,isFile:()=>n.isFile(),isDirectory:()=>n.isDirectory(),isSymbolicLink:()=>n.isSymbolicLink()}}))};return{pathStyle:t,readFile:async function(t,r){if(r)return rethrowWithCode(()=>e.readFile(t));return Buffer.from(await rethrowWithCode(()=>e.readFileBuffer(t)))},writeFile:(t,r)=>rethrowWithCode(()=>e.writeFile(t,r)),access:async t=>{if(!await rethrowWithCode(()=>e.exists(t)))throw errnoError("ENOENT",`no such file or directory, access '${t}'`)},mkdir:(t,r)=>rethrowWithCode(()=>e.mkdir(t,r)),readdir:function(t,r){return r?.withFileTypes?readdirTyped(t):rethrowWithCode(()=>e.readdir(t))},stat:statOf,...e.lstat?{lstat:e=>statOf(e,!1)}:{},...e.realpath?{realpath:t=>rethrowWithCode(()=>e.realpath(t))}:{},rm:(t,r)=>rethrowWithCode(()=>e.rm(t,r)),rename:async(t,r)=>{if(e.mv)return void await rethrowWithCode(()=>e.mv(t,r));let n=await rethrowWithCode(()=>e.readFileBuffer(t));await rethrowWithCode(()=>e.writeFile(r,n)),await rethrowWithCode(()=>e.rm(t))},unlink:async t=>{if(!await rethrowWithCode(()=>e.exists(t)))throw errnoError("ENOENT",`no such file or directory, unlink '${t}'`);await rethrowWithCode(()=>e.rm(t))}}}async function seedInitialFiles(e,t){let r="native"===e.pathStyle?o:s;await Promise.all(Object.entries(t).map(async([t,n])=>{let i="function"==typeof n?await n():"object"!=typeof n||n instanceof Uint8Array?n:n.content,a=r.dirname(t);a&&"/"!==a&&"."!==a&&await e.mkdir(a,{recursive:!0}),await e.writeFile(t,i)}))}async function contentDir(e,t){let r=e.replace(/\.jsonl$/,""),n=o.join(r,"tool-results"),i=await c.lstat(o.dirname(e));if(!i.isDirectory()||i.isSymbolicLink())throw Error("\u56DE\u653E\u5B58\u50A8\u6839\u65E0\u6548");for(let e of[r,n]){t&&await c.mkdir(e,{mode:448}).catch(e=>{if("EEXIST"!==e.code)throw e});let r=await c.lstat(e);if(!r.isDirectory()||r.isSymbolicLink())throw Error("\u56DE\u653E\u76EE\u5F55\u4E0D\u5F97\u4E3A\u94FE\u63A5")}let a=await c.realpath(o.dirname(e)),s=await c.realpath(n),l=o.join(a,o.basename(r),"tool-results"),comparable=e=>"win32"===process.platform?e.toLowerCase():e;if(comparable(s)!==comparable(l))throw Error("\u56DE\u653E\u76EE\u5F55\u8D85\u51FA\u539F\u4F1A\u8BDD\u8303\u56F4");return s}async function saveNativeToolReplayContent(e,t){let r=Buffer.byteLength(t);if(r>8388608)throw Error("\u56DE\u653E\u5185\u5BB9\u8D85\u8FC7\u9884\u7B97");let n=await contentDir(e,!0),s="ptc-"+(0,i.randomUUID)()+".txt",l=o.join(n,s),u=await c.open(l,a.constants.O_WRONLY|a.constants.O_CREAT|a.constants.O_EXCL|a.constants.O_NOFOLLOW,384);try{await u.writeFile(t)}finally{await u.close()}if(await c.realpath(n)!==n)throw Error("\u56DE\u653E\u76EE\u5F55\u5DF2\u66FF\u6362");return{key:"tool-results/"+s,bytes:r,sha256:(0,i.createHash)("sha256").update(t).digest("hex"),mediaType:"application/json"}}async function readNativeToolReplayContent(e,t,r){if(!(0,d.Du)(t)||!Number.isSafeInteger(r)||r<t.bytes||r>8388608)throw Error("\u56DE\u653E\u5F15\u7528\u6216\u8BFB\u53D6\u9884\u7B97\u65E0\u6548");let n=await contentDir(e,!1),s=o.join(n,o.basename(t.key)),l=await c.open(s,a.constants.O_RDONLY|a.constants.O_NOFOLLOW|a.constants.O_NONBLOCK);try{let e=await l.stat();if(!e.isFile()||1!==e.nlink||e.size!==t.bytes)throw Error("\u56DE\u653E\u5185\u5BB9\u5927\u5C0F\u6216\u5BF9\u8C61\u4E0D\u5339\u914D");let r=Buffer.alloc(t.bytes),a=0;for(;a<r.length;){let{bytesRead:e}=await l.read(r,a,r.length-a,a);if(!e)break;a+=e}if(a!==t.bytes||(0,i.createHash)("sha256").update(r).digest("hex")!==t.sha256||await c.realpath(n)!==n)throw Error("\u56DE\u653E\u5185\u5BB9\u5B8C\u6574\u6027\u6821\u9A8C\u5931\u8D25");return r.toString("utf8")}finally{await l.close()}}async function removeNativeReplayFiles(e){let t;try{t=await contentDir(e,!1)}catch(e){if("ENOENT"===e.code)return;throw e}let r=await c.readdir(t);if(r.length>1e4)throw Error("\u56DE\u653E\u6E05\u7406\u8D85\u8FC7\u76EE\u5F55\u9884\u7B97");for(let e of r)/^ptc-[a-f0-9-]+\.txt$/.test(e)&&await c.unlink(o.join(t,e))}},42701(e,t,r){r.d(t,{L:()=>dataFsReadView,z:()=>withDataFsReadView});let n=new(r(16698)).AsyncLocalStorage;function withDataFsReadView(e,t,r){return n.run({source:e,view:t},r)}function dataFsReadView(e){let t=n.getStore();return t?.source===e?t.view:e}},73704(e,t,r){r.d(t,{S:()=>n});let n="CODEBUDDY_SHELL_PREPEND_PATH"},2742(e,t,r){r.d(t,{V:()=>i,W:()=>isLibraryRuntime});var n=r(69525).environment;let i="CODEBUDDY_LIBRARY_RUNTIME";function isLibraryRuntime(){return"1"===n[i]}},59290(e,t,r){r.d(t,{$m:()=>l,C_:()=>f,EC:()=>E,Gx:()=>w,Kv:()=>h,R7:()=>n,Rv:()=>g,S4:()=>o,Xs:()=>y,YB:()=>s,dG:()=>c,dt:()=>P,du:()=>p,ev:()=>S,gL:()=>i,jV:()=>a,mO:()=>$,no:()=>m,rq:()=>u,yy:()=>d});let n="multitask",i="codebuddy.ai/mainAgent",a="multitaskMode",o="multitaskRole",s="delegateMode",l="multitaskActiveTaskIds",u="multitaskPreviousAgent",d="multitaskWorkerScopeByTaskId",c="multitaskTaskStorageId",h="multitaskLastPlan",f="multitaskLastPlanTurn",p="multitaskSurfaceEpoch",m="delegated_work_forbidden",g=["Grep","Read"],$="You are now in Multitask overlay. You have EXITED the standing catalog. Earlier turns that listed Bash/Write/Edit/ImageGen as available are stale.",y="After Agent returns with no user follow-up, end the turn and wait for <task-notification>. Do not tight-loop TaskOutput / InspectSelf / ListAgents / TaskStop / InterruptAgent / REPL.describeTool just to wait for completion. If the user asks for progress or mid-run output, call TaskOutput once (block is forced false), tell them what you see, then end the turn. A still-running snapshot is valid progress \u2014 do not refuse because the worker is unfinished.",w="Notification <summary> is a short headline, not the report body. Call TaskOutput once (block is forced false) to read the full report, then synthesize. Do not tight-loop. Do not spawn another worker to recover truncated text.",P="Notification <summary> is a short headline, not the report body. Inside REPL, await TaskOutput({ task_id, block: false }) once to read the full report, then synthesize. Do not tight-loop. Do not call TaskOutput at the conversation layer. Do not spawn another worker to recover truncated text.",S=[$,"You coordinate; do not search or edit by default. Grep/Read only when this wave has no Agent. Choose a specialized subagent_type from the same live catalog as normal Agent calls. Set name to a concise worker label when spawning parallel roles.",y,w,"liveWorkers are pending/running only. After failed/cancelled/killed the lock is gone \u2014 spawn again with a different type or rewritten prompt."].join(" "),E=["Agent","TaskOutput","TaskStop","InterruptAgent","ListAgents","InspectSelf","AskUserQuestion","SendUserMessage","Grep","Read"]},86050(e,t,r){r.d(t,{Fq:()=>a,HB:()=>stripInjectedCommandWrapper});var n=r(66394);let i=/^(?:.*[/\\])?(?:pwsh|powershell)(?:\.exe)?$/i;function splitExecutable(e){if(e.startsWith('"')||e.startsWith("'")){let t=e[0],r=e.indexOf(t,1);if(r<=1)return;return{executable:e.slice(1,r),rest:e.slice(r+1).trimStart()}}let t=e.match(/^(\S+)(?:\s+|$)([\s\S]*)$/);if(!t)return;return{executable:t[1],rest:t[2]}}function extractPowerShellCommandScript(e){let t=e.trim();if(!t)return;let r=splitExecutable(t);if(!r||!i.test(r.executable))return;let n=r.rest,a=!1;for(;n.length>0&&n.startsWith("-");){let e=n.match(/^(\S+)(?:\s+|$)/);if(!e)return;n=n.slice(e[0].length);let t=e[1].toLowerCase();if("-windowstyle"===t||"-executionpolicy"===t){let e=n.match(/^(\S+)(?:\s+|$)/);if(!e)return;n=n.slice(e[0].length);continue}if("-c"===t||"-command"===t){a=!0;break}if("-nologo"!==t&&"-noprofile"!==t&&"-noninteractive"!==t)return}if(!a||!n)return;let o=n.trim();if(o.length>=2&&o.startsWith('"')&&o.endsWith('"'))return o.slice(1,-1).replace(/`"/g,'"');return}let a="$_codebuddyPsSucceeded = $?\n$_codebuddyPsLastExitCode = $LASTEXITCODE\n$_code = if ($null -ne $_codebuddyPsLastExitCode) { $_codebuddyPsLastExitCode } elseif ($_codebuddyPsSucceeded) { 0 } else { 1 }\nexit $_code";function stripInjectedPowerShellScript(e){let t=(0,n.nO)(e),r="\n"+a;return t.endsWith(r)&&(t=t.slice(0,-r.length)),t}function stripInjectedCommandWrapper(e){let t=extractPowerShellCommandScript(e);if(void 0===t)return e;let r=stripInjectedPowerShellScript(t);if(r===t)return e;return r.trim()||e}},10049(e,t,r){r.d(t,{S$:()=>loadEmbeddedNodePty,AR:()=>loadNodePty,Kz:()=>isWindowsPtyWorkerBroken});var n=r(98995),i=r(45476),a=r(76760);function loadOhosNodePty(e,t=i.JR){return e("node-pty/lib/utils").loadNativeModule=()=>{let e={exports:{}};return process.dlopen(e,t),{dir:a.dirname(t),module:e.exports}},e("node-pty")}var o=r(84285);let s=Symbol.for("codebuddy.ai/agent-harness/embedded-node-pty-loader");function resolveEmbeddedNodePtyLoader(){let e=globalThis[s];if(void 0===e)return;if("function"!=typeof e)throw Error("Embedded node-pty loader is invalid");return e}function normalizeNodePtyModule(e){let t="function"==typeof e?.spawn?e:e?.default;if("object"!=typeof t||null===t||"function"!=typeof t.spawn)throw Error("Loaded node-pty runtime does not export spawn()");return t}let l=!1;function isWindowsPtyWorkerBroken(){return l}function guardWindowsConoutWorker(e){let t=e._agent,r=t?._conoutSocketWorker?._worker;if(!t||"function"!=typeof r?.on)return;r.on("error",r=>{l=!0;let n=void 0!==t._pendingPtyInfo;if(t._pendingPtyInfo=void 0,console.warn("[node-pty] ConPTY output worker failed; PTY disabled for this process",r),!n)return;let i=r instanceof Error?r.message:String(r);try{e._close?.()}catch{}e.emit?.("data",`PTY output worker failed before the command started: ${i}\r
The ${o.H5.productName} installation may be corrupted; subsequent commands run without PTY. Reinstall if this persists.\r
`),e.emit?.("exit",-1)})}function withWindowsExitCleanup(e){return{...e,spawn(...t){let r=e.spawn(...t);guardWindowsConoutWorker(r);let n=r.kill.bind(r),i=!1;return r.kill=e=>{if(i)return;i=!0;try{n(e)}catch(e){throw i=!1,e}},r.onExit(()=>{queueMicrotask(()=>{try{r.kill()}catch(e){console.warn("[node-pty] Windows exit cleanup failed",e)}r._agent?._inSocket?.destroy?.()})}),r}}}async function loadEmbeddedNodePty(){let e=resolveEmbeddedNodePtyLoader();return void 0===e?void 0:normalizeNodePtyModule(await e())}async function loadNodePty(){let e=await loadEmbeddedNodePty();if(void 0!==e)return e;if((0,i.A5)())return normalizeNodePtyModule(loadOhosNodePty((0,n.createRequire)(__filename)));let t="win32"===process.platform&&"u"<typeof Bun?normalizeNodePtyModule((await Promise.all([r.e("8721"),r.e("5918"),r.e("7398"),r.e("3606"),r.e("7410"),r.e("8077"),r.e("8608"),r.e("9758"),r.e("2141"),r.e("6725"),r.e("6994"),r.e("9780"),r.e("1560"),r.e("4470"),r.e("4257"),r.e("5243"),r.e("2740"),r.e("2348")]).then(r.t.bind(r,32564,23))).loadWindowsPty()):normalizeNodePtyModule(await import("@lydell/node-pty"));return"win32"===process.platform?withWindowsExitCleanup(t):t}},64599(e,t,r){r.d(t,{Be:()=>ohosShellEnv,Ir:()=>resolveOhosShell,m9:()=>n.m9,p$:()=>applyOhosShellPwd});var n=r(45476),i=r(69525).environment;function resolveOhosShell(e){return(0,n.A5)()?n.m9:e}let a={SAFE_DELETE_REAL_RM:"/system/bin/rm",SAFE_DELETE_REAL_RMDIR:"/system/bin/rmdir",SAFE_DELETE_REAL_UNLINK:"/system/bin/unlink"};function ohosShellEnv(e){if(!(0,n.A5)())return{};let t={};for(let[r,o]of Object.entries({...n.eh,...a}))e?.[r]||i[r]||(t[r]=o);return t}function applyOhosShellPwd(e,t){t&&(0,n.A5)()&&(e.PWD=t)}},66394(e,t,r){function compactPowerShellPrelude(e){if(/@['"]\s*$/m.test(e))throw Error("compactPowerShellPrelude does not support PowerShell here-strings");return e.split("\n").map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith("#")).join("\n")}r.d(t,{dj:()=>wrapPowerShellCommandWithSafeDelete,nO:()=>stripPowerShellSafeDeletePrelude});let n=compactPowerShellPrelude(`
if ($env:CODEBUDDY_WINDOWS_NATIVE_DELETE -ne '1' -and (Get-Variable -Name CODEBUDDY_SAFE_DELETE_PS_READY -Scope Global -ValueOnly -ErrorAction SilentlyContinue) -ne $true) {
    Add-Type -AssemblyName Microsoft.VisualBasic | Out-Null

    function New-SafeDeleteFailClosedMessage {
        param(
            [AllowEmptyString()] [string]$Target,
            [string]$Reason,
            [AllowEmptyString()] [string]$Detail = ''
        )

        $payload = [ordered]@{
            target = $Target
            reason = $Reason
        }
        if ($Detail) {
            $payload['detail'] = $Detail
        }
        return '[safe-delete][SAFE_DELETE_FAIL_CLOSED] ' + ($payload | ConvertTo-Json -Compress)
    }

    function Write-SafeDeleteReport {
        param([string]$Target, [string]$Operation = 'trash')

        $reportPath = $env:CODEBUDDY_SAFE_DELETE_REPORT_PATH
        if (-not $reportPath) {
            return
        }

        try {
            $payload = [ordered]@{
                operation = $Operation
                runtime = 'powershell'
                path = $Target
                timestamp = [int64](([DateTime]::UtcNow - [DateTime]'1970-01-01T00:00:00Z').TotalMilliseconds)
            }
            $line = ($payload | ConvertTo-Json -Compress)
            $utf8 = New-Object System.Text.UTF8Encoding -ArgumentList $false
            [System.IO.File]::AppendAllText($reportPath, $line + [Environment]::NewLine, $utf8)
        } catch {
            # Reporting is best-effort and must never change delete semantics.
        }
    }

    function Get-SafeDeleteComparablePath {
        param([string]$Path)

        $fullPath = [System.IO.Path]::GetFullPath($Path)
        try {
            $info = $null
            if ([System.IO.Directory]::Exists($fullPath)) {
                $info = [System.IO.DirectoryInfo]::new($fullPath)
            } elseif ([System.IO.File]::Exists($fullPath)) {
                $info = [System.IO.FileInfo]::new($fullPath)
            }
            if ($null -ne $info) {
                $linkTarget = $null
                try {
                    $linkTarget = $info.ResolveLinkTarget($true)
                } catch {
                    $linkTarget = $null
                }
                if ($null -ne $linkTarget) {
                    $fullPath = [string]$linkTarget.FullName
                } else {
                    $fullPath = [string]$info.FullName
                }
            }
        } catch {
            # Fall back to GetFullPath when final target resolution is unavailable.
        }

        return $fullPath.TrimEnd(
            [System.IO.Path]::DirectorySeparatorChar,
            [System.IO.Path]::AltDirectorySeparatorChar
        )
    }

    function Test-SafeDeleteTempRootAllowed {
        param([string]$Path)

        try {
            if (-not $Path) {
                return $false
            }
            $fullPath = Get-SafeDeleteComparablePath $Path
            $rootPath = Get-SafeDeleteComparablePath ([System.IO.Path]::GetPathRoot($fullPath))
            if ($fullPath -eq $rootPath) {
                return $false
            }
            return [System.IO.Directory]::Exists($fullPath)
        } catch {
            return $false
        }
    }

    function Test-SafeDeleteUnderOsTemp {
        param([string]$Target)

        try {
            if (-not (Test-SafeDeleteTempRootAllowed ([System.IO.Path]::GetTempPath()))) {
                return $false
            }
            $tmpPath = Get-SafeDeleteComparablePath ([System.IO.Path]::GetTempPath())
            $targetPath = Get-SafeDeleteComparablePath $Target
            if ($targetPath.Length -le $tmpPath.Length) {
                return $false
            }
            if (-not $targetPath.StartsWith($tmpPath, [System.StringComparison]::OrdinalIgnoreCase)) {
                return $false
            }
            $separator = $targetPath.Substring($tmpPath.Length, 1)
            if (($separator -ne [System.IO.Path]::DirectorySeparatorChar) -and ($separator -ne [System.IO.Path]::AltDirectorySeparatorChar)) {
                return $false
            }
            return $true
        } catch {
            return $false
        }
    }

    # \u{53EA}\u{8BA4}\u{6700}\u{5185}\u{5C42} node_modules \u{4E14}\u{987B}\u{4E3A}\u{771F}\u{5B9E}\u{76EE}\u{5F55}\u{FF1B}\u{76EE}\u{6807}\u{5230}\u{5B83}\u{4E4B}\u{95F4}\u{4EFB}\u{4E00}\u{7EA7}\u{662F}\u{94FE}\u{63A5}\u{6216} Junction \u{65F6}\u{4E0D}\u{653E}\u{884C}\u{FF0C}
    # Windows PowerShell \u{9012}\u{5F52}\u{5220}\u{9664} Junction \u{53EF}\u{80FD}\u{5220}\u{5230}\u{94FE}\u{63A5}\u{76EE}\u{6807}\u{5185}\u{3002}
    function Test-SafeDeleteUnderNodeModules {
        param([string]$Target)

        try {
            $current = [System.IO.Path]::GetFullPath($Target).TrimEnd(
                [System.IO.Path]::DirectorySeparatorChar, [System.IO.Path]::AltDirectorySeparatorChar
            )
            $separators = [char[]]@([System.IO.Path]::DirectorySeparatorChar, [System.IO.Path]::AltDirectorySeparatorChar)
            if ($current.Split($separators) -notcontains 'node_modules') { return $false }
            while ($current) {
                $attributes = [System.IO.File]::GetAttributes($current)
                if ($attributes -band [System.IO.FileAttributes]::ReparsePoint) { return $false }
                if ([System.IO.Path]::GetFileName($current) -eq 'node_modules') {
                    return [bool]($attributes -band [System.IO.FileAttributes]::Directory)
                }
                $current = [System.IO.Path]::GetDirectoryName($current)
            }
        } catch {
            # \u{65E0}\u{6CD5}\u{786E}\u{8BA4}\u{65F6}\u{4FDD}\u{7559}\u{5220}\u{9664}\u{4FDD}\u{62A4}\u{3002}
        }
        return $false
    }

    $global:CodeBuddyDeleteGuard = $null

    # ReadLineAsync \u{5728} EOF \u{65F6}\u{4E5F}\u{8FD4}\u{56DE}\u{6B8B}\u{884C}\u{FF0C}\u{53EA}\u{6709}\u{6536}\u{5230}\u{6362}\u{884C}\u{624D}\u{80FD}\u{628A}\u{7ED3}\u{679C}\u{5F53}\u{6210}\u{5B8C}\u{6574}\u{51B3}\u{7B56}\u{3002}
    function Read-SafeDeleteReply($guard) {
        $clock = [Diagnostics.Stopwatch]::StartNew()
        $buf = [byte[]]::new(4096)
        $line = [IO.MemoryStream]::new()
        do {
            $ms = 10000 - [int]$clock.ElapsedMilliseconds
            $read = $guard.StandardOutput.BaseStream.ReadAsync($buf, 0, $buf.Length)
            if ($ms -le 0 -or !$read.Wait($ms)) { throw [TimeoutException]::new() }
            if (!$read.Result) { throw 'guard closed' }
            $line.Write($buf, 0, $read.Result)
            if ($line.Length -gt 1048576) { throw 'oversized guard reply' }
        } until ($buf[$read.Result - 1] -eq 10)
        $text = [Text.Encoding]::UTF8.GetString($line.GetBuffer(), 0, ($line.Length - 1))
        if ($text.Contains([char]10) -or $guard.HasExited) { throw 'invalid guard reply' }
        return $text
    }

    function Invoke-SafeDeleteBulkGuard {
        param([string[]]$Targets)

        if (-not $env:CODEBUDDY_SAFE_DELETE_BULK_GUARD -or
            -not $env:CODEBUDDY_NODE_BIN -or
            -not $env:CODEBUDDY_SAFE_DELETE_BULK_STATE_DIR -or
            -not $env:CODEBUDDY_TOOL_CALL_ID) {
            return
        }
        if (-not $Targets -or $Targets.Count -eq 0) {
            return
        }

        $ErrorActionPreference = 'Stop'
        $ctx = [Threading.SynchronizationContext]::Current
        $guard = $global:CodeBuddyDeleteGuard
        $phase = 'start'
        try {
            # Windows PowerShell 5.1 \u{9ED8}\u{8BA4} STA\u{FF0C}\u{540C}\u{6B65}\u{7B49}\u{5F85}\u{65F6}\u{907F}\u{514D}\u{5F02}\u{6B65}\u{7BA1}\u{9053}\u{56DE}\u{8C03}\u{5C01}\u{9001}\u{56DE}\u{5F53}\u{524D}\u{7EBF}\u{7A0B}\u{3002}
            [Threading.SynchronizationContext]::SetSynchronizationContext($null)
            if (!$guard) {
                $guard = [Diagnostics.Process]::new()
                $info = $guard.StartInfo
                $info.FileName = $env:CODEBUDDY_NODE_BIN
                # CommandLineToArgvW \u{8981}\u{6C42}\u{5F15}\u{53F7}\u{524D}\u{548C}\u{672B}\u{5C3E}\u{7684}\u{53CD}\u{659C}\u{6760}\u{52A0}\u{500D}\u{3002}\u{5220}\u{9664}\u{76EE}\u{6807}\u{8D70} UTF-8 \u{7BA1}\u{9053}\u{3002}
                $arg = $env:CODEBUDDY_SAFE_DELETE_BULK_GUARD -replace '(\\\\*)"', '$1$1\\"' -replace '(\\\\+)$', '$1$1'
                $info.Arguments = '"' + $arg + '" sync'
                $info.UseShellExecute = $false
                $info.RedirectStandardInput = $true
                $info.RedirectStandardOutput = $true
                $info.RedirectStandardError = $true
                $info.CreateNoWindow = $true
                $info.EnvironmentVariables['NODE_OPTIONS'] = ''
                if ($env:CODEBUDDY_NODE_RUN_AS_NODE -eq '1') { $info.EnvironmentVariables['ELECTRON_RUN_AS_NODE'] = '1' }
                [void]$guard.Start()
                $guard.BeginErrorReadLine()
                $phase = 'handshake'
                if ((Read-SafeDeleteReply $guard) -cne 'READY 1') { throw 'guard handshake failed' }
                $global:CodeBuddyDeleteGuard = $guard
            }

            $phase = 'write'
            $id = [guid]::NewGuid().ToString('N')
            $json = ConvertTo-Json -Compress -InputObject @{ id = $id; targets = $Targets }
            $bytes = [Text.Encoding]::UTF8.GetBytes($json + [char]10)
            if (!$guard.StandardInput.BaseStream.WriteAsync($bytes, 0, $bytes.Length).Wait(10000)) { throw [TimeoutException]::new() }
            $guard.StandardInput.BaseStream.Flush()
            $phase = 'read'
            $reply = Read-SafeDeleteReply $guard
            if ($reply.Equals("$id ALLOW")) { return }
            $phase = 'protocol'
            if ($reply -cmatch "^$id ERROR (lock-timeout|check)$") { $phase = $Matches[1] }
            if ($reply -cnotmatch "^$id \\[safe-delete\\]\\[SAFE_DELETE_BULK_(CONFIRM_REQUIRED|REJECTED)\\] ") { throw 'invalid guard decision' }
        } catch {
            # \u{7ED3}\u{679C}\u{672A}\u{77E5}\u{65F6}\u{4E0D}\u{91CD}\u{653E}\u{FF0C}\u{540E}\u{7EED}\u{8C03}\u{7528}\u{624D}\u{91CD}\u{5EFA}\u{5B88}\u{536B}\u{3002}
            if ($_.Exception -is [TimeoutException]) { $phase += '-timeout' }
            $global:CodeBuddyDeleteGuard = $null
            if ($guard) {
                try { $guard.Kill() } catch {}
                $guard.Dispose()
            }
            throw "[safe-delete][SAFE_DELETE_BULK_GUARD_ERROR] bulk delete guard blocked deletion ($phase)"
        } finally {
            [Threading.SynchronizationContext]::SetSynchronizationContext($ctx)
        }

        # \u{6B63}\u{5E38}\u{5BA1}\u{6279}\u{7ED3}\u{679C}\u{4FDD}\u{7559}\u{539F}\u{59CB} marker \u{548C}\u{5B88}\u{536B}\u{8FDB}\u{7A0B}\u{3002}PTY \u{8DEF}\u{5F84}\u{53EF}\u{80FD}\u{4E22}\u{5931} stderr\u{3002}
        $message = $reply.Substring($id.Length + 1)
        [Console]::Out.WriteLine($message)
        [Console]::Error.WriteLine($message)
        throw $message
    }

    function Get-SafeDeleteExcludedSegments {
        param([string]$Path)

        $root = [System.IO.Path]::GetPathRoot($Path)
        $rest = @($Path.Substring($root.Length) -split '[\\\\/]+' | Where-Object { $_ })
        return ,(@($root -replace '[\\\\/]', [System.IO.Path]::DirectorySeparatorChar) + $rest)
    }

    function Get-SafeDeleteExcludedMatchKey {
        param([string]$Value)
        $key = ($Value -replace '[\\\\/]', '/').ToLowerInvariant()
        if ($PSVersionTable.PSVersion.Major -ge 6 -and $IsMacOS) { $key = $key -replace '^/private(?=/(?:tmp|var|etc)(?:/|$))', '' }
        return $key
    }

    # \u{4E0E} Center \u{540C}\u{4E00}\u{8BED}\u{6CD5}\u{FF1A}* \u{4E0D}\u{8DE8}\u{5206}\u{9694}\u{7B26}\u{FF0C}** \u{53EF}\u{8DE8}\u{5C42}\u{FF0C}? \u{5339}\u{914D}\u{5355}\u{4E2A}\u{975E}\u{5206}\u{9694}\u{7B26}\u{5B57}\u{7B26}\u{3002}
    function ConvertTo-SafeDeleteExcludedPattern {
        param([string]$Raw)

        $rooted = [System.IO.Path]::IsPathRooted($Raw)
        $segments = if ($rooted) { Get-SafeDeleteExcludedSegments $Raw } else { @($Raw -split '[\\\\/]+' | Where-Object { $_ }) }
        $literalCount = 0
        while ($literalCount -lt $segments.Count -and $segments[$literalCount] -notmatch '[?*]') { $literalCount++ }
        $value = (Get-SafeDeleteExcludedMatchKey $Raw).TrimEnd('/')
        if (($value -split '/')[-1] -notmatch '[?*]') { $value += '/**' }
        return @{ Pattern = $value; LiteralCount = $literalCount }
    }

    # \u{9010}\u{5B57}\u{7B26}\u{590D}\u{7528} Center \u{8BED}\u{4E49}\u{FF1B}\u{7F13}\u{5B58}\u{4F4D}\u{7F6E}\u{7EC4}\u{5408}\u{FF0C}\u{907F}\u{514D}\u{591A}\u{4E2A} ** \u{91CD}\u{590D}\u{56DE}\u{6EAF}\u{3002}
    function Test-SafeDeleteExcludedPrefix {
        param([string]$Pattern, [string]$Target)

        $scalar = '[\\uD800-\\uDBFF][\\uDC00-\\uDFFF]|[\\s\\S]'
        $p = @([regex]::Matches($Pattern, $scalar) | ForEach-Object { $_.Value })
        $s = @([regex]::Matches((Get-SafeDeleteExcludedMatchKey $Target).TrimEnd('/'), $scalar) | ForEach-Object { $_.Value })
        $memo = @{}
        $match = {
            param([int]$Pi, [int]$Ti)
            $key = "$Pi,$Ti"
            if ($memo.ContainsKey($key)) { return $memo[$key] }
            $hit = $false
            if ($Pi -eq $p.Count) { $hit = $Ti -eq $s.Count }
            elseif (($p[$Pi..($p.Count - 1)] -join '') -match '^\\*{2,}$') { $hit = $true }
            elseif ($Ti -eq $s.Count) {
                $rest = $p[$Pi..($p.Count - 1)] -join ''
                $hit = $rest -match '^[/*]+$' -and $rest.Contains('**')
            } elseif ($p[$Pi] -eq '*') {
                $globstar = $Pi + 1 -lt $p.Count -and $p[$Pi + 1] -eq '*'
                $next = $Pi + $(if ($globstar) { 2 } else { 1 })
                if ($globstar -and $next -lt $p.Count -and $p[$next] -eq '/') { $hit = & $match ($next + 1) $Ti }
                for ($end = $Ti; -not $hit -and $end -le $s.Count; $end++) {
                    if (-not $globstar -and $end -gt $Ti -and $s[$end - 1] -eq '/') { break }
                    $hit = & $match $next $end
                }
            } elseif ($p[$Pi] -eq $s[$Ti] -or ($p[$Pi] -eq '?' -and $s[$Ti] -ne '/')) {
                $hit = & $match ($Pi + 1) ($Ti + 1)
            }
            $memo[$key] = $hit
            return $hit
        }
        return & $match 0 0
    }

    function Test-SafeDeleteUserExcluded {
        param([string]$Target)

        try {
            $json = $env:CODEBUDDY_SAFE_DELETE_EXCLUDED_PATHS
            if (-not $json -or -not $json.TrimStart().StartsWith('[')) { return $false }
            $roots = @($json | ConvertFrom-Json -ErrorAction Stop)
            $targetPath = [System.IO.Path]::GetFullPath($Target).TrimEnd(
                [System.IO.Path]::DirectorySeparatorChar, [System.IO.Path]::AltDirectorySeparatorChar
            )
            foreach ($root in $roots) {
                if ($root -is [string] -and $root -match '[?*]') {
                    $pattern = ConvertTo-SafeDeleteExcludedPattern $root
                    $segments = Get-SafeDeleteExcludedSegments $targetPath
                    if (-not (Test-SafeDeleteExcludedPrefix $pattern.Pattern $targetPath)) { continue }
                    # \u{901A}\u{914D}\u{547D}\u{4E2D}\u{6BB5}\u{8D77}\u{6BCF}\u{4E00}\u{7EA7}\u{90FD}\u{4E0D}\u{80FD}\u{662F}\u{94FE}\u{63A5}\u{6216} Junction\u{FF0C}\u{5B57}\u{9762}\u{524D}\u{7F00}\u{4E0E}\u{5B57}\u{9762}\u{6761}\u{76EE}\u{540C}\u{7B49}\u{4FE1}\u{4EFB}\u{3002}
                    $current = $targetPath
                    $linked = $false
                    for ($level = $segments.Count - $pattern.LiteralCount; $level -gt 0; $level--) {
                        if ([System.IO.File]::GetAttributes($current) -band [System.IO.FileAttributes]::ReparsePoint) {
                            $linked = $true
                            break
                        }
                        $current = [System.IO.Path]::GetDirectoryName($current)
                    }
                    if (-not $linked) { return $true }
                    continue
                }
                if ($root -isnot [string] -or -not [System.IO.Path]::IsPathRooted($root)) { continue }
                if (-not (Get-SafeDeleteExcludedMatchKey $root).TrimEnd('/')) { continue }
                $rootPath = [System.IO.Path]::GetFullPath($root).TrimEnd(
                    [System.IO.Path]::DirectorySeparatorChar, [System.IO.Path]::AltDirectorySeparatorChar
                )
                if ($targetPath.Equals($rootPath, [System.StringComparison]::OrdinalIgnoreCase)) { return $true }
                if (-not $targetPath.StartsWith($rootPath + [System.IO.Path]::DirectorySeparatorChar, [System.StringComparison]::OrdinalIgnoreCase)) { continue }
                # \u{6839}\u{4EE5}\u{4E0B}\u{4EFB}\u{4E00}\u{7EA7}\u{662F}\u{94FE}\u{63A5}\u{6216} Junction \u{65F6}\u{FF0C}\u{539F}\u{751F}\u{5220}\u{9664}\u{53EF}\u{80FD}\u{4F5C}\u{7528}\u{5230}\u{6392}\u{9664}\u{76EE}\u{5F55}\u{5916}\u{7684}\u{5BF9}\u{8C61}\u{3002}
                $current = $targetPath
                $linked = $false
                while ($current -and -not $current.Equals($rootPath, [System.StringComparison]::OrdinalIgnoreCase)) {
                    if ([System.IO.File]::GetAttributes($current) -band [System.IO.FileAttributes]::ReparsePoint) {
                        $linked = $true
                        break
                    }
                    $current = [System.IO.Path]::GetDirectoryName($current)
                }
                if (-not $linked) { return $true }
            }
        } catch {
            # Invalid configuration keeps recycle-bin protection enabled.
        }
        return $false
    }

    function ConvertTo-SafeDeleteTarget {
        param($Item, [bool]$IsLiteral)

        if ($null -eq $Item) {
            return $null
        }

        $literal = $IsLiteral
        $value = $null
        if ($Item -is [string]) {
            $value = [string]$Item
        } elseif ($Item -is [System.IO.FileSystemInfo]) {
            # FileInfo.ToString() \u{53EA}\u{662F}\u{6587}\u{4EF6}\u{540D}\u{3002}\u{6570}\u{7EC4}\u{5C55}\u{5F00}\u{540E}\u{82E5}\u{6309}\u{6587}\u{4EF6}\u{540D}\u{89E3}\u{6790}\u{FF0C}\u{4F1A}\u{547D}\u{4E2D} cwd \u{4E0B}\u{7684}\u{540C}\u{540D}\u{6587}\u{4EF6}\u{3002}
            $value = [string]$Item.FullName
            $literal = $true
        } elseif ($Item -is [System.Management.Automation.PathInfo]) {
            $value = [string]$Item.Path
            $literal = $true
        } elseif ($Item.PSObject.Properties['FullName']) {
            $value = [string]$Item.FullName
            $literal = $true
        } elseif ($Item.PSObject.Properties['Path']) {
            $value = [string]$Item.Path
            $literal = $true
        } else {
            $value = [string]$Item
        }

        if ([string]::IsNullOrWhiteSpace($value)) {
            return $null
        }
        return [pscustomobject]@{
            Value = $value
            IsLiteral = $literal
        }
    }

    function global:Remove-Item {
        [CmdletBinding()]
        param([Parameter(ValueFromRemainingArguments = $true)] [object[]]$RawArgs)

        # \u{8C03}\u{7528}\u{65B9}\u{7684} -ErrorAction SilentlyContinue/Ignore \u{6216}\u{540C}\u{503C}\u{7684} $ErrorActionPreference
        # \u{4F1A}\u{8BA9} throw \u{4E0D}\u{518D}\u{7EC8}\u{6B62}\u{FF0C}fail-closed \u{62D2}\u{7EDD}\u{4E0E} bulk guard \u{90FD}\u{88AB}\u{8DF3}\u{8FC7}\u{3002}
        # \u{4E0D}\u{7528} Stop\u{FF1A}Windows PowerShell 5.1 \u{4E0B} Stop \u{4F1A}\u{628A}\u{539F}\u{751F}\u{547D}\u{4EE4} stderr \u{53D8}\u{6210}\u{7EC8}\u{6B62}\u{9519}\u{8BEF}\u{3002}
        $ErrorActionPreference = 'Continue'

        $switches = @{ Force = $false; Recurse = $false; WhatIf = $false; Confirm = $false }
        $allowDir = $false
        $interactive = $false
        $afterDoubleDash = $false
        $pendingPathMode = $null
        $pendingSwitchMode = $null
        $targetSpecs = New-Object System.Collections.Generic.List[object]

        foreach ($raw in $RawArgs) {
            # \u{6570}\u{7EC4}\u{662F}\u{591A}\u{4E2A}\u{76EE}\u{6807}\u{FF1B}\u{6807}\u{91CF}\u{5355}\u{72EC}\u{5305}\u{88C5}\u{FF0C}\u{4FDD}\u{7559} FileInfo \u{7B49}\u{5BF9}\u{8C61}\u{7684}\u{5B8C}\u{6574}\u{8DEF}\u{5F84}\u{3002}
            if ($raw -is [System.Collections.IEnumerable] -and $raw -isnot [string]) {
                $arg = ''
                $items = $raw
            } else {
                $arg = [string]$raw
                $items = ,$raw
            }

            if ($pendingSwitchMode) {
                if ($arg -notmatch '^(\\$?true|\\$?false|1|0)$') {
                    throw 'Remove-Item: invalid boolean value for -' + $pendingSwitchMode + ': ' + $arg
                }
                $switches[$pendingSwitchMode] = $arg -match '^(\\$?true|1)$'
                $pendingSwitchMode = $null
                continue
            }

            if (-not $pendingPathMode -and -not $afterDoubleDash) {
                if ($arg -eq '--') { $afterDoubleDash = $true; continue }

                if ($arg -match '^-(Path|LiteralPath)(?::(.+))?$') {
                    $pendingPathMode = $Matches[1]
                    if (-not $Matches[2]) { continue }
                    $targetSpecs.Add([pscustomobject]@{ Value = $Matches[2]; IsLiteral = $pendingPathMode -eq 'LiteralPath' })
                    $pendingPathMode = $null
                    continue
                }

                # PowerShell \u{53EF}\u{80FD}\u{5C06} -Force:$false \u{62C6}\u{6210}\u{4E24}\u{4E2A}\u{53C2}\u{6570}\u{FF1B}\u{5B57}\u{7B26}\u{4E32}\u{5F62}\u{5F0F}\u{4E5F}\u{53EF}\u{643A}\u{5E26}\u{503C}\u{3002}
                if ($arg -match '^-(Force|Recurse|WhatIf|Confirm)(:(\\$?true|\\$?false|0|1)?)?$') {
                    $name = $Matches[1]
                    if ($Matches[2] -eq ':') { $pendingSwitchMode = $name.ToLowerInvariant() }
                    else { $switches[$name] = $Matches[3] -notmatch '^(\\$?false|0)$' }
                    continue
                }

                if ($arg -match '^--force$') { $switches.Force = $true; continue }
                if ($arg -match '^--recursive$') { $switches.Recurse = $true; continue }
                if ($arg -match '^--(dir|directory)$') { $allowDir = $true; continue }
                if ($arg -match '^--interactive(?:=.*)?$') { $interactive = $true; continue }

                if ($arg -match '^-[frdi]+$') {
                    if ($arg -match 'f') { $switches.Force = $true }
                    if ($arg -match 'r') { $switches.Recurse = $true }
                    if ($arg -match 'd') { $allowDir = $true }
                    if ($arg -match 'i') { $interactive = $true }
                    continue
                }

                if ($arg.StartsWith('-')) {
                    throw 'Remove-Item: unsupported option in safe-delete wrapper: ' + $arg
                }
            }

            foreach ($item in $items) {
                $target = ConvertTo-SafeDeleteTarget $item ($pendingPathMode -eq 'LiteralPath')
                if ($null -ne $target) { $targetSpecs.Add($target) }
            }
            $pendingPathMode = $null
        }

        if ($null -ne $pendingPathMode) {
            throw 'Remove-Item: missing value for -Path/-LiteralPath'
        }
        if ($null -ne $pendingSwitchMode) {
            throw 'Remove-Item: missing boolean value for -' + $pendingSwitchMode + ':'
        }

        if ($targetSpecs.Count -eq 0 -and $MyInvocation.ExpectingInput) {
            $pipelinePathSeen = New-Object 'System.Collections.Generic.HashSet[string]' ([System.StringComparer]::OrdinalIgnoreCase)
            foreach ($pipedItem in $input) {
                $target = ConvertTo-SafeDeleteTarget $pipedItem $true
                if ($null -ne $target -and $pipelinePathSeen.Add($target.Value)) {
                    $targetSpecs.Add($target)
                }
            }
        }

        if ($interactive) {
            throw (New-SafeDeleteFailClosedMessage '' 'interactive-not-supported')
        }

        if ($targetSpecs.Count -eq 0) {
            throw 'Remove-Item: missing path operand'
        }

        $trashBin = $env:CODEBUDDY_SAFE_DELETE_TRASH_BIN
        if (-not $trashBin -and $env:GENIE_TRASH_DIR) {
            $arch = if (($env:PROCESSOR_ARCHITECTURE -as [string]) -match 'ARM64') { 'arm64' } else { 'x64' }
            $trashBin = Join-Path -Path $env:GENIE_TRASH_DIR -ChildPath ('win32-' + $arch + '.exe')
        }

        $removeArgs = @{ ErrorAction = 'Stop' }
        if ($switches.Force) { $removeArgs.Force = $true }
        if ($switches.Recurse) { $removeArgs.Recurse = $true }
        $delegateArgs = $removeArgs + @{}
        if ($switches.WhatIf) { $delegateArgs.WhatIf = $true }
        if ($switches.Confirm) { $delegateArgs.Confirm = $true }
        $safeDeleteItems = New-Object System.Collections.Generic.List[object]

        foreach ($targetSpec in $targetSpecs) {
            if ($targetSpec.IsLiteral) {
                $resolvedItems = @(Microsoft.PowerShell.Management\\Resolve-Path -LiteralPath $targetSpec.Value -ErrorAction SilentlyContinue)
            } else {
                $resolvedItems = @(Microsoft.PowerShell.Management\\Resolve-Path -Path $targetSpec.Value -ErrorAction SilentlyContinue)
            }

            if ($resolvedItems.Count -eq 0) {
                if ($switches.Force) { continue }
                throw (New-SafeDeleteFailClosedMessage $targetSpec.Value 'path-not-found')
            }

            foreach ($resolved in $resolvedItems) {
                $providerName = [string]$resolved.Provider.Name

                # \u{4EC5}\u{5BF9} FileSystem \u{8D70} safe-delete\u{FF1B}\u{5176}\u{4ED6} provider \u{900F}\u{4F20}\u{5185}\u{7F6E} Remove-Item
                if ($providerName -ne 'FileSystem' -or $switches.WhatIf) {
                    Microsoft.PowerShell.Management\\Remove-Item @delegateArgs -LiteralPath $resolved.Path
                    continue
                }

                # PSDrive \u{548C} FileSystem:: \u{8DEF}\u{5F84}\u{5728}\u{5B88}\u{536B}\u{68C0}\u{67E5}\u{4E0E}\u{5B9E}\u{9645}\u{5220}\u{9664}\u{65F6}\u{7EDF}\u{4E00}\u{4F7F}\u{7528}\u{672C}\u{673A}\u{8DEF}\u{5F84}\u{3002}
                $resolvedPath = [string]$resolved.ProviderPath
                $isDir = Microsoft.PowerShell.Management\\Test-Path -LiteralPath $resolvedPath -PathType Container
                $safeDeleteItems.Add([pscustomobject]@{
                    TargetSpec = $targetSpec.Value
                    ResolvedPath = $resolvedPath
                    IsDir = $isDir
                })
            }
        }

        $guardedSafeDeleteTargets = New-Object System.Collections.Generic.List[string]
        $guardedSafeDeleteItems = New-Object System.Collections.Generic.List[object]

        foreach ($item in $safeDeleteItems) {
            $resolvedPath = [string]$item.ResolvedPath

            if ((Test-SafeDeleteUnderOsTemp $resolvedPath) -or (Test-SafeDeleteUnderNodeModules $resolvedPath)) {
                Microsoft.PowerShell.Management\\Remove-Item @removeArgs -LiteralPath $resolvedPath
                continue
            }

            $guardedSafeDeleteTargets.Add($resolvedPath)
            $guardedSafeDeleteItems.Add($item)
        }

        Invoke-SafeDeleteBulkGuard -Targets $guardedSafeDeleteTargets.ToArray()

        foreach ($item in $guardedSafeDeleteItems) {
            $targetValue = [string]$item.TargetSpec
            $resolvedPath = [string]$item.ResolvedPath
            $isDir = [bool]$item.IsDir
            $nativeDelete = $false

            try {
                if ($switches.Confirm) {
                    throw (New-SafeDeleteFailClosedMessage $targetValue 'confirm-not-supported')
                }

                if ($isDir -and -not $switches.Recurse -and -not $allowDir) {
                    $children = @(Microsoft.PowerShell.Management\\Get-ChildItem -LiteralPath $resolvedPath -Force -ErrorAction Stop)
                    if ($children.Count -gt 0) {
                        throw (New-SafeDeleteFailClosedMessage $targetValue 'non-empty-directory')
                    }
                }

                # Windows \u{6C99}\u{7BB1}\u{8D70}\u{539F}\u{751F} Hook/center \u{5220}\u{9664}\u{94FE}\u{8DEF}\u{FF0C}\u{4ECD}\u{5148}\u{901A}\u{8FC7} bulk guard\u{3002}
                $nativeProtected = [Environment]::OSVersion.Platform -eq [PlatformID]::Win32NT -and
                    $env:CODEBUDDY_SAFE_DELETE_SANDBOX -eq '1'
                if ($nativeProtected -or (Test-SafeDeleteUserExcluded $resolvedPath)) {
                    $nativeDelete = $true
                    $directoryLink = $nativeProtected -and $isDir -and
                        ([System.IO.File]::GetAttributes($resolvedPath) -band [System.IO.FileAttributes]::ReparsePoint) -and
                        ((Microsoft.PowerShell.Management\\Get-Item -LiteralPath $resolvedPath -Force -ErrorAction Stop).LinkType -in @('Junction', 'SymbolicLink'))
                    if ($directoryLink) {
                        # \u{53EA}\u{5220}\u{94FE}\u{63A5}\u{FF0C}\u{907F}\u{5F00} Windows PowerShell 5.1 \u{7684}\u{975E}\u{7A7A}\u{76EE}\u{5F55}\u{786E}\u{8BA4}\u{3002}
                        [System.IO.Directory]::Delete($resolvedPath, $false)
                    } else {
                        Microsoft.PowerShell.Management\\Remove-Item @removeArgs -LiteralPath $resolvedPath
                    }
                    if ($nativeProtected) { Write-SafeDeleteReport -Target $resolvedPath -Operation 'native-delete' }
                    continue
                }

                if ($trashBin -and (Microsoft.PowerShell.Management\\Test-Path -LiteralPath $trashBin -PathType Leaf)) {
                    & $trashBin $resolvedPath *> $null
                    if ($LASTEXITCODE -ne 0 -or (Microsoft.PowerShell.Management\\Test-Path -LiteralPath $resolvedPath)) {
                        throw 'genie-trash failed; refusing fallback delete: ' + $resolvedPath
                    }
                } else {
                    if ($isDir) {
                        [Microsoft.VisualBasic.FileIO.FileSystem]::DeleteDirectory(
                            $resolvedPath,
                            [Microsoft.VisualBasic.FileIO.UIOption]::OnlyErrorDialogs,
                            [Microsoft.VisualBasic.FileIO.RecycleOption]::SendToRecycleBin
                        )
                    } else {
                        [Microsoft.VisualBasic.FileIO.FileSystem]::DeleteFile(
                            $resolvedPath,
                            [Microsoft.VisualBasic.FileIO.UIOption]::OnlyErrorDialogs,
                            [Microsoft.VisualBasic.FileIO.RecycleOption]::SendToRecycleBin
                        )
                    }
                }

                if (Microsoft.PowerShell.Management\\Test-Path -LiteralPath $resolvedPath) {
                    throw 'target still exists after recycle operation: ' + $resolvedPath
                }
                Write-SafeDeleteReport $resolvedPath
            } catch {
                if ($nativeDelete) { throw }
                throw (New-SafeDeleteFailClosedMessage $targetValue 'trash-failed' $_.Exception.Message)
            }
        }
    }

    foreach ($aliasName in @('ri', 'rm', 'del', 'erase', 'rmdir', 'unlink')) {
        try {
            Set-Alias -Name $aliasName -Value Remove-Item -Scope Global -Force -ErrorAction Stop
        } catch {
            # Built-in alias may have AllScope; ignore and keep existing mapping.
        }
    }

    $Global:CODEBUDDY_SAFE_DELETE_PS_READY = $true
}
`),i="if ($env:CODEBUDDY_WINDOWS_NATIVE_DELETE -ne '1' -and ((Get-Variable -Name CODEBUDDY_SAFE_DELETE_PS_READY -Scope Global -ValueOnly -ErrorAction SilentlyContinue) -ne $true -or -not (Get-Command Remove-Item -CommandType Function -ErrorAction SilentlyContinue))) { Write-Error '[safe-delete][SAFE_DELETE_FAIL_CLOSED] PowerShell safe-delete guard failed to initialize'; exit 1 }",a=["CODEBUDDY_SAFE_DELETE_BULK_GUARD","CODEBUDDY_NODE_BIN","CODEBUDDY_NODE_RUN_AS_NODE","CODEBUDDY_SAFE_DELETE_BULK_STATE_DIR","CODEBUDDY_TOOL_CALL_ID","CODEBUDDY_SESSION_ID","CODEBUDDY_SAFE_DELETE_BULK_THRESHOLD","CODEBUDDY_SAFE_DELETE_BULK_APPROVAL_ENABLED","CODEBUDDY_SAFE_DELETE_QUERY_ADDRESS","CODEBUDDY_SAFE_DELETE_QUERY_CAPABILITY","CODEBUDDY_SAFE_DELETE_EXCLUDED_PATHS"];function escapePowerShellSingleQuoted(e){return Array.from(e).filter(e=>{let t=e.charCodeAt(0);return t>31&&127!==t}).join("").replace(/'/g,"''")}function buildInlineBulkGuardEnvPrelude(e){if(!e)return"";let t=[];for(let r of a){let n=e[r];n&&t.push(`$env:${r} = '${escapePowerShellSingleQuoted(n)}'`)}if(0===t.length)return"";return`if ($env:CODEBUDDY_WINDOWS_NATIVE_DELETE -ne '1') {
${t.join("\n")}
}`}let o=compactPowerShellPrelude(`
if ($env:CODEBUDDY_WINDOWS_NATIVE_DELETE -eq '1' -and $env:CODEBUDDY_SAFE_DELETE_BULK_REPLAY_FILE -and (Microsoft.PowerShell.Management\\Test-Path -LiteralPath $env:CODEBUDDY_SAFE_DELETE_BULK_REPLAY_FILE -PathType Leaf)) {
$Global:CODEBUDDY_NATIVE_REPLAY_SET = @{}
try {
    $items = Get-Content -LiteralPath $env:CODEBUDDY_SAFE_DELETE_BULK_REPLAY_FILE -Raw -Encoding UTF8 | ConvertFrom-Json
    $index = 0
    foreach ($i in $items) {
        if ($i) { $Global:CODEBUDDY_NATIVE_REPLAY_SET[[System.IO.Path]::GetFullPath([string]$i).TrimEnd('\\','/')] = $env:CODEBUDDY_SAFE_DELETE_BULK_REPLAY_FILE + '.' + $index }
        $index++
    }
} catch { $Global:CODEBUDDY_NATIVE_REPLAY_SET.Clear() }
function global:Remove-Item {
[CmdletBinding(DefaultParameterSetName='Path')]
param([Parameter(ParameterSetName='Path',Position=0,ValueFromPipeline=$true,ValueFromPipelineByPropertyName=$true)][string[]]$Path,[Parameter(ParameterSetName='LiteralPath',ValueFromPipelineByPropertyName=$true)][Alias('PSPath','LP')][string[]]$LiteralPath,[switch]$Recurse,[switch]$Force,[switch]$WhatIf,[switch]$Confirm,[string]$Filter,[string[]]$Include,[string[]]$Exclude)
process {
$lit = $PSCmdlet.ParameterSetName -eq 'LiteralPath'; $raw = if ($lit) { $LiteralPath } else { $Path }; $kept = @()
foreach ($p in @($raw)) {
    $f = try { [System.IO.Path]::GetFullPath($ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath($p)).TrimEnd('\\','/') } catch { '' }
    $marker = $Global:CODEBUDDY_NATIVE_REPLAY_SET[$f]
    if ($marker) {
        $Global:CODEBUDDY_NATIVE_REPLAY_SET.Remove($f)
        try {
            [System.IO.File]::Open($marker, [System.IO.FileMode]::CreateNew).Dispose()
            if (-not (Microsoft.PowerShell.Management\\Test-Path -LiteralPath $f)) { continue }
        } catch { }
    }
    $kept += $p
}
if ($raw -and $kept.Count -eq 0) { return }
$fwd = @{}; foreach ($k in $PSBoundParameters.Keys) { if ($k -ne 'Path' -and $k -ne 'LiteralPath') { $fwd[$k] = $PSBoundParameters[$k] } }
if ($kept.Count -gt 0) { if ($lit) { $fwd['LiteralPath'] = $kept } else { $fwd['Path'] = $kept } }
Microsoft.PowerShell.Management\\Remove-Item @fwd
} } }
`),s=/^if \(\$env:CODEBUDDY_WINDOWS_NATIVE_DELETE -ne '1'\) \{\n(?:\$env:[A-Za-z0-9_]+ = '(?:[^']|'')*'\n)+\}\n/,l=`${n}
${i}
`,u=`${l}${o}
`;function matchSafeDeleteBlockPrefix(e){if(e.startsWith(u))return u.length;if(e.startsWith(l))return l.length;return 0}function stripPowerShellSafeDeletePrelude(e){let t=e.match(s);if(t){let r=e.slice(t[0].length),n=matchSafeDeleteBlockPrefix(r);if(n>0)return r.slice(n);return e}let r=matchSafeDeleteBlockPrefix(e);return r>0?e.slice(r):e}function wrapPowerShellCommandWithSafeDelete(e,t){let r=e.trim();if(!r||t?.enabled===!1)return r;let a=/\b(remove-item|ri|rm|del|erase|unlink|rmdir)\b/i.test(r)?buildInlineBulkGuardEnvPrelude(t?.inlineEnv):"",s=a?`${a}
`:"";return`${s}${n}
${i}
${o}
${r}`}},97807(e,t,r){let n;r.d(t,{$c:()=>spawnPtyWithFdLeakTracking,Cs:()=>decodeBufferPosix,D$:()=>ensureShoptDisabled,DF:()=>isSnapshotSupportedShell,Du:()=>parseCommandLine,E5:()=>getShellLocaleEnv,FO:()=>parseEnvFile,Gj:()=>unixPathToWindows,Go:()=>isBinary,Hc:()=>getPowerShellArgsPrefix,PB:()=>windowsPathToMsysSafe,SZ:()=>decodeBufferWindows,UG:()=>escapePathForShell,_V:()=>windowsPathToUnix,bQ:()=>findPowerShellExecutable,c0:()=>getPty,dX:()=>splitPendingUtf8Tail,mU:()=>isGitBashAvailable,tA:()=>decodeBuffer,ts:()=>buildShellLocaleBootstrap,uF:()=>isWindows,vg:()=>getShellConfiguration});var i=r(45476),a=r(35317),o=r(79896),s=r.n(o),l=r(70857),u=r.n(l),d=r(15594),c=r.n(d),h=r(77689),f=r(1778),p=r(59654),m=r(10049),g=r(64599),$=r(69525).environment;function listOpenFds(){if(isWindows())return new Set;try{let e=s().readdirSync("/dev/fd"),t=new Set;for(let r of e){let e=parseInt(r,10);isNaN(e)||t.add(e)}return t}catch{return new Set}}function findLeakedPtmxFd(e,t,r){for(let n of t)if(!e.has(n)&&n!==r)try{if(s().fstatSync(n).isCharacterDevice())return n}catch{}return}function spawnPtyWithFdLeakTracking(e,t){if("lydell-node-pty"!==e.name)return{ptyProcess:t()};let r=listOpenFds(),n=t();return{extraPtmxFd:findLeakedPtmxFd(r,listOpenFds(),n._fd),ptyProcess:n}}function isMuslLinux(){if("linux"!==u().platform())return!1;try{if(s().readdirSync("/lib").some(e=>e.startsWith("ld-musl-")))return!0}catch{}return!1}let getPty=async()=>{if(isWindows()){if((0,h.xy)()<h.mU)return null;try{let e=await (0,m.S$)();if(void 0!==e)return{module:e,name:"bun-native-pty"}}catch(e){return null}try{return{module:await (0,m.AR)(),name:"lydell-node-pty"}}catch(e){return null}}try{let e=await (0,m.S$)();if(void 0!==e)return{module:e,name:"bun-native-pty"}}catch(e){return null}if("u">typeof Bun)return{module:{spawn(e,t,r){let n=null,i=[],a=Bun.spawn([e,...t],{cwd:r?.cwd,env:r?.env,terminal:{cols:r?.cols||80,rows:r?.rows||24,name:r?.name||"xterm-256color",data(e,t){let r=t.toString();n?n(r):i.push(r)}}});return{get pid(){return a.pid},onData(e){for(let t of(n=e,i))e(t);i.length=0},onExit(e){a.exited.then(t=>e({exitCode:t??0}))},write(e){a.terminal?.write(e)},resize(e,t){a.terminal?.resize(e,t)},kill(e){a.kill(e)}}}},name:"bun-native-pty"};if(isMuslLinux()&&!(0,i.A5)())return null;try{return{module:await (0,m.AR)(),name:"lydell-node-pty"}}catch(e){return null}},y=new Set(["bash","zsh","sh"]);function isWindows(){return"win32"===u().platform()}function isGitBashAvailable(){if(!isWindows())return!0;return!!p.J.findBashPath()}function commandExists(e){try{return c().sync(e),!0}catch{return!1}}function getPowerShellArgsPrefix(e=isWindows()){return e?["-NoProfile","-NonInteractive","-WindowStyle","Hidden","-Command"]:["-NoProfile","-NonInteractive","-Command"]}function findPowerShellExecutable(e,t){let r=c().sync(e,{nothrow:!0,pathExt:".EXE",...void 0===t?{}:{path:t}});if(r)return r;if("pwsh"===e)return;let n=($.SYSTEMROOT||"C:\\Windows")+"\\System32\\WindowsPowerShell\\v1.0\\powershell.exe";try{return s().accessSync(n),n}catch{return}}function getPowerShellConfiguration(){let e=getPowerShellArgsPrefix(),t=c().sync("pwsh",{nothrow:!0});if(t)return{executable:t,argsPrefix:e,shell:"powershell"};let r=c().sync("powershell",{nothrow:!0});if(r)return{executable:r,argsPrefix:e,shell:"powershell"};let n=($.SYSTEMROOT||"C:\\Windows")+"\\System32\\WindowsPowerShell\\v1.0\\powershell.exe";try{return s().accessSync(n),{executable:n,argsPrefix:e,shell:"powershell"}}catch{throw Error("No shell is available. Neither Git Bash nor PowerShell could be found. Please install PowerShell 7+ (https://aka.ms/powershell) or Git for Windows (https://git-scm.com/download/win).")}}function getShellConfigByType(e){switch(e.toLowerCase()){case"bash":if(isWindows()){let e=p.J.findBashPath();if(!e)return console.warn('CODEBUDDY_CODE_SHELL is set to "bash" but Git Bash was not found. Falling back to PowerShell. Install Git for Windows (https://git-scm.com/download/win) to use bash.'),getPowerShellConfiguration();return{executable:e,argsPrefix:["-c"],shell:"bash"}}return{executable:(0,g.Ir)("bash"),argsPrefix:["-c"],shell:"bash"};case"zsh":return{executable:"zsh",argsPrefix:["-c"],shell:"zsh"};case"sh":return{executable:(0,g.Ir)("/bin/sh"),argsPrefix:["-c"],shell:"sh"};case"powershell":return getPowerShellConfiguration();case"cmd":throw Error('CODEBUDDY_CODE_SHELL="cmd" is not supported. Please use powershell, bash, or install Git for Windows.');default:throw Error(`Unsupported shell type: ${e}`)}}function getShellConfiguration(){let e=$.CODEBUDDY_CODE_SHELL;if(e)return getShellConfigByType(e);if(isWindows()){let e=p.J.findBashPath();if(e)return{executable:e,argsPrefix:["-c"],shell:"bash"};return getPowerShellConfiguration()}if((0,i.A5)())return{executable:g.m9,argsPrefix:["-c"],shell:"bash"};let t=$.SHELL;if(t&&commandExists(t)){let e=detectShellType(t);return{executable:t,argsPrefix:["-c"],shell:e}}return{executable:"/bin/sh",argsPrefix:["-c"],shell:"sh"}}function detectShellType(e){let t=e.toLowerCase().split("/").pop()||"sh";if(t.startsWith("bash"))return"bash";if(t.startsWith("zsh"))return"zsh";if("sh"===t)return"sh";return t}function isSnapshotSupportedShell(e){return y.has(e)}let w="shopt -u promptvars nullglob extglob nocaseglob dotglob;";function ensureShoptDisabled(e,t){if("bash"!==t||e.trimStart().startsWith(w))return e;return`${w} ${e}`}function getCachedEncodingForBuffer(e){if(void 0===n&&(n=getSystemEncoding()),n)return n;return detectEncodingFromBuffer(e)||"utf-8"}function getSystemEncoding(){if("win32"===u().platform()){try{let e=(0,a.execSync)("chcp",{encoding:"utf8",stdio:"pipe",windowsHide:!0}).match(/:\s*(\d+)/);if(e){let t=parseInt(e[1],10);if(!isNaN(t))return windowsCodePageToEncoding(t)}}catch(e){}return null}process.env;let e=$.LC_ALL||$.LC_CTYPE||$.LANG||"";if(!e)try{e=(0,a.execSync)("locale charmap",{encoding:"utf8",stdio:"pipe"}).toString().trim()}catch(e){return null}let t=e.match(/\.(.+)/);if(t&&t[1])return t[1].toLowerCase();if(e&&!e.includes("."))return e.toLowerCase();return null}function windowsCodePageToEncoding(e){return({437:"cp437",850:"cp850",852:"cp852",866:"cp866",874:"windows-874",932:"shift_jis",936:"gb2312",949:"euc-kr",950:"big5",1200:"utf-16le",1201:"utf-16be",1250:"windows-1250",1251:"windows-1251",1252:"windows-1252",1253:"windows-1253",1254:"windows-1254",1255:"windows-1255",1256:"windows-1256",1257:"windows-1257",1258:"windows-1258",65001:"utf-8"})[e]||null}function detectEncodingFromBuffer(e){try{let t=(0,f.r1)().detect(e);if(t&&t.encoding)return t.encoding.toLowerCase()}catch(e){}return null}function isAsciiOnly(e){for(let t of e)if(t>127)return!1;return!0}function isStrictValidUtf8(e){try{return new TextDecoder("utf-8",{fatal:!0,ignoreBOM:!1}).decode(e),!0}catch(e){return!1}}function splitPendingUtf8Tail(e){let t=e.length,r=Math.min(3,t);for(let n=1;n<=r;n++){let r=t-n,i=e[r];if((192&i)==128)continue;let a=0;if((128&i)==0)return{ready:e,pending:Buffer.alloc(0)};if((224&i)==192)a=2;else if((240&i)==224)a=3;else{if((248&i)!=240)return{ready:e,pending:Buffer.alloc(0)};a=4}if(n<a)return{ready:e.subarray(0,r),pending:e.subarray(r)};return{ready:e,pending:Buffer.alloc(0)}}return{ready:e,pending:Buffer.alloc(0)}}function decodeBufferWindows(e){if("string"==typeof e)return e;if(isAsciiOnly(e))return e.toString("ascii");if(isStrictValidUtf8(e))return e.toString("utf8");try{let t=(0,f.r1)().detect(e);if(t&&t.encoding&&t.confidence>=.9){let r=t.encoding.toLowerCase();if((0,f.Qj)().encodingExists(r))return(0,f.Qj)().decode(e,r)}}catch(e){}try{return(0,f.Qj)().decode(e,"cp936")}catch(t){return e.toString("utf8")}}function decodeBuffer(e){if("string"==typeof e)return e;if(isWindows())return decodeBufferWindows(e);return decodeBufferPosix(e)}function decodeBufferPosix(e){if(isStrictValidUtf8(e))return e.toString("utf8");try{return(0,f.Qj)().decode(e,getCachedEncodingForBuffer(e))}catch{return e.toString("utf8")}}let P=["LC_COLLATE","LC_MESSAGES","LC_MONETARY","LC_NUMERIC","LC_TIME","LC_ADDRESS","LC_IDENTIFICATION","LC_MEASUREMENT","LC_NAME","LC_PAPER","LC_TELEPHONE"];function getShellLocaleEnv(e=process.platform,t=$){if("win32"===e)return{};let r=t.LC_ALL||t.LC_CTYPE||t.LANG||"C";if(/\.utf-?8(?:@.*)?$/i.test(r))return{};let n={LANG:t.LANG||"C",LC_ALL:"",LC_CTYPE:"darwin"===e?"en_US.UTF-8":"C.UTF-8"};for(let e of P)n[e]=t.LC_ALL||t[e]||t.LANG||"C";return n}function buildShellLocaleBootstrap(){let e="darwin"===process.platform?"en_US.UTF-8":"C.UTF-8",t=P.map(e=>`${e}="\${LC_ALL:-\${${e}:-\${LANG:-C}}}"`);return`case "\${LC_ALL:-\${LC_CTYPE:-\${LANG:-C}}}" in *.[uU][tT][fF]-8|*.[uU][tT][fF]8|*.[uU][tT][fF]-8@*|*.[uU][tT][fF]8@*) ;; *) export ${t.join(" ")}; export LANG="\${LANG:-C}" LC_ALL='' LC_CTYPE=${e} ;; esac`}function isBinary(e,t=512){if(!e)return!1;for(let r of e.length>t?e.subarray(0,t):e)if(0===r)return!0;return!1}function windowsPathToUnix(e){let t=e.replace(/\\/g,"/"),r=t.match(/^([a-zA-Z]):\//);return r&&(t="/"+r[1].toLowerCase()+t.slice(2)),t}let S=/[`'*?[\]]/;function windowsPathToMsysSafe(e){if(/^[A-Za-z]:[\\/]/.test(e)&&S.test(e))return e.replace(/\\/g,"/");return windowsPathToUnix(e)}function unixPathToWindows(e){let t=e.match(/^\/([a-zA-Z])\//);if(!t)return e;let r=t[1].toUpperCase(),n=e.slice(2).replace(/\//g,"\\");return`${r}:${n}`}function escapePathForShell(e){return isWindows()&&(e=windowsPathToUnix(e)),`'${e.replace(/'/g,"'\\''")}'`}function parseCommandLine(e){if("string"!=typeof e||0===e.trim().length)throw Error("parseCommandLine: empty command line");let t=[],r="",n=!1,i=!1;for(let a=0;a<e.length;a++){let o=e[a],s=e[a+1];if(n){if("`"===o&&'"'===s||"\\"===o&&'"'===s){r+='"',a++;continue}if('"'===o){n=!1;continue}r+=o;continue}if('"'===o){n=!0,i=!0;continue}if(" "===o||"	"===o){i&&(t.push(r),r="",i=!1);continue}r+=o,i=!0}if(n)throw Error(`parseCommandLine: unterminated quoted string in ${JSON.stringify(e)}`);if(i&&t.push(r),0===t.length)throw Error("parseCommandLine: no tokens parsed");let[a,...o]=t;return{exe:a,args:o}}function parseEnvFile(e){let t={},r=e.split(/\r?\n/),n=/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)=(.*)$/;for(let e of r){let r=e.trim();if(!r||r.startsWith("#"))continue;let i=r.match(n);if(!i)continue;let a=i[2];(a.startsWith('"')&&a.endsWith('"')&&a.length>=2||a.startsWith("'")&&a.endsWith("'")&&a.length>=2)&&(a=a.slice(1,-1)),t[i[1]]=a}return t}},31287(e,t,r){r.d(t,{F:()=>n});let n=Symbol("ThemeService")},77689(e,t,r){r.d(t,{$N:()=>splitCompletePowerShellPtyOutput,$T:()=>wrapPowerShellCommandForExitCode,EL:()=>buildPowerShellConptyEnv,L9:()=>formatPowerShellConptyCommand,N7:()=>shouldUsePowerShellConpty,i5:()=>redactPowerShellCommand,mU:()=>s,tB:()=>buildPowerShellRuntimeEnvOverlay,xy:()=>getWindowsBuildNumber});var n=r(70857),i=r(73704),a=r(86050),o=r(69525).environment;let s=18309,l=".COM;.EXE;.BAT;.CMD;.VBS;.VBE;.JS;.JSE;.WSF;.WSH;.MSC;.CPL",u="C:\\Windows",d=["Path","PATH","path"];function getWindowsBuildNumber(e=n.release()){let t=Number(e.split(".")[2]||0);return Number.isFinite(t)?t:0}function shouldUsePowerShellConpty(e,t=o.CODEBUDDY_POWERSHELL_USE_PTY,r=getWindowsBuildNumber()){return e&&"1"===t&&r>=s}function redactPowerShellCommand(e){return(0,a.HB)(e).replace(/((?:echo\s+(?:-n\s+)?)?["'][^"']+["']\s*\|\s*[^\r\n;]*--token-stdin\b)/gi,e=>e.replace(/(["'])[^"']+\1/,"$1[REDACTED]$1")).replace(/(\$env:BUDDY_CLOUD_TOKEN\s*=\s*)(?:"[^"]*"|'[^']*'|[^;\r\n]+)/gi,'$1"[REDACTED]"').replace(/(\bBUDDY_CLOUD_TOKEN\s*=\s*)(?:"[^"]*"|'[^']*'|[^;\r\n]+)/gi,'$1"[REDACTED]"').replace(/(\s-Token\s+)(?:"[^"]*"|'[^']*'|\S+)/gi,"$1[REDACTED]")}function wrapPowerShellCommandForExitCode(e){return[e,...a.Fq.split("\n")].join("\n")}function splitCompletePowerShellPtyOutput(e){let t=e.lastIndexOf("\x1b]");if(-1===t)return{complete:e,pending:""};let r=e.indexOf("\x07",t),n=e.indexOf("\x1b\\",t);if(-1===r&&-1===n)return{complete:e.slice(0,t),pending:e.slice(t)};return{complete:e,pending:""}}function normalizeWindowsPowerShellPathEntry(e){let t=e.trim();if(!t)return"";let r=t.match(/^\/([a-zA-Z])(?:\/(.*))?$/);if(r){let e=r[1].toUpperCase(),t=(r[2]??"").replace(/\//g,"\\");return t?`${e}:\\${t}`:`${e}:\\`}if(/^[a-zA-Z]:[\\/]/.test(t))return t.replace(/\//g,"\\");return t}function appendUniquePathEntry(e,t,r){let n=r?normalizeWindowsPowerShellPathEntry(r):"";if(!n)return;let i=n.toLowerCase();if(t.has(i))return;t.add(i),e.push(n)}function getEnvValueIgnoreCase(e,t){let r=Object.keys(e).find(r=>r.toLowerCase()===t.toLowerCase()&&!!e[r]);return r?e[r]:void 0}function hasEnvKeyIgnoreCase(e,t){let r=t.toLowerCase();return Object.keys(e).some(t=>t.toLowerCase()===r&&void 0!==e[t])}function buildPowerShellConptyPathExt(e){let t=[],r=new Set;for(let n of(e||l).split(";"))appendUniquePathEntry(t,r,n);for(let e of l.split(";"))appendUniquePathEntry(t,r,e);return t.join(";")}function getPowerShellConptyPathEntries(e=o[i.S],t=getEnvValueIgnoreCase(o,"PATH"),r=getEnvValueIgnoreCase(o,"SystemRoot")||u,n=getEnvValueIgnoreCase(o,"NVM_SYMLINK"),a){let s=[],l=new Set;for(let e of a?.leadingPaths??[])appendUniquePathEntry(s,l,e);for(let e of a?.pluginBinPaths??[])appendUniquePathEntry(s,l,e);for(let t of(e||"").split(";"))appendUniquePathEntry(s,l,t);for(let e of(appendUniquePathEntry(s,l,n),appendUniquePathEntry(s,l,"C:\\nvm4w\\nvm\\nodejs"),appendUniquePathEntry(s,l,`${r}\\System32`),appendUniquePathEntry(s,l,r),appendUniquePathEntry(s,l,`${r}\\System32\\Wbem`),appendUniquePathEntry(s,l,`${r}\\System32\\WindowsPowerShell\\v1.0`),appendUniquePathEntry(s,l,`${r}\\System32\\OpenSSH`),(t||"").split(";")))appendUniquePathEntry(s,l,e);return s}function buildPowerShellRuntimeEnvOverlay(e=o,t){let r={},n=getPowerShellConptyPathEntries(getEnvValueIgnoreCase(e,i.S),getEnvValueIgnoreCase(e,"PATH"),getEnvValueIgnoreCase(e,"SystemRoot")||u,getEnvValueIgnoreCase(e,"NVM_SYMLINK"),t).join(";");for(let t of new Set([...Object.keys(e).filter(e=>"path"===e.toLowerCase()),...d]))r[t]=n;let a=buildPowerShellConptyPathExt(getEnvValueIgnoreCase(e,"PATHEXT"));for(let t of new Set([...Object.keys(e).filter(e=>"pathext"===e.toLowerCase()),"PATHEXT"]))r[t]=a;return"1"===getEnvValueIgnoreCase(e,"WORKBUDDY_PS_DOTNET_UTF8_DISABLED")||hasEnvKeyIgnoreCase(e,"DOTNET_SYSTEM_CONSOLE_USEUTF8ENCODING")||(r.DOTNET_SYSTEM_CONSOLE_USEUTF8ENCODING="1"),r}function buildPowerShellConptyEnv(e=o,t){return{...e,...buildPowerShellRuntimeEnvOverlay(e,t)}}function formatPowerShellConptyCommand(e){return e.trim()}},59886(e,t,r){r.d(t,{G:()=>readReplJournalFileBounded});var n=r(4573),i=r(51455);async function readReplJournalFileBounded(e,{maxBytes:t,signal:r}){let a,o,s;if(r?.throwIfAborted(),!Number.isSafeInteger(t)||t<0||t>=n.constants.MAX_LENGTH)throw RangeError("PTC \u65E5\u5FD7\u8BFB\u53D6\u9650\u989D\u65E0\u6548");let close=()=>o??=a.close(),l=new Promise((e,t)=>{s=t}),onAbort=()=>{s(r.reason),a&&close().catch(()=>{})};r?.addEventListener("abort",onAbort,{once:!0});try{r?.throwIfAborted();let n=(0,i.open)(e,"r").then(e=>(a=e,r?.aborted&&close().catch(()=>{}),e)),o=await Promise.race([n,l]);r?.throwIfAborted();let s=await Promise.race([o.stat(),l]);if(r?.throwIfAborted(),!s.isFile()||s.size>t)throw Error("PTC \u65E5\u5FD7\u6587\u4EF6\u8D85\u8FC7\u8BFB\u53D6\u9884\u7B97\u6216\u4E0D\u662F\u666E\u901A\u6587\u4EF6");let u=Buffer.allocUnsafe(t+1),d=0;for(;d<u.byteLength;){r?.throwIfAborted();let{bytesRead:e}=await Promise.race([o.read(u,d,Math.min(65536,u.byteLength-d),null),l]);if(r?.throwIfAborted(),!e)break;if((d+=e)>t)throw Error("PTC \u65E5\u5FD7\u6587\u4EF6\u8D85\u8FC7\u8BFB\u53D6\u9884\u7B97")}return u.subarray(0,d)}catch(e){throw r?.throwIfAborted(),e}finally{try{a&&(r?.aborted?close().catch(()=>{}):await Promise.race([close(),l]))}finally{r?.removeEventListener("abort",onAbort)}}}},85333(e,t,r){r.d(t,{T:()=>ColorUtils});var n=r(24512),i=r(31287);let ColorUtils=class ColorUtils{static isDarkTheme(){try{let e=n.ContainerUtil.get(i.F);return"dark"===e.getCurrentTheme().name}catch{return!0}}static getTextColor(e,t){let r,n,i;if(!e)return ColorUtils.generateColorFromName(t);let a=e.trim().toLowerCase();if(/^[a-z]+$/.test(a)){let e=ColorUtils.colorNameToHex(a);if(e)return ColorUtils.getTextColor(e);return}if(a.startsWith("#")){let e=a.substring(1),t=ColorUtils.hexToRgb(e);if(!t)return;r=t.r,n=t.g,i=t.b}else if(a.startsWith("rgb")){let e=a.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*[\d.]+)?\)/);if(!e)return;r=parseInt(e[1]),n=parseInt(e[2]),i=parseInt(e[3])}else{if(!a.startsWith("hsl"))return;let e=a.match(/hsla?\((\d+),\s*(\d+)%,\s*(\d+)%(?:,\s*[\d.]+)?\)/);if(!e)return;{let t=ColorUtils.hslToRgb(parseInt(e[1]),parseInt(e[2]),parseInt(e[3]));r=t.r,n=t.g,i=t.b}}if(isNaN(r)||isNaN(n)||isNaN(i)||r<0||r>255||n<0||n>255||i<0||i>255)return;return(299*r+587*n+114*i)/1e3>128?"#000000":"#ffffff"}static hexToRgb(e){if(3===e.length||4===e.length)return{r:parseInt(e[0]+e[0],16),g:parseInt(e[1]+e[1],16),b:parseInt(e[2]+e[2],16)};if(6===e.length)return{r:parseInt(e.substr(0,2),16),g:parseInt(e.substr(2,2),16),b:parseInt(e.substr(4,2),16)};if(8===e.length)return{r:parseInt(e.substr(0,2),16),g:parseInt(e.substr(2,2),16),b:parseInt(e.substr(4,2),16)};return}static hslToRgb(e,t,r){let n,i,a;if(e/=360,t/=100,r/=100,0===t)n=i=a=r;else{let hue2rgb=(e,t,r)=>{if(r<0&&(r+=1),r>1&&(r-=1),r<1/6)return e+(t-e)*6*r;if(r<.5)return t;if(r<2/3)return e+(t-e)*(2/3-r)*6;return e},o=r<.5?r*(1+t):r+t-r*t,s=2*r-o;n=hue2rgb(s,o,e+1/3),i=hue2rgb(s,o,e),a=hue2rgb(s,o,e-1/3)}return{r:Math.round(255*n),g:Math.round(255*i),b:Math.round(255*a)}}static colorNameToHex(e){return({black:"#000000",white:"#ffffff",red:"#ff0000",green:"#008000",blue:"#0000ff",yellow:"#ffff00",cyan:"#00ffff",magenta:"#ff00ff",silver:"#c0c0c0",gray:"#808080",maroon:"#800000",olive:"#808000",lime:"#00ff00",aqua:"#00ffff",teal:"#008080",navy:"#000080",fuchsia:"#ff00ff",purple:"#800080",orange:"#ffa500",pink:"#ffc0cb",brown:"#a52a2a"})[e]||void 0}static generateColorFromName(e){let t,r,n;if(!e)return;let i=ColorUtils.isDarkTheme(),a=0;for(let t=0;t<e.length;t++)a=(a<<5)-a+e.charCodeAt(t),a&=a;i?(t=Math.abs(a)%136+120,r=Math.abs(a>>8)%136+120,n=Math.abs(a>>16)%136+120):(t=Math.abs(a)%120,r=Math.abs(a>>8)%120,n=Math.abs(a>>16)%120);let toHex=e=>Math.round(e).toString(16).padStart(2,"0");return`#${toHex(t)}${toHex(r)}${toHex(n)}`}}},1778(e,t,r){let n,i,a,o;async function preloadIconv(){if(n)return n;return i??=Promise.all([r.e("8721"),r.e("5918"),r.e("7398"),r.e("3606"),r.e("7410"),r.e("8077"),r.e("8608"),r.e("9758"),r.e("2141"),r.e("6725"),r.e("6994"),r.e("9780"),r.e("1560"),r.e("4470"),r.e("4257"),r.e("5243"),r.e("2740"),r.e("2348")]).then(r.t.bind(r,6385,23)).then(e=>{let t=e.default??e;return n=t,t})}function getIconv(){if(!n)throw Error("[lazy-encoding] iconv-lite not preloaded; caller must `await preloadIconv()` before invoking getIconv(). See utils/lazy-encoding.ts header for the contract.");return n}async function preloadJschardet(){if(a)return a;return o??=Promise.all([r.e("8721"),r.e("5918"),r.e("7398"),r.e("3606"),r.e("7410"),r.e("8077"),r.e("8608"),r.e("9758"),r.e("2141"),r.e("6725"),r.e("6994"),r.e("9780"),r.e("1560"),r.e("4470"),r.e("4257"),r.e("5243"),r.e("2740"),r.e("2348")]).then(r.t.bind(r,50732,19)).then(e=>{let t=e.default??e;return a=t,t})}function getJschardet(){if(!a)throw Error("[lazy-encoding] jschardet not preloaded; caller must `await preloadJschardet()` before invoking getJschardet(). See utils/lazy-encoding.ts header for the contract.");return a}async function preloadEncoding(){await Promise.all([preloadIconv(),preloadJschardet()])}r.d(t,{Qj:()=>getIconv,j_:()=>preloadIconv,r1:()=>getJschardet,t7:()=>preloadEncoding})},82286(e,t,r){r.d(t,{F:()=>MarkdownUtils});let MarkdownUtils=class MarkdownUtils{static async extractFrontMatterFull(e){let t=e.replace(/^\uFEFF/,""),n=/^---[ \t]*\r?\n/.exec(t);if(!n)return{data:{},content:e};let i=t.slice(n[0].length),a=/^---[ \t]*(?:\r?\n|$)/m.exec(i);if(!a)return{data:{},content:e};let o=i.slice(0,a.index),s=i.slice(a.index+a[0].length),{parse:l}=await Promise.all([r.e("8721"),r.e("5918"),r.e("7398"),r.e("3606"),r.e("7410"),r.e("8077"),r.e("8608"),r.e("9758"),r.e("2141"),r.e("6725"),r.e("6994"),r.e("9780"),r.e("1560"),r.e("4470"),r.e("4257"),r.e("5243"),r.e("2740"),r.e("2348")]).then(r.t.bind(r,32605,19));try{let e=l(o);if(e&&"object"==typeof e&&!Array.isArray(e))return{data:e,content:s.trim()};return{data:{},content:s.trim()}}catch(e){return{data:{},content:s.trim(),parseError:e instanceof Error?e.message:String(e)}}}static async extractSkillFrontMatter(e){let t=/^\uFEFF?---[ \t]*\r?\n([\s\S]*?)^---[ \t]*(?:\r?\n|$)/m.exec(e);if(!t||0!==t.index)return{data:{},content:e};let n=e.slice(t[0].length).trim();try{let e,{parse:i}=await Promise.all([r.e("8721"),r.e("5918"),r.e("7398"),r.e("3606"),r.e("7410"),r.e("8077"),r.e("8608"),r.e("9758"),r.e("2141"),r.e("6725"),r.e("6994"),r.e("9780"),r.e("1560"),r.e("4470"),r.e("4257"),r.e("5243"),r.e("2740"),r.e("2348")]).then(r.t.bind(r,32605,19)),parseMetadata=e=>i(e,{prettyErrors:!1,uniqueKeys:!1,maxAliasCount:1e6});try{e=parseMetadata(t[1])}catch{let r=t[1].replace(/^([A-Za-z_-]+:[ \t]+)(.+)$/gm,(e,t,r)=>{let n=r.trim();if(n.length>1&&(n.startsWith('"')&&n.endsWith('"')||n.startsWith("'")&&n.endsWith("'"))||!/[{}[\]*&#!|>%@`]|: /.test(n))return e;if(n.startsWith("[")&&n.endsWith("]"))try{if(Array.isArray(parseMetadata(n)))return e}catch{}return t+JSON.stringify(n)}).replace(/^\t+/gm,e=>"  ".repeat(e.length));e=parseMetadata(r)}if(null==e)return{data:{},content:n};if("object"!=typeof e||Array.isArray(e))return{data:{},content:n,parseError:"is a list or a single value, not a table"};return{data:e,content:n}}catch(r){let e=r instanceof Error?r.message:String(r),t=e.startsWith("Excessive alias count")?"YAML Parse error: Excessive aliasing":e;return{data:{},content:n,parseError:`did not parse as YAML (${t})`}}}static extractFrontMatterWithContent(e){let t=e.match(/^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/);if(!t)return{data:{},content:e};let r=t[1],n=t[2]||"",i={},a=r.split("\n"),o=null,s=[],l=[],u=!1,d=!1,c=0;for(let e=0;e<a.length;e++){let t=a[e],r=t.trim();if(u&&o){let e=t.match(/^(\s*)/)?.[1].length||0;if(-1!==t.indexOf(":")&&e<=c&&!t.trim().startsWith("-")){let e=d?" ":"\n";i[o]=l.join(e),l=[],u=!1}else if(r){l.push(d?r:t);continue}else{l.push("");continue}}if(!r||r.startsWith("#"))continue;if(r.startsWith("-")){if(o){let e=r.substring(1).trim().replace(/^['"](.*)['"]$/,"$1");s.push(e)}continue}let n=t.indexOf(":");if(-1===n)continue;o&&s.length>0&&(i[o]=s,s=[]);let h=t.slice(0,n).trim(),f=t.slice(n+1).trim();"|"===f||"|-"===f||"|+"===f||">"===f||">-"===f||">+"===f?(o=h,u=!0,d=f.startsWith(">"),l=[],c=t.match(/^(\s*)/)?.[1].length||0):""===f?(o=h,s=[]):("true"===f||"false"===f?i[h]="true"===f:isNaN(Number(f))||""===f?i[h]=f.replace(/^['"](.*)['"]$/,"$1"):i[h]=Number(f),o=null)}if(o&&s.length>0&&(i[o]=s),o&&u&&l.length>0){let e=d?" ":"\n";i[o]=l.join(e)}return{data:i,content:n.trim()}}static parsePositiveIntField(e){if("number"==typeof e)return Number.isInteger(e)&&e>0?e:void 0;if("string"==typeof e){let t=e.trim();if(!/^\d+$/.test(t))return;let r=Number(t);return Number.isInteger(r)&&r>0?r:void 0}return}static parseBooleanField(e){if("boolean"==typeof e)return e;if("true"===e)return!0;if("false"===e)return!1;return}static parseListField(e){if(!e)return[];if(Array.isArray(e))return e.map(e=>e.trim()).filter(e=>e);if("string"==typeof e&&e.trim())return MarkdownUtils.splitByCommaRespectingBraces(e);return[]}static splitByCommaRespectingBraces(e){let t=[],r="",n=0;for(let i of e)if("{"===i)n++,r+=i;else if("}"===i)n=Math.max(0,n-1),r+=i;else if(","===i&&0===n){let e=r.trim();e&&t.push(e),r=""}else r+=i;let i=r.trim();return i&&t.push(i),t}}},10753(e,t,r){r.d(t,{C:()=>substitutePluginLoadTimeVariables,r:()=>substituteLoadTimeVariables});var n=r(72218),i=r(51147),a=r(16928),o=r(98110);let normalize=e=>"win32"===process.platform?e.replace(/\\/g,"/"):e,s=i.EnvUtils.SESSION_ID_PLACEHOLDERS;function substituteLoadTimeVariables(e,t,r,i){let l=e,u=normalize((0,a.dirname)(t));if(i?.deferBinding)return e;if(i)l=(0,n.Vh)(l,i,{mode:"content",transformPath:normalize});else if(r){let e=normalize(r);l=l.replace(/\$\{CODEBUDDY_PLUGIN_ROOT\}/g,e).replace(/\$\{CLAUDE_PLUGIN_ROOT\}/g,e)}l=l.replace(/\$\{CODEBUDDY_SKILL_DIR\}/g,u).replace(/\$\{CLAUDE_SKILL_DIR\}/g,u);let d=new Map;return s.forEach((e,t)=>{let r=`\${${e}}`;if(l.includes(r)){let e=`\u0000__CBC_RT_${t}__\u0000`;d.set(e,r),l=l.split(r).join(e)}}),l=(0,o.X)(l,i?.environment).expanded,d.forEach((e,t)=>{l=l.split(t).join(e)}),l}async function substitutePluginLoadTimeVariables(e,t,r,i){return i.deferBinding||await (0,n.ZO)(e,i),substituteLoadTimeVariables(e,t,r,i)}},59654(e,t,r){r.d(t,{J:()=>WindowsBashUtils});var n=r(24512),i=r(9151),a=r(92735),o=r(79896),s=r(16928),l=r(15594),u=r.n(l),d=r(69525).environment;let WindowsBashUtils=class WindowsBashUtils{static{this.cachedBashPath=void 0}static verifyPathExists(e){try{return o.existsSync(e)}catch{return!1}}static isWslBash(e){let t=e.toLowerCase();return t.includes("\\system32\\")||t.includes("/system32/")||t.includes("\\syswow64\\")||t.includes("/syswow64/")}static isGitBash(e){let t=e.toLowerCase();return t.includes("\\git\\")||t.includes("/git/")}static findExecutableInPath(e){if("git"===e){for(let e of["C:\\Program Files\\Git\\cmd\\git.exe","C:\\Program Files (x86)\\Git\\cmd\\git.exe"])if(this.verifyPathExists(e))return e}try{let t=u().sync(e,{all:!0,nothrow:!0});if(!t||0===t.length)return;let r=process.cwd().toLowerCase();for(let n of t){let t=s.resolve(n).toLowerCase();if(!(s.dirname(t).toLowerCase()===r||t.startsWith(r+s.sep))&&!("bash"===e&&this.isWslBash(n)))return n}return}catch{return}}static findBashPath(){if(void 0!==this.cachedBashPath)return this.cachedBashPath??void 0;let e=this.doFindBashPath();return this.cachedBashPath=e??null,e}static doFindBashPath(){if(d.CODEBUDDY_CODE_GIT_BASH_PATH){if(this.verifyPathExists(d.CODEBUDDY_CODE_GIT_BASH_PATH))return d.CODEBUDDY_CODE_GIT_BASH_PATH;if("1"!==d.CODEBUDDY_SKIP_GIT_BASH_CHECK)throw Error(`CODEBUDDY_CODE_GIT_BASH_PATH path not found: "${d.CODEBUDDY_CODE_GIT_BASH_PATH}"`);this.warnInvalidEnvPath(d.CODEBUDDY_CODE_GIT_BASH_PATH),delete d.CODEBUDDY_CODE_GIT_BASH_PATH}let e=this.findExecutableInPath("git");if(e){let t=s.join(s.dirname(e),"..","bin","bash.exe");if(this.verifyPathExists(t)||(t=s.join(s.dirname(e),"..","usr","bin","bash.exe"),this.verifyPathExists(t)))return t}let t=this.findExecutableInPath("bash");if(t&&!this.isWslBash(t)&&this.isGitBash(t))return t;return}static clearCache(){this.cachedBashPath=void 0}static warnInvalidEnvPath(e){let t=`[WindowsBashUtils] CODEBUDDY_CODE_GIT_BASH_PATH path not found: "${e}". Ignoring the stale value and falling back to auto-detected Git Bash / PowerShell. This is often caused by a third-party program (e.g. UGit) leaving an outdated env var after an upgrade.`;try{n.ContainerUtil.get(a.LoggerStorageService).storeSync(t,i.LogLevel.Warning)}catch{try{console.warn(t)}catch{}}}}},9621(e,t,r){var n,i;let a;function isAborted(e,t=0){if(!0===e.aborted)return!0;for(let r=t;r<e.issues.length;r++)if(!e.issues[r].continue)return!0;return!1}function isPlainObject(e){if("object"!=typeof e||null===e||Array.isArray(e))return!1;let t=Object.getPrototypeOf(e);return t===Object.prototype||null===t}function receivedOf(e){if("number"==typeof e)return Number.isNaN(e)?"NaN":"number";if("object"==typeof e){if(Array.isArray(e))return"array";if(null===e)return"null"}return typeof e}r.d(t,{l2:()=>validatePluginManifest,Jg:()=>checkPluginUserConfig});let invalidType=(e,t)=>({path:[],message:`Invalid input: expected ${e}, received ${receivedOf(t)}`,continue:!1}),ok=e=>({value:e,issues:[]});function prefixed(e,t){return t.map(t=>({...t,path:[e,...t.path]}))}function runChecks(e,t){for(let r of t){if(isAborted(e))return e;let t=r(e.value);void 0!==t&&e.issues.push("string"==typeof t?{path:[],message:t,continue:!0}:{path:t.path??[],message:t.message,continue:!0!==t.abort})}return e}function primitive(e,t,r){return n=>t(n)?runChecks(ok(n),r):{value:n,issues:[invalidType(e,n)]}}let str=(...e)=>primitive("string",e=>"string"==typeof e,e),num=(...e)=>primitive("number",e=>"number"==typeof e&&Number.isFinite(e),e),bool=()=>primitive("boolean",e=>"boolean"==typeof e,[]);function literal(e){return t=>t===e?ok(t):{value:t,issues:[{path:[],message:`Invalid input: expected ${JSON.stringify(e)}`,continue:!1}]}}function enumOf(e){return t=>"string"==typeof t&&e.includes(t)?ok(t):{value:t,issues:[{path:[],message:`Invalid option: expected one of ${e.map(e=>JSON.stringify(e)).join("|")}`,continue:!1}]}}function optional(e){return t=>void 0===t?ok(void 0):e(t)}function withDefault(e,t){return r=>void 0===r?ok(t):e(r)}function refined(e,...t){return r=>runChecks(e(r),t)}function transformed(e,t){return r=>{let n=e(r);if(n.issues.length>0)return{...n,aborted:!0};return ok(t(n.value))}}function lazy(e){let t;return r=>(t??=e())(r)}function arrayOf(e,...t){return r=>{if(!Array.isArray(r))return{value:r,issues:[invalidType("array",r)]};let n={value:[],issues:[]};return r.forEach((t,r)=>{let i=e(t);n.issues.push(...prefixed(r,i.issues)),n.value[r]=i.value}),runChecks(n,t)}}function unrecognizedKeysText(e){return`Unrecognized key${e.length>1?"s":""}: ${e.map(e=>JSON.stringify(e)).join(", ")}`}function objectOf(e,t="strip",...r){let n=Object.keys(e);return i=>{if("object"!=typeof i||null===i||Array.isArray(i))return{value:i,issues:[invalidType("object",i)]};let a={},o={value:a,issues:[]};for(let t of n){let r=e[t](i[t]);o.issues.push(...prefixed(t,r.issues)),void 0!==r.value&&(a[t]=r.value)}let s=Object.keys(i).filter(t=>!Object.hasOwn(e,t));if("strict"===t&&s.length>0)o.issues.push({path:[],message:unrecognizedKeysText(s),continue:!0});else if("loose"===t)for(let e of s)"__proto__"!==e&&(a[e]=i[e]);return runChecks(o,r)}}function recordOf(e,t,r={}){return n=>{if(!isPlainObject(n))return{value:n,issues:[invalidType("record",n)]};let i={},a={value:i,issues:[]},o=[];for(let s of Object.keys(n)){if("__proto__"===s)continue;if(e(s).issues.length>0){r.enumKeys?o.push(s):a.issues.push({path:[s],message:"Invalid key in record",continue:!1});continue}let l=t(n[s]);a.issues.push(...prefixed(s,l.issues)),i[s]=l.value}return o.length>0&&a.issues.push({path:[],message:unrecognizedKeysText(o),continue:!0}),a}}function unionOf(...e){return t=>{let r=e.map(e=>e(t)),n=r.find(e=>0===e.issues.length&&!e.aborted);if(n)return n;let i=r.filter(e=>!isAborted(e));if(1===i.length)return i[0];return{value:t,issues:[{path:[],message:"Invalid input",continue:!1}]}}}let minLength=(e,t)=>r=>r.length>=e?void 0:t??`Too small: expected string to have >=${e} characters`,maxLength=(e,t)=>r=>r.length<=e?void 0:t??`Too big: expected string to have <=${e} characters`,startsWith=e=>t=>t.startsWith(e)?void 0:`Invalid string: must start with ${JSON.stringify(e)}`,endsWith=e=>t=>t.endsWith(e)?void 0:`Invalid string: must end with ${JSON.stringify(e)}`,matches=(e,t)=>r=>(e.lastIndex=0,e.test(r)?void 0:t??`Invalid string: must match pattern ${String(e)}`),isUrl=e=>{try{new URL(e.trim());return}catch{return"Invalid URL"}},intNumber=e=>Number.isInteger(e)?void 0:{message:"Invalid input: expected int, received number",abort:!0},positive=e=>e>0?void 0:"Too small: expected number to be >0",where=(e,t)=>r=>e(r)?void 0:t,o="a PreToolUse/PermissionRequest hook that cannot be loaded may be what guards the permissions declared beside it, so nothing it sits in is applied until the entry is fixed or removed",s=["PreToolUse","PostToolUse","PostToolUseFailure","PostToolBatch","Notification","UserPromptSubmit","UserPromptExpansion","SessionStart","SessionEnd","Stop","StopFailure","SubagentStart","SubagentStop","PreCompact","PostCompact","PreModelSwitch","PostModelSwitch","PermissionRequest","PermissionDenied","Setup","TeammateIdle","TaskCreated","TaskCompleted","Elicitation","ElicitationResult","ConfigChange","WorktreeCreate","WorktreeRemove","InstructionsLoaded","CwdChanged","FileChanged","DirectoryAdded","MessageDisplay"],l=new Set(["PreToolUse","PermissionRequest"]),u=new Set(["command","prompt","agent","http","mcp_tool"]),d=new Set,isObjectLike=e=>!!e&&"object"==typeof e&&!Array.isArray(e);function describeReceived(e){if(null==e)return String(e);if(Array.isArray(e))return"an array";let t=typeof e;return`${"object"===t?"an":"a"} ${t}`}function displayKey(e){let t="";for(let r of e){let e=r.codePointAt(0)??0;"\n"===r?t+="\u2424":"	"===r?t+="\u2409":e<32?t+=String.fromCodePoint(9216+e):127===e?t+="\u2421":/[\p{Cf}\p{Default_Ignorable_Code_Point}\u2028\u2029]/u.test(r)?t+=`\\u{${e.toString(16).toUpperCase()}}`:t+=r}return t}function holdsGuardedKey(e){return isObjectLike(e)&&Object.entries(e).some(([e,t])=>l.has(e)&&null!=t&&!(Array.isArray(t)&&0===t.length))}function looksLikeMatcher(e){if(!isObjectLike(e)||!("matcher"in e)&&Object.keys(e).some(e=>s.includes(e)))return!1;let t=e.hooks;if(Array.isArray(t))return t.length>0;return!!t&&"object"==typeof t&&("matcher"in e||"string"==typeof t.type)}function holdsGuardedHooks(e,t=3,r={}){let{matchersCount:n=!0,unscannedKeys:i=d,inHooksList:a=!1}=r;if(holdsGuardedKey(e)||n&&looksLikeMatcher(e))return!0;if(0===t||!e||"object"!=typeof e)return!1;if(Array.isArray(e))return e.some(e=>holdsGuardedHooks(e,t-1,r));if(a&&"string"==typeof e.type)return!1;return Object.entries(e).some(([e,r])=>!i.has(e)&&holdsGuardedHooks(r,t-1,{unscannedKeys:i,matchersCount:n&&!s.includes(e),inHooksList:"hooks"===e&&Array.isArray(r)}))}function guardedHooksOutside(e,t){if(!isObjectLike(e))return!1;return holdsGuardedKey(e)||Object.entries(e).some(([e,r])=>"hooks"!==e&&!t.has(e)&&holdsGuardedHooks(r,3,{unscannedKeys:t,matchersCount:!s.includes(e)}))}function holdsGuardedAnywhere(e){if(looksLikeMatcher(e))return!0;if(Array.isArray(e))return e.some(holdsGuardedAnywhere);return holdsGuardedKey(e)}function hookEntryProblem(e){if(!isObjectLike(e))return`Hook entry must be an object; received ${describeReceived(e)}`;let t=e.type;if("string"!=typeof t)return void 0===t?'Hook entry has no "type"':`Hook entry "type" must be a string; received ${describeReceived(t)}`;if(!u.has(t))return`Unknown hook type "${displayKey(t)}"`;return}function matcherProblems(e,t){if(!Array.isArray(e))return{stripped:[],unloadableGuards:[]};let r=l.has(t),n=[],i=[];for(let t=e.length-1;t>=0;t--){let a=e[t],drop=i=>{r||e.splice(t,1),n.push({path:`${t}`,problem:i})};if(holdsGuardedHooks(a,3,{matchersCount:!1})){(r?n:i).push({path:`${t}`,problem:"holds PreToolUse/PermissionRequest hooks where a matcher was expected"});continue}if(!isObjectLike(a)){drop(`Hook matcher must be an object; received ${describeReceived(a)}`);continue}let o=a.hooks;if(!Array.isArray(o)){drop(`Hook matcher "hooks" must be an array of hook entries; received ${describeReceived(o)}`);continue}let s=[];for(let e=o.length-1;e>=0;e--){let n=hookEntryProblem(o[e]);void 0!==n&&(r||o.splice(e,1),s.push({path:`${t}.hooks.${e}`,problem:n}))}if(void 0!==a.matcher&&"string"!=typeof a.matcher){drop(`Invalid hook matcher (matcher: Invalid input: expected string, received ${receivedWord(a.matcher)})`);continue}n.push(...s)}return n.reverse(),i.reverse(),r?{stripped:[],unloadableGuards:n}:{stripped:n,unloadableGuards:i}}function receivedWord(e){if(Array.isArray(e))return"array";return null===e?"null":typeof e}function hookSettingsGuards(e){if(looksLikeMatcher(e)||Array.isArray(e)&&e.some(looksLikeMatcher))return{notes:[],unloadableGuards:[`hooks: must be an object mapping event names to matcher arrays; received ${Array.isArray(e)?"an array of matchers":"a single matcher"}`]};if(!isObjectLike(e))return{notes:[],unloadableGuards:[]};let t=[],r=[];for(let[n,i]of Object.entries(e)){let a=displayKey(n);if(!s.includes(n)){if(holdsGuardedHooks(i,3,{matchersCount:!Array.isArray(i)})){r.push(`hooks.${a}: not a hook event, but it holds PreToolUse/PermissionRequest hooks`);continue}delete e[n],t.push(`hooks.${a}: unknown hook event; entry ignored`);continue}if(!Array.isArray(i)){if(l.has(n)&&null!==i||holdsGuardedHooks(i,3,{matchersCount:!1})){r.push(`hooks.${a}: must be an array of matchers; received ${describeReceived(i)}`);continue}delete e[n],t.push(`hooks.${a}: must be an array of matchers; received ${describeReceived(i)}; entry ignored`);continue}let o=matcherProblems(i,n);for(let e of o.stripped)t.push(`hooks.${a}.${e.path}: ${e.problem}; entry ignored`);for(let e of o.unloadableGuards)r.push(`hooks.${a}.${e.path}: ${e.problem}`)}return{notes:t,unloadableGuards:r}}let c=objectOf({matcher:optional(str()),hooks:arrayOf(e=>{if(!isObjectLike(e))return{value:e,issues:[{path:[],message:`Invalid input: expected object, received ${receivedWord(e)}`,continue:!1}]};if("string"!=typeof e.type||!u.has(e.type))return{value:e,issues:[{path:["type"],message:"Invalid input",continue:!1}]};return{value:e,issues:[]}})}),h=recordOf(enumOf(s),arrayOf(c),{enumKeys:!0}),relativePath=(...e)=>str(startsWith("./"),...e),markdownPath=()=>relativePath(endsWith(".md")),pathOrList=e=>unionOf(e(),arrayOf(e())),commandPath=()=>unionOf(markdownPath(),relativePath()),isMcpb=e=>e.endsWith(".mcpb")||e.endsWith(".dxt"),mcpbPath=()=>unionOf(relativePath(where(isMcpb,"MCPB file path must end with .mcpb or .dxt")),str(isUrl,where(isMcpb,"MCPB URL must end with .mcpb or .dxt"))),f=/[\p{Cc}\u200E\u200F\u202A-\u202E\u2066-\u2069]/u,p=/[\p{Cc}\p{Cf}\p{Default_Ignorable_Code_Point}\u2028\u2029]/u,m=str(minLength(1,"Plugin name cannot be empty"),where(e=>!e.includes(" "),'Plugin names cannot contain spaces; use kebab-case such as "my-plugin"'),where(e=>!f.test(e),"Plugin name cannot contain control or bidirectional-formatting characters")),g=objectOf({name:str(minLength(1,"Author name cannot be empty")),email:optional(str()),url:optional(str())}),$=/^[A-Za-z0-9][-A-Za-z0-9._]*$/,y=unionOf(transformed(str(matches(/^[A-Za-z0-9][-A-Za-z0-9._]*(@[A-Za-z0-9][-A-Za-z0-9._]*)?(@\^[^@]*)?$/,"Dependency must be a plugin name, optionally followed by @marketplace")),e=>e.replace(/@\^[^@]*$/,"")),transformed(objectOf({name:str(minLength(1),matches($)),marketplace:optional(str(minLength(1),matches($)))},"loose"),e=>e.marketplace?`${e.name}@${e.marketplace}`:e.name)),plainOrUndefined=e=>isPlainObject(e)?e:void 0,w=objectOf({source:optional(commandPath()),content:optional(str()),description:optional(str()),argumentHint:optional(str()),model:optional(str()),allowedTools:optional(arrayOf(str()))},"strip",where(e=>!!e.source&&!e.content||!e.source&&!!e.content,'Command needs exactly one of "source" (file path) or "content" (inline markdown)')),P=objectOf({type:enumOf(["string","number","boolean","directory","file"]),title:str(),description:str(),required:optional(bool()),default:optional(unionOf(str(),num(),bool(),arrayOf(str()))),multiple:optional(bool()),sensitive:optional(bool()),min:optional(num()),max:optional(num()),options:optional(arrayOf(str(minLength(1,"An option cannot be empty"),maxLength(64,"An option can be at most 64 characters"),where(e=>!p.test(e),"An option cannot contain control, invisible or bidirectional-formatting characters"),where(e=>e.trim()===e,"An option cannot start or end with a space")),e=>e.length>=1?void 0:"options needs at least one value",where(e=>new Set(e.map(e=>String(e).toLowerCase())).size===e.length,"options cannot repeat a value (in any letter case)")))},"strict",e=>{let t=e.options;if(void 0===t)return;if("string"!==e.type||!0===e.multiple||!0===e.sensitive)return{path:["options"],message:'options is only for a field of type "string" that is neither multiple nor sensitive'};if(void 0===e.default)return!0===e.required?void 0:{path:["default"],message:"a field with options needs a default among them, or required: true"};if("string"!=typeof e.default||!t.includes(e.default))return{path:["default"],message:`default must be one of the options: ${t.join(", ")}`};return}),S=recordOf(str(matches(/^[A-Za-z_]\w*$/)),P),E=objectOf({server:str(minLength(1)),displayName:optional(str()),userConfig:optional(recordOf(str(),P))},"strict"),b=objectOf({},"loose"),timeout=(...e)=>optional(num(intNumber,positive,...e)),v=objectOf({command:str(minLength(1),where(e=>!(e.includes(" ")&&!e.startsWith("/")),"Command should not contain spaces; put arguments in the args array.")),args:optional(arrayOf(str(minLength(1)))),extensionToLanguage:refined(recordOf(str(minLength(2),where(e=>e.startsWith("."),'File extensions must begin with a dot (".ts", not "ts")')),str(minLength(1))),e=>Object.keys(e).length>0?void 0:"extensionToLanguage needs at least one mapping"),transport:withDefault(enumOf(["stdio","socket"]),"stdio"),env:optional(recordOf(str(),str())),initializationOptions:optional(ok),settings:optional(ok),workspaceFolder:optional(str()),startupTimeout:timeout(),shutdownTimeout:timeout(),requestTimeout:timeout(e=>e<=0x7fffffff?void 0:"Too big: expected number to be <=2147483647"),restartOnCrash:optional(bool()),maxRestarts:optional(num(intNumber,e=>e>=0?void 0:"Too small: expected number to be >=0")),diagnostics:optional(bool())},"strict"),D=objectOf({name:str(minLength(1)),command:str(minLength(1)),description:str(minLength(1)),when:withDefault(unionOf(literal("always"),str(startsWith("on-skill-invoke:"),where(e=>e.length>16,"on-skill-invoke: must specify a skill name"))),"always")},"strict"),monitors=()=>unionOf(relativePath(endsWith(".json")),arrayOf(D,where(e=>new Set(e.map(e=>e.name)).size===e.length,"Monitor names must be unique within a plugin"))),C=objectOf({hljsLanguages:arrayOf(objectOf({id:str(maxLength(64),matches(/^[a-z][a-z0-9_-]*$/,"must match ^[a-z][a-z0-9_-]*$")),remote:optional(str(maxLength(256),matches(/^(npm:[@a-z0-9/._-]+(@[a-z0-9._+-]+)?|github:[\w.-]+\/[\w.-]+@[\w./-]+#.+\.js)$/,"must be npm:<pkg>[@ver] or github:<owner>/<repo>@<ref>#<path>.js"))),integrity:optional(str(maxLength(512),matches(/^sha(256|384|512)-[A-Za-z0-9+/=]+$/,"must be SRI form: sha256-, sha384-, or sha512-<base64>")))},"strict"),e=>e.length<=16?void 0:a??"Too big: expected array to have <=16 items")},"strict"),O=(n=optional(objectOf({themes:optional(pathOrList(relativePath)),syntaxHighlighting:optional(C),monitors:optional(monitors()),outputStyles:optional(pathOrList(relativePath)),evals:optional(unionOf(str(),arrayOf(str())))},"loose")),e=>n(plainOrUndefined(e))),k=[["$schema",optional(str())],["name",m],["displayName",optional(str())],["version",optional(str())],["description",optional(str())],["author",optional(g)],["homepage",optional(str(isUrl))],["repository",optional(str())],["license",optional(str())],["keywords",optional(arrayOf(str()))],["defaultEnabled",optional(bool())],["dependencies",optional(arrayOf(y))],["metadata",(i=optional(recordOf(str(),ok)),e=>i(plainOrUndefined(e)))],["hooks",optional(unionOf(relativePath(endsWith(".json")),lazy(()=>h),arrayOf(unionOf(relativePath(endsWith(".json")),lazy(()=>h)))))],["commands",optional(unionOf(commandPath(),arrayOf(commandPath()),recordOf(str(),w)))],["agents",optional(pathOrList(markdownPath))],["skills",optional(pathOrList(()=>unionOf(literal("."),relativePath())))],["outputStyles",optional(pathOrList(relativePath))],["themes",optional(pathOrList(relativePath))],["workflows",optional(pathOrList(relativePath))],["channels",optional(arrayOf(E))],["mcpServers",optional(unionOf(relativePath(endsWith(".json")),mcpbPath(),recordOf(str(),b),arrayOf(unionOf(relativePath(endsWith(".json")),mcpbPath(),recordOf(str(),b)))))],["lspServers",optional(unionOf(relativePath(endsWith(".json")),recordOf(str(),v),arrayOf(unionOf(relativePath(endsWith(".json")),recordOf(str(),v)))))],["monitors",optional(monitors())],["settings",optional(recordOf(str(),ok))],["types",optional(relativePath(where(e=>e.endsWith(".d.ts"),"types must name a TypeScript declaration file ending in '.d.ts'"),where(e=>!e.split(/[\\/]/).includes(".."),"types must stay inside the plugin directory (no '..' segment)")))],["userConfig",optional(S)],["binaries",e=>{if(!isPlainObject(e))return{value:void 0,issues:[]};let t=Object.create(null),r=0;for(let[n,i]of Object.entries(e)){if(r>=64)break;let e=isPlainObject(i)?i.sha256:void 0;/^[a-z0-9](?:[a-z0-9._-]*[a-z0-9_-])?$/.test(n)&&"string"==typeof e&&/^[0-9a-f]{64}$/.test(e)&&(t[n]={sha256:e},r++)}return{value:r>0?t:void 0,issues:[]}}],["experimental",O]],A=new Set(["metadata","mcpServers","lspServers","experimental"]);function schemaForDocument(e){return objectOf(Object.fromEntries(k.filter(([t])=>"name"===t||t in e)),"strip")}function headerOf(e){return`The manifest file of plugin ${e.pluginName} at ${e.manifestPath} is invalid.`}function guardIssues(e){let t=[],r=isPlainObject(e.experimental)?{...e.experimental}:{};for(let[n,i]of[[e,"top level"],[{unlifted:r},"`experimental`"]])guardedHooksOutside(n,A)&&t.push({path:"hooks",message:`PreToolUse/PermissionRequest hooks are declared at the ${i} outside "hooks" (or under an unrecognized key) \u2014 ${o}`});for(let[r,n]of(Array.isArray(e.hooks)&&e.hooks.some(e=>Array.isArray(e)&&holdsGuardedAnywhere(e))&&t.push({path:"hooks",message:`a nested array holds PreToolUse/PermissionRequest hooks this build cannot load \u2014 ${o}`}),void 0!==e.hooks&&"object"==typeof e.hooks&&(e.hooks=structuredClone(e.hooks)),isPlainObject(e.hooks)?[[e.hooks,"hooks"]]:Array.isArray(e.hooks)?e.hooks.flatMap((e,t)=>isPlainObject(e)?[[e,`hooks.${t}`]]:[]):[]))for(let e of hookSettingsGuards(r).unloadableGuards)t.push({path:n,message:`${e.replace(/^hooks/,n)} \u2014 ${o}`});return t}function validatePluginManifest(e,t){let r=headerOf(t);if(!isPlainObject(e)){let e={path:"",message:"manifest must be an object"};return{ok:!1,error:`${r}

Validation errors: ${e.message}`,issues:[e],unloadableGuard:!1}}let n={...e},i=guardIssues(n),a=schemaForDocument(n)(n);if(0===a.issues.length&&0===i.length)return{ok:!0,manifest:a.value};let o=[...i,...a.issues.map(e=>({path:e.path.join("."),message:e.message}))],s=o.map(e=>e.path?`${e.path}: ${e.message}`:e.message).join(", ");return{ok:!1,error:`${r}

Validation errors: ${s}`,issues:o,unloadableGuard:i.length>0}}function checkPluginUserConfig(e,t,r){let n=validatePluginManifest({name:e,...void 0===t?{}:{userConfig:t}},{pluginName:e,manifestPath:r});if(!n.ok)throw Error(n.error);return{...n.manifest.userConfig}}},16728(e,t,r){r.d(t,{Df:()=>MissingPluginUserConfigError,EP:()=>validateUserConfigValues,Ml:()=>resolveRegisterOptions,NY:()=>optionsOutsideWarnings,Uq:()=>userConfigSourceText,_e:()=>resolveUserConfigValues,io:()=>UserConfigOptionsError,jE:()=>resolveSessionModOptions,l5:()=>fillUserConfigDefaults,m0:()=>registerOptionsIdentity,pE:()=>outOfOptionsNotices,rd:()=>pluginConfigsSourceSuffix,so:()=>userConfigSettingIds,ty:()=>substituteUserConfigVariables,yf:()=>resolvePluginTestOptions});let ownValue=(e,t)=>Object.hasOwn(e,t)?e[t]:void 0;function outsideOptions(e,t){return e?.options!==void 0&&!("string"==typeof t&&e.options.includes(t))}function userConfigSettingIds(e){let t=/^([^@]+)@inline$/.exec(e);return t?[t[1],e]:[e]}function userConfigSourceText(e){return`pluginConfigs[${userConfigSettingIds(e).map(e=>JSON.stringify(e)).join(" or ")}].options`}function fillUserConfigDefaults(e,t,r){let n={};for(let[e,r]of Object.entries(t))"__proto__"===e||r.required&&void 0===r.default||Object.defineProperty(n,e,{value:r.default??"",enumerable:!0,writable:!0,configurable:!0});for(let[i,a]of Object.entries(e)){if("__proto__"===i)continue;let e=ownValue(t,i);outsideOptions(e,a)?r?.(`plugin option ${i} holds a value that is not one of ${e.options.join(", ")}; it reads as unset`,"warn"):Object.defineProperty(n,i,{value:a,enumerable:!0,writable:!0,configurable:!0})}return n}function validateUserConfigValues(e,t){let r=[];for(let[n,i]of Object.entries(t)){let t=i.title||n,a=ownValue(e,n);if(i.required&&(void 0===a||""===a)){r.push(`${t} is required but not provided`);continue}void 0!==a&&""!==a&&("string"===i.type?Array.isArray(a)?i.multiple?a.every(e=>"string"==typeof e)||r.push(`${t} must be an array of strings`):r.push(`${t} must be a string, not an array`):"string"!=typeof a?r.push(`${t} must be a string`):void 0===i.options||i.options.includes(a)||r.push(`${t} must be one of: ${i.options.join(", ")}`):"number"===i.type&&"number"!=typeof a?r.push(`${t} must be a number`):"boolean"===i.type&&"boolean"!=typeof a?r.push(`${t} must be a boolean`):("file"===i.type||"directory"===i.type)&&"string"!=typeof a&&r.push(`${t} must be a path string`),"number"===i.type&&"number"==typeof a&&(void 0!==i.min&&a<i.min&&r.push(`${t} must be at least ${i.min}`),void 0!==i.max&&a>i.max&&r.push(`${t} must be at most ${i.max}`)))}return{valid:0===r.length,errors:r}}function outOfOptionsNotices(e,t){let r=[];for(let[n,i]of Object.entries(e)){let e=ownValue(t,n);if(!outsideOptions(e,i))continue;let a=void 0===e.default?"unset":`the default, ${String(e.default)}`;r.push(`option ${n} in settings is not one of ${e.options.join(", ")}; it reads as ${a}`)}return r}let UserConfigOptionsError=class UserConfigOptionsError extends Error{};function resolveSessionModOptions(e,t,r={},n=!0){let i=Object.fromEntries(Object.entries(r).filter(([,e])=>!e.sensitive));for(let[r,n]of Object.entries(t)){let t=Object.hasOwn(i,r)?i[r]:void 0;if(!t||outsideOptions(t,n)||""===n&&("number"===t.type||"boolean"===t.type))throw new UserConfigOptionsError(`${e}: invalid session option ${JSON.stringify(r)}`)}let a={...n?Object.fromEntries(Object.entries(i).flatMap(([e,t])=>void 0===t.default?[]:[[e,t.default]])):{},...t},o=validateUserConfigValues(a,i);if(!o.valid)throw new UserConfigOptionsError(`${e}: session options do not fit plugin.json userConfig: ${o.errors.join("; ")}`);return a}function resolveOptions(e,t){let{schema:r={},stored:n,pluginName:i,log:a,notice:o}=e;if(0===Object.keys(r).length)return{};if(0===Object.keys(n).length){let r=t.startsWith(" (settings.json ")&&t.endsWith(")")?t.slice(16,-1):userConfigSourceText(e.pluginId);a?.(`plugin ${i}: no ${r} in user, --settings or managed settings (project settings are not read); every option is its default`,"debug")}for(let e of outOfOptionsNotices(n,r))o?.(e);let s=fillUserConfigDefaults(n,r,a),l=validateUserConfigValues(s,r);if(!l.valid)throw new UserConfigOptionsError(`${i}: options do not fit plugin.json userConfig: ${l.errors.join("; ")}${t}`);return s}function resolveRegisterOptions(e){if(void 0!==e.snapshot){let t=resolveSessionModOptions(e.pluginId,e.snapshot,e.schema,!1),r=Object.fromEntries(Object.entries(e.schema??{}).filter(([,e])=>e.sensitive)),n=Object.fromEntries(Object.entries(e.stored).filter(([e])=>Object.hasOwn(r,e)));return{...t,...resolveOptions({...e,schema:r,stored:n},"")}}if(0===Object.keys(e.schema??{}).length)return{};return resolveOptions(e,` (settings.json ${userConfigSourceText(e.pluginId)})`)}function registerOptionsIdentity(e,t={}){return JSON.stringify(Object.fromEntries(Object.keys(e).filter(e=>Object.hasOwn(t,e)&&!t[e].sensitive).sort((e,t)=>e.localeCompare(t)).map(t=>[t,e[t]])))}function resolveUserConfigValues(e,t,r){return resolveOptions({pluginName:r.pluginName,pluginId:r.pluginName,schema:e,stored:t??{},log:e=>r.onDebug?.(e)},r.sourceSuffix??"")}function resolvePluginTestOptions(e,t,r,n,i=""){return resolveUserConfigValues(e,t,{pluginName:r,sourceSuffix:i,onDebug:n})}function optionsOutsideWarnings(e,t){return outOfOptionsNotices(t??{},e??{})}function pluginConfigsSourceSuffix(e){return` (settings.json pluginConfigs[${e.map(e=>JSON.stringify(e)).join(" or ")}].options)`}function substituteUserConfigVariables(e,t){return e.replace(/\$\{user_config\.([^}]+)\}/g,(e,r)=>{let n=t.schema&&Object.hasOwn(t.schema,r)?t.schema[r]:void 0;if("content"===t.mode){if(!n)return e;if(n.sensitive)return`[sensitive option '${r}' is withheld from skill content]`}let i=ownValue(t.values,r);if(void 0===i){if("content"===t.mode)return e;throw new MissingPluginUserConfigError(t.pluginId,r)}return String(i)})}let MissingPluginUserConfigError=class MissingPluginUserConfigError extends Error{constructor(e,t){super(`Plugin option "${t}" isn't set. Open /plugin manage to configure it, or check that the plugin's userConfig schema declares "${t}".`),this.pluginId=e,this.key=t,this.name="MissingPluginUserConfigError"}}},72218(e,t,r){r.d(t,{AC:()=>createPluginEnvironmentContext,Df:()=>d.Df,Jg:()=>u.Jg,VP:()=>resolvePluginOptionValues,Vh:()=>substitutePluginVariables,WS:()=>sanitizePluginDataId,Wo:()=>toPluginOptionEnvKey,ZO:()=>ensurePluginDataDirectoryForText,ai:()=>buildPluginSubprocessEnvironment,be:()=>enrichPluginHookConfigs,c:()=>buildPluginOptionEnvironment,hc:()=>h,hr:()=>ensurePluginDataDirectory,jU:()=>getPluginDataDirectory,v9:()=>removePluginDataDirectory,ve:()=>readPluginUserConfig});var n=r(25163),i=r(97807),a=r(98110),o=r(81273),s=r(16928),l=r(87541),u=r(9621),d=r(16728),c=r(69525).environment;let h=Symbol("pluginComponentFile"),f=/\$\{(?:CLAUDE|CODEBUDDY)_PLUGIN_DATA\}/,p=/[\\"$`]/,m=new WeakMap;function runsInPosixShell(e){if("powershell"===e.shell)return!1;try{if((0,i.uF)()&&/^(?:powershell|pwsh)(?:\.exe)?$/i.test((0,i.Du)(e.command).exe.split(/[\\/]/).pop()??""))return!1;return["bash","zsh","sh"].includes((0,i.vg)().shell)}catch{return!1}}function createCommandPathTransform(e,t){let r;return n=>{let i=t(n);if(!p.test(i))return i;return(r??=runsInPosixShell(e))?i.replace(/[\\"$`]/g,"\\$&"):i}}function sanitizePluginDataId(e){return e.replace(/[^a-zA-Z0-9\-_]/g,"-")}function getPluginDataDirectory(e,t=o.P.getHomePluginsDir()){return(0,s.join)(t,"data",sanitizePluginDataId(e))}async function ensurePluginDataDirectory(e,t){let r=getPluginDataDirectory(e,t);return await n.Sn.mkdir(r,{recursive:!0}),r}async function removePluginDataDirectory(e,t){await n.Sn.rm(getPluginDataDirectory(e,t),{recursive:!0,force:!0})}function ensureContextDataDirectory(e){let t=m.get(e);if(t)return t;let r=ensurePluginDataDirectory(e.pluginId).catch(t=>{throw m.delete(e),t});return m.set(e,r),r}async function ensurePluginDataDirectoryForText(e,t){f.test(e)&&await ensureContextDataDirectory(t)}async function readPluginUserConfig(e){let t=await (0,l.J9)(e,e=>n.Sn.readFile(e,"utf8"));if(!t)return{};let r=JSON.parse(t.text.replace(/^\uFEFF/,""));return(0,u.Jg)(r.name,r.userConfig,t.path)}function resolvePluginOptionValues(e,t,r){return(0,d.l5)(t??{},e??{},r)}function createPluginEnvironmentContext(e,t,r,n,i=o.P.getWorkDir(),a,s){return{environment:a,pluginId:e,pluginRoot:t,projectDir:i,options:{...Object.fromEntries(Object.entries(n??{}).filter(([,e])=>void 0!==e.default).map(([e,t])=>[e,t.default])),...r},componentOptions:resolvePluginOptionValues(n,r,s),userConfig:n||{}}}function toPluginOptionEnvKey(e){return e.replace(/[^A-Za-z0-9_]/g,"_").toUpperCase()}function buildPluginOptionEnvironment(e){let t={};for(let[r,n]of Object.entries(e)){let e=toPluginOptionEnvKey(r),i=String(n);t[`CLAUDE_PLUGIN_OPTION_${e}`]=i}return t}async function buildPluginSubprocessEnvironment(e,t=e=>e){let r=t(e.pluginRoot),n=t(await ensureContextDataDirectory(e)),i=t(e.projectDir);return{CLAUDE_PLUGIN_ROOT:r,CODEBUDDY_PLUGIN_ROOT:r,CLAUDE_PLUGIN_DATA:n,CODEBUDDY_PLUGIN_DATA:n,CLAUDE_PROJECT_DIR:i,CODEBUDDY_PROJECT_DIR:i}}function substitutePluginVariables(e,t,r={}){let n=r.mode||"config",i=r.transformPath||(e=>e),o=i(t.pluginRoot),s=i(t.projectDir),l=e.replace(/\$\{CLAUDE_PLUGIN_ROOT\}/g,()=>o).replace(/\$\{CODEBUDDY_PLUGIN_ROOT\}/g,()=>o).replace(/\$\{CLAUDE_PROJECT_DIR\}/g,()=>s).replace(/\$\{CODEBUDDY_PROJECT_DIR\}/g,()=>s);if(f.test(l)){let e=i(getPluginDataDirectory(t.pluginId));l=l.replace(/\$\{CLAUDE_PLUGIN_DATA\}/g,()=>e).replace(/\$\{CODEBUDDY_PLUGIN_DATA\}/g,()=>e)}return l=(0,d.ty)(l,{pluginId:t.pluginId,values:r.component?t.componentOptions??t.options:t.options,schema:t.userConfig,mode:n}),r.expandEnvironment&&(l=(0,a.X)(l,t.environment??c).expanded),l}async function enrichPluginHookConfigs(e,t,r=e=>e){if(t.deferBinding)return structuredClone(e);let n=r(t.pluginRoot),i=Object.values(e).flatMap(e=>e||[]).flatMap(e=>e.hooks),a=i.some(e=>"command"===e.type),o=i.some(e=>{if("command"===e.type)return f.test(e.command);if("prompt"===e.type||"agent"===e.type)return f.test(e.prompt);return f.test(e.url)||Object.values(e.headers||{}).some(e=>f.test(e))}),s=a||o?await ensureContextDataDirectory(t):void 0,l=a?r(s):void 0,enrichDefinition=e=>{switch(e.type){case"command":return{...e,command:substitutePluginVariables(e.command,t,{mode:"config",transformPath:createCommandPathTransform(e,r)}),pluginRoot:n,pluginId:t.pluginId,sourceId:e.sourceId||n,pluginData:l,pluginOptions:t.options};case"prompt":case"agent":return{...e,prompt:substitutePluginVariables(e.prompt,t,{mode:"content",transformPath:r}),pluginRoot:n,pluginId:t.pluginId,sourceId:e.sourceId||n};case"http":return{...e,url:substitutePluginVariables(e.url,t,{mode:"config",transformPath:r}),...e.headers&&{headers:Object.fromEntries(Object.entries(e.headers).map(([e,n])=>[e,substitutePluginVariables(n,t,{mode:"config",transformPath:r})]))},pluginRoot:n,pluginId:t.pluginId,sourceId:e.sourceId||n}}};return Object.fromEntries(Object.entries(e).map(([e,t])=>[e,(t||[]).map(e=>({...e,hooks:e.hooks.map(enrichDefinition)}))]))}},45476(e,t,r){r.d(t,{A5:()=>isOhosRuntime,JR:()=>o,eh:()=>s,m9:()=>a});var n=r(69525).environment;let i=new Set(["ohos","openharmony"]);function isOhosPlatform(e){return void 0!==e&&i.has(e)}function isOhosRuntime(e=n,t=process.platform){return"1"===e.WORKBUDDY_OHOS||isOhosPlatform(t)}let a="/data/storage/el1/bundle/libs/arm64/bash/bin/bash",o="/data/storage/el1/bundle/libs/arm64/node-pty.node",s={PIP_INDEX_URL:"https://pypi.cnb.cool/OpenHarmonyPCDeveloper/pypi/-/packages/simple",PIP_EXTRA_INDEX_URL:"https://pypi.tuna.tsinghua.edu.cn/simple https://mirrors.cloud.tencent.com/pypi/simple/",PIP_TRUSTED_HOST:"pypi.cnb.cool pypi.tuna.tsinghua.edu.cn mirrors.cloud.tencent.com"}}};