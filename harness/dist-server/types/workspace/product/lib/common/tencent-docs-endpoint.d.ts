import type { ProductConfiguration } from './types/product.js';
/**
 * 腾讯文档企业版（VPC / 专享版 / 私有化）MCP 域名派生（占位符渲染方案）。
 *
 * 纯函数集，从 `workbuddy-server/src/connector/enterprise-variant/default-variants.ts`
 * 抽出为双 fork 共享实现：agent-cli 与 workbuddy-server 的插件物化渲染、
 * `resolveTencentDocsSkillApiBase` 三处统一消费，禁止各放一份。
 */
/** endpoint 首段追加该后缀派生腾讯文档 MCP 子域（与 connector variant 链路一致）。 */
export declare const TENCENT_DOCS_HOST_SUFFIX = "-docs";
/** 派生 MCP URL 的 path 部分（渲染只取 origin，path 仅为保持与 connector 派生同构）。 */
export declare const TENCENT_DOCS_MCP_PATH = "/api/v6/open/agent/mcp";
/**
 * 归一化私有化 MCP host 为 origin（保留下发协议，裸 host 按 https 补全，非法值返回 undefined）。
 *
 * 与 `auth-service.ts::buildLexiangPrivateOrigin` 同语义：私有化下发可能是 `http://`（内网环境），
 * 必须保留下发协议，不强制升 https。带路径时只取 origin。
 * 安全前提：privateMcpHost 来自受信 daemon 产品配置（/v3/config），不来自用户输入。
 */
export declare function buildPrivateMcpOrigin(privateMcpHost?: string): string | undefined;
export declare function deriveSubdomainBasedMcpUrl(endpoint: string | undefined, hostSuffix: string, mcpPath: string): string | undefined;
/**
 * 派生腾讯文档企业版 VPC MCP URL：`privateMcpHost`（即 `privateHost.docHost`）下发即为准，
 * 缺省回退 endpoint 首段 `-docs` 派生。
 */
export declare function deriveTencentDocsVpcMcpUrlFromEndpoint(endpoint?: string, privateMcpHost?: string): string | undefined;
/**
 * 解析插件占位符渲染用的腾讯文档 API base origin，取值优先级（与 connector variant 链路对齐）：
 *
 * `privateHost.docHost ?? endpoint -docs 派生（取 origin） ?? undefined`
 *
 * - 专享版（Cloud-Hosted）：不下发 docHost，值为 endpoint 派生（构建期渲染消费）；
 * - 私有化（Self-Hosted）：构建期只换源不渲染（deferred），运行时由 daemon 的
 *   `tencent-docs-runtime-render` 渲染——**只用 `buildPrivateMcpOrigin(docHost)`，
 *   不走本函数的 endpoint 派生兜底**（拿不到 docHost 就不渲染，禁止回退公网域，
 *   避免企业票据发往错误域）；
 * - 公有云 / 旗舰版：endpoint 空 / 不可派生 → undefined，渲染回填默认域
 *   （但旗舰版根本不配置 `exclusivePluginVariants`，渲染整体不执行）。
 */
export declare function resolveTencentDocsApiBase(config: ProductConfiguration | undefined): string | undefined;
