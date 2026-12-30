/**
 * ImageGen / VideoGen 参数里的 `list_models: true`：只查询可用模型，不生成、不计费，审批不需要确认。
 * 参数可能是 JSON 字符串，模型也可能把布尔写成字符串 "true"。cbc-core 原生审批与 daemon 的 harness
 * 审批钩子共用这一份判定；无依赖，daemon 经 `@genie/cbc-shared/media-tool-inputs` 子路径引入。
 */
export declare function isModelListingCall(params: unknown): boolean;
/**
 * ImageGen / VideoGen 参数里的 `task_id`：按任务 id 取回已有产物，不生成、不计费，审批不需要确认。
 * 与 {@link isModelListingCall} 一样接受对象或 JSON 字符串；空白 id 不算取回。
 */
export declare function isTaskRetrievalCall(params: unknown): boolean;
//# sourceMappingURL=media-tool-inputs.d.ts.map