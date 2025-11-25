import { MiddlewareHandler } from 'hono';
export interface JWTPayload {
    userId: string;
    email: string;
    role: string;
    iat: number;
    exp: number;
}
type Env = {
    Variables: {
        userId: string;
        userEmail: string;
        userRole: string;
    };
};
export declare const authenticate: MiddlewareHandler<Env>;
export declare const authorize: (...allowedRoles: string[]) => MiddlewareHandler;
export {};
//# sourceMappingURL=auth.middleware.d.ts.map