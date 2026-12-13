import { Logger } from '@celljs/core';
import { AuthSession } from '../../workspace/authentication/lib/common/index.js';
import { FilePathService } from '../../workspace/core/lib/common/index.js';
import { ProductConfigurationContext, ProductManager } from '../../workspace/product/lib/common/index.js';
import { SettingsManager } from '../settings';
import { ProductEnviroment, ProductEnvService } from './product-protocol';
export declare class ProductEnvServiceImpl implements ProductEnvService {
    protected readonly productContext?: ProductConfigurationContext;
    protected readonly productManager: ProductManager;
    protected readonly settingsManager: SettingsManager;
    protected readonly logger: Logger;
    protected readonly filePathService: FilePathService;
    /** Track last switched environment to avoid redundant sync calls */
    protected lastSwitchedEnv: ProductEnviroment | undefined;
    protected earlyEnvInit(): void;
    switch(env: ProductEnviroment | undefined): Promise<void>;
    switchBySession(session?: AuthSession): Promise<void>;
    getCurrent(): Promise<ProductEnviroment | undefined>;
    private resolveEnvBySession;
    private isDomain;
    private matchDomain;
}
