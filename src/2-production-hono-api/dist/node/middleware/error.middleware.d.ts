import { Context } from 'hono';
export declare class AppError extends Error {
    statusCode: number;
    type: string;
    constructor(statusCode: number, message: string, type?: string);
}
export declare class ValidationError extends AppError {
    errors: Record<string, string[]>;
    constructor(message: string, errors: Record<string, string[]>);
}
export declare class UnauthorizedError extends AppError {
    constructor(message?: string);
}
export declare class ForbiddenError extends AppError {
    constructor(message?: string);
}
export declare class NotFoundError extends AppError {
    constructor(message?: string);
}
export declare const errorHandler: (err: Error, c: Context) => Promise<Response & import("hono").TypedResponse<{
    type: string;
    title: string;
    status: number;
    detail: string;
    instance: string;
    requestId?: string | undefined;
    errors?: {
        [x: string]: string[];
    } | undefined;
}, 100 | 400 | 401 | 403 | 404 | 102 | 103 | 200 | 201 | 202 | 203 | 206 | 207 | 208 | 226 | 300 | 301 | 302 | 303 | 305 | 306 | 307 | 308 | 402 | 405 | 406 | 407 | 408 | 409 | 410 | 411 | 412 | 413 | 414 | 415 | 416 | 417 | 418 | 421 | 422 | 423 | 424 | 425 | 426 | 428 | 429 | 431 | 451 | 500 | 501 | 502 | 503 | 504 | 505 | 506 | 507 | 508 | 510 | 511 | -1, "json">>;
//# sourceMappingURL=error.middleware.d.ts.map