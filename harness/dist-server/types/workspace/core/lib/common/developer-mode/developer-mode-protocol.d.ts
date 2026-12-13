import { BehaviorSubject } from 'rxjs';
export declare const DeveloperModeManager: unique symbol;
export interface DeveloperMode {
    enable: boolean;
}
export interface DeveloperModeManager {
    subject: BehaviorSubject<DeveloperMode | undefined>;
    setMode(mode: DeveloperMode): Promise<void>;
    getMode(): DeveloperMode | undefined;
}
