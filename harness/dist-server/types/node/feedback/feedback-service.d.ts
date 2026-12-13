import { AuthenticationManager } from '../../workspace/authentication/lib/common/index.js';
import { ProductManager } from '../../workspace/product/lib/common/index.js';
import { ExternalUriOpener } from '../../workspace/runtime/lib/common/index.js';
import { BehaviorSubject } from 'rxjs';
import { InstallService } from '../install';
import { Session } from '../../vendor/cbc-core/node/index.js';
import { FeedbackService, FeedbackState } from './feedback-protocol';
export declare class FeedbackServiceImpl implements FeedbackService {
    readonly stateSubject: BehaviorSubject<FeedbackState>;
    protected readonly productManager: ProductManager;
    protected readonly externalUriOpener: ExternalUriOpener;
    protected readonly authenticationManager: AuthenticationManager;
    protected readonly installService: InstallService;
    openFeedbackPage(session: Session): Promise<void>;
    reset(): void;
    protected buildFeedbackUrl(baseUrl: string, session: Session): Promise<string>;
    protected buildFeedbackBody(session: Session): Promise<string>;
    protected getInstallMethod(): Promise<string>;
}
