import { PagePreviewer } from './uri-protocol.js';
export declare class DefaultPagePreviewer implements PagePreviewer {
    preview(uri: string): Promise<boolean>;
}
