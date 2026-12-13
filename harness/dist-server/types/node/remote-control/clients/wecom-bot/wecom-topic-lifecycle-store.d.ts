import type { WecomTopicLifecycleEvent } from './wecom-topic-lifecycle';
export interface WecomTopicEventPage {
    events: Array<WecomTopicLifecycleEvent & {
        sequence: number;
    }>;
    next_cursor?: string;
    latest_sequence: number;
}
export declare function recordWecomTopicLifecycleEvent(instanceId: string, event: WecomTopicLifecycleEvent): void;
export declare function listWecomTopicLifecycleEvents(instanceId?: string, limit?: number): Array<WecomTopicLifecycleEvent & {
    sequence: number;
}>;
export declare function listWecomTopicLifecycleEventPage(instanceId: string | undefined, limit?: number, cursor?: number): WecomTopicEventPage;
