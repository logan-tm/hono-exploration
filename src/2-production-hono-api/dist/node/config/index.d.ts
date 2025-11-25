import { z } from 'zod/v3';
/**
 * Universal configuration that works across Node.js and Cloudflare Workers
 *
 * Key differences:
 * - Node.js: Uses process.env
 * - Workers: Uses env bindings passed to fetch handler
 *
 * This config handles both by accepting an optional env parameter
 */
declare const configSchema: z.ZodObject<{
    NODE_ENV: z.ZodDefault<z.ZodEnum<["development", "staging", "production"]>>;
    PORT: z.ZodOptional<z.ZodDefault<z.ZodString>>;
    DATABASE_URL: z.ZodString;
    JWT_SECRET: z.ZodString;
    JWT_EXPIRES_IN: z.ZodDefault<z.ZodString>;
    CORS_ORIGINS: z.ZodUnion<[z.ZodEffects<z.ZodString, string[], string>, z.ZodArray<z.ZodString, "many">]>;
    LOG_LEVEL: z.ZodDefault<z.ZodEnum<["debug", "info", "warn", "error"]>>;
    RATE_LIMIT_MAX: z.ZodDefault<z.ZodUnion<[z.ZodEffects<z.ZodString, number, string>, z.ZodNumber]>>;
}, "strip", z.ZodTypeAny, {
    NODE_ENV: "development" | "staging" | "production";
    DATABASE_URL: string;
    JWT_SECRET: string;
    JWT_EXPIRES_IN: string;
    CORS_ORIGINS: string[];
    LOG_LEVEL: "debug" | "info" | "warn" | "error";
    RATE_LIMIT_MAX: number;
    PORT?: string | undefined;
}, {
    DATABASE_URL: string;
    JWT_SECRET: string;
    CORS_ORIGINS: string | string[];
    NODE_ENV?: "development" | "staging" | "production" | undefined;
    PORT?: string | undefined;
    JWT_EXPIRES_IN?: string | undefined;
    LOG_LEVEL?: "debug" | "info" | "warn" | "error" | undefined;
    RATE_LIMIT_MAX?: string | number | undefined;
}>;
export type Config = z.infer<typeof configSchema>;
export type Env = z.input<typeof configSchema>;
/**
 * Get validated configuration
 * @param env - Optional environment object (for Workers) or uses process.env (for Node)
 */
export declare function getConfig(env?: Env): Config;
export declare function getRuntime(): 'node' | 'workers';
export declare const isDevelopment: () => boolean;
export declare const isProduction: () => boolean;
export declare const isStaging: () => boolean;
export declare const config: {
    NODE_ENV: "development" | "staging" | "production";
    DATABASE_URL: string;
    JWT_SECRET: string;
    JWT_EXPIRES_IN: string;
    CORS_ORIGINS: string[];
    LOG_LEVEL: "debug" | "info" | "warn" | "error";
    RATE_LIMIT_MAX: number;
    PORT?: string | undefined;
} | null;
export {};
//# sourceMappingURL=index.d.ts.map