import type { ErrorInfo } from './error-utils';
export declare const ErrorMessageHost: unique symbol;
export interface ErrorMessageHost {
    formatErrorMessage(error: ErrorInfo): string;
}
