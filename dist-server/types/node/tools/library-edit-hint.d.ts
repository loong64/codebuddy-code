/**
 * 资料库上传后的增量编辑落点提示（#232174）。
 *
 * 只按本次上传文件的扩展名返回英文提示（会进入模型上下文），清单外返回 undefined。
 * 文案直接给出对应品类的聚合脚本落点，避免模型再去读 library SKILL.md 做路由判断。
 */
/** 按上传文件名返回对应的增量编辑提示；清单外、无扩展名或输入异常时返回 undefined（不阻断上传）。 */
export declare function buildLibraryEditHint(fileName: string): string | undefined;
