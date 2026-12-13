import { Subject } from 'rxjs';
export declare const ExternalUriOpener: unique symbol;
export interface ExternalUriOpener {
    urlSubject: Subject<string>;
    open(uri: string): Promise<boolean>;
}
export declare const PagePreviewer: unique symbol;
export interface PagePreviewer {
    preview(uri: string): Promise<boolean>;
}
