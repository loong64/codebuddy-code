import { Session, SessionFactory } from './session-protocol';
export declare class SessionFactoryImpl implements SessionFactory {
    create(options?: Partial<Session>): Promise<Session>;
}
