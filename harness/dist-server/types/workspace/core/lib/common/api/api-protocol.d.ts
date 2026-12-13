export interface Response<T> {
    code: number;
    data?: T;
    requestId?: string;
    msg: string;
}
