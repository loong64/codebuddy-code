import { FilePathService } from '../../../../core/lib/common/index.js';
import { BehaviorSubject } from 'rxjs';
import { ProductManager } from '../product-protocol.js';
import { ClientInfo, ClientInfoProvider } from './client-info-protocol.js';
export declare class DefaultClientInfoProviderImpl implements ClientInfoProvider {
    protected readonly productManager: ProductManager;
    protected readonly filePathService: FilePathService;
    private clientInfo;
    readonly clientInfo$: BehaviorSubject<ClientInfo | undefined>;
    initialize(): void;
    get(): Promise<ClientInfo>;
    private initClientInfo;
    private getProcessEnvInfo;
}
