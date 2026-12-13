import { RestOperations } from '@celljs/http';
import { AuthenticationManager } from '../../workspace/authentication/lib/common/index.js';
import { ProductManager } from '../../workspace/product/lib/common/index.js';
import { Logger } from '../../workspace/telemetry/lib/common/index.js';
import type { FrictionAnalysisResult } from './friction-analysis';
export declare const FrictionRecallClient: unique symbol;
export interface FrictionRecallClient {
    recall(userPrompt: string): Promise<FrictionAnalysisResult | undefined>;
}
export declare function parseFrictionRecallResponse(payload: unknown): FrictionAnalysisResult | undefined;
export declare class FrictionRecallClientImpl implements FrictionRecallClient {
    protected readonly restOperations: RestOperations;
    protected readonly productManager: ProductManager;
    protected readonly authenticationManager: AuthenticationManager;
    protected readonly logger: Logger;
    /**
     * [#188031] recall 接口要求登录态，缺失时网关持续 401（www-authenticate:
     * Bearer realm="copilot"）。旧 axios 路径上无全局鉴权拦截器（wb-net adapter
     * 路径已有 injectIntentRecallBearer 补充）。
     * 取头口径与 artifact 工具的 buildShareAuthHeaders 一致：daemon 宿主模式下
     * CLI 容器的 AuthenticationManager 无会话（harness 经 account.provision 绑定的
     * 是运行身份，容器自身 auth 存储恒空），必须先取 resolveRunIdentity 的
     * accessToken；bin/独立 CLI 才走启动登录。只读 buildAuthHeaders 不够——
     * 2026-11-19 dev 实测：daemon 内 afterRestore hasSession=false，请求裸发仍 401。
     * 未登录 / 取值异常 fail-open，请求形态与接入前一致。
     */
    private buildRecallAuthHeaders;
    recall(userPrompt: string): Promise<FrictionAnalysisResult | undefined>;
}
