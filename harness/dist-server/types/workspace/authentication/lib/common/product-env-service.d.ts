import { ProductManager } from '../../../product/lib/common/index.js';
import { AuthSession, ProductEnviroment, ProductEnvService } from './authentication-protocol.js';
export declare class ProductEnvServiceImpl implements ProductEnvService {
    protected readonly productManager: ProductManager;
    switch(env?: ProductEnviroment): Promise<void>;
    switchBySession(session?: AuthSession): Promise<void>;
    getCurrent(): Promise<ProductEnviroment | undefined>;
    private resolveEnvBySession;
    private isDomain;
    private matchDomain;
}
