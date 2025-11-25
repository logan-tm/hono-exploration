import type { MiddlewareHandler } from 'hono';
/**
 * CORS middleware factory that works with both Node.js and Workers
 * For Workers: Pass env from context
 * For Node.js: Will use process.env automatically
 */
export declare function getCorsConfig(env?: any): MiddlewareHandler;
export declare const corsConfig: MiddlewareHandler;
//# sourceMappingURL=cors.config.d.ts.map