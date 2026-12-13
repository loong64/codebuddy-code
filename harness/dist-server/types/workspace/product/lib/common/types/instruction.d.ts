export interface Instruction {
    id: string;
    content: string;
    title?: string;
    source?: string;
}
export declare enum InstructionSource {
    Workspace = "Workspace"
}
