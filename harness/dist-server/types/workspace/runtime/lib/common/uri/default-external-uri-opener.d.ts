import { Subject } from 'rxjs';
import { ExternalUriOpener } from './uri-protocol.js';
export declare class DefaultExternalUriOpener implements ExternalUriOpener {
    urlSubject: Subject<string>;
    open(uri: string): Promise<boolean>;
}
