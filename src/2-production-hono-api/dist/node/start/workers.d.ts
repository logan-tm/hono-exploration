declare const _default: {
    fetch: (request: Request, Env?: {} | {
        DATABASE_URL: string;
        JWT_SECRET: string;
        CORS_ORIGINS: string | string[];
        NODE_ENV?: "development" | "staging" | "production" | undefined;
        PORT?: string | undefined;
        JWT_EXPIRES_IN?: string | undefined;
        LOG_LEVEL?: "debug" | "info" | "warn" | "error" | undefined;
        RATE_LIMIT_MAX?: string | number | undefined;
    } | undefined, executionCtx?: import("hono").ExecutionContext) => Response | Promise<Response>;
};
export default _default;
//# sourceMappingURL=workers.d.ts.map