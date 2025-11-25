import { Context, Next } from 'hono';
import { logger as honoLogger } from 'hono/logger';

// Custom structured logger
export const logger = async (c: Context, next: Next) => {
  const start = Date.now();
  const requestId = crypto.randomUUID();
  
  // Add request ID to context
  c.set('requestId', requestId);
  
  await next();
  
  const duration = Date.now() - start;
  
  // Structured log output
  const logEntry = {
    timestamp: new Date().toISOString(),
    requestId,
    method: c.req.method,
    path: c.req.path,
    status: c.res.status,
    duration: `${duration}ms`,
    userAgent: c.req.header('user-agent'),
    ip: c.req.header('cf-connecting-ip') || c.req.header('x-forwarded-for'),
  };
  
  console.log(JSON.stringify(logEntry));
};

// For simple development logging, use Hono's built-in logger
export const devLogger = honoLogger();