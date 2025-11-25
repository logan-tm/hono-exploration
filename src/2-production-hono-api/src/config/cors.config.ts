import { cors } from 'hono/cors';
import type { MiddlewareHandler } from 'hono';
import { getConfig } from './index.js';

/**
 * CORS middleware factory that works with both Node.js and Workers
 * For Workers: Pass env from context
 * For Node.js: Will use process.env automatically
 */
export function getCorsConfig(env?: any): MiddlewareHandler {
  const config = getConfig(env);
  
  return cors({
    origin: config.NODE_ENV === 'development' 
      ? '*' 
      : config.CORS_ORIGINS,
    allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowHeaders: ['Content-Type', 'Authorization'],
    exposeHeaders: ['Content-Length', 'X-Request-Id'],
    maxAge: 600,
    credentials: true,
  });
}

// For Node.js convenience (static CORS config)
export const corsConfig = getCorsConfig();